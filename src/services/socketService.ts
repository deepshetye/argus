import { AppState } from 'react-native';
import { WS_URL } from './config';
import type { Channel, ConnectionStatus, ServerMessage } from './types';

type MessageListener = (message: ServerMessage) => void;
type StatusListener = (status: ConnectionStatus) => void;

const subscriptionKey = (channel: Channel, symbol: string) => `${channel}:${symbol}`;

const MAX_RECONNECT_DELAY_MS = 15_000;

class SocketService {
  private ws: WebSocket | null = null;
  private status: ConnectionStatus = 'disconnected';
  private statusListeners = new Set<StatusListener>();
  private listeners = new Map<string, Set<MessageListener>>();
  private reconnectAttempt = 0;
  private reconnectTimer: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    // The OS can kill the socket while the app is backgrounded; on return,
    // skip any pending backoff and reconnect immediately.
    AppState.addEventListener('change', (state) => {
      if (state !== 'active' || this.listeners.size === 0) return;
      if (
        this.ws &&
        (this.ws.readyState === WebSocket.OPEN || this.ws.readyState === WebSocket.CONNECTING)
      ) {
        return;
      }
      if (this.reconnectTimer) {
        clearTimeout(this.reconnectTimer);
        this.reconnectTimer = null;
      }
      this.reconnectAttempt = 0;
      this.connect();
    });
  }

  getStatus(): ConnectionStatus {
    return this.status;
  }

  onStatusChange(listener: StatusListener): () => void {
    this.statusListeners.add(listener);
    return () => this.statusListeners.delete(listener);
  }

  /**
   * Subscribe a listener to a channel+symbol. Opens the connection on first
   * use and sends the server subscribe only for the first listener of a key.
   * Returns a cleanup function that unsubscribes symmetrically.
   */
  subscribe(channel: Channel, symbol: string, listener: MessageListener): () => void {
    const key = subscriptionKey(channel, symbol);
    let set = this.listeners.get(key);
    if (!set) {
      set = new Set();
      this.listeners.set(key, set);
      this.send({ type: 'subscribe', payload: { channels: [{ name: channel, symbols: [symbol] }] } });
    }
    set.add(listener);
    this.connect();

    return () => {
      const current = this.listeners.get(key);
      if (!current) return;
      current.delete(listener);
      if (current.size === 0) {
        this.listeners.delete(key);
        this.send({ type: 'unsubscribe', payload: { channels: [{ name: channel, symbols: [symbol] }] } });
      }
    };
  }

  private connect() {
    if (
      this.ws &&
      (this.ws.readyState === WebSocket.OPEN || this.ws.readyState === WebSocket.CONNECTING)
    ) {
      return;
    }
    this.setStatus('connecting');
    this.ws = new WebSocket(WS_URL);
    this.ws.onopen = () => {
      this.reconnectAttempt = 0;
      this.setStatus('connected');
      this.resubscribeAll();
    };
    this.ws.onmessage = (event) => this.routeMessage(event.data);
    this.ws.onerror = () => {
      // onclose follows onerror; reconnect is handled there.
    };
    this.ws.onclose = () => {
      this.ws = null;
      this.setStatus('disconnected');
      this.scheduleReconnect();
    };
  }

  private scheduleReconnect() {
    if (this.reconnectTimer || this.listeners.size === 0) return;
    const delay = Math.min(1000 * 2 ** this.reconnectAttempt, MAX_RECONNECT_DELAY_MS);
    this.reconnectAttempt += 1;
    this.reconnectTimer = setTimeout(() => {
      this.reconnectTimer = null;
      if (this.listeners.size > 0) this.connect();
    }, delay);
  }

  /** Replay every active subscription, grouped per channel, after (re)connect. */
  private resubscribeAll() {
    const byChannel = new Map<Channel, string[]>();
    for (const key of this.listeners.keys()) {
      const [channel, symbol] = key.split(':') as [Channel, string];
      byChannel.set(channel, [...(byChannel.get(channel) ?? []), symbol]);
    }
    const channels = [...byChannel].map(([name, symbols]) => ({ name, symbols }));
    if (channels.length > 0) {
      this.send({ type: 'subscribe', payload: { channels } });
    }
  }

  private routeMessage(raw: string) {
    let message: ServerMessage;
    try {
      message = JSON.parse(raw);
    } catch {
      console.warn('[socket] unparseable message', raw.slice(0, 200));
      return;
    }
    if (!('symbol' in message)) return; // subscription acks etc.
    this.listeners.get(subscriptionKey(message.type, message.symbol))?.forEach((listener) => {
      listener(message);
    });
  }

  private send(payload: object) {
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(payload));
    }
    // Not open: resubscribeAll() replays state once the socket opens.
  }

  private setStatus(status: ConnectionStatus) {
    if (this.status === status) return;
    this.status = status;
    this.statusListeners.forEach((listener) => listener(status));
  }
}

export const socketService = new SocketService();

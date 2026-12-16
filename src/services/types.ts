export type Resolution = '1m' | '5m' | '15m' | '30m' | '1h' | '4h' | '1d' | '1w';

export type Channel = 'v2/ticker' | 'l2_orderbook' | 'all_trades' | `candlestick_${Resolution}`;

export type ConnectionStatus = 'connecting' | 'connected' | 'disconnected';

export interface SubscribePayload {
  channels: { name: Channel; symbols?: string[] }[];
}

export interface SubscriptionsAck {
  type: 'subscriptions';
  payload: SubscribePayload;
}

// Subset of the server's v2/ticker payload that the app consumes.
export interface TickerMessage {
  type: 'v2/ticker';
  symbol: string;
  description: string;
  close: number;
  open: number;
  high: number;
  low: number;
  mark_price: string;
  spot_price: string;
  volume: number;
  turnover_usd: number;
  funding_rate: string;
  /** Ratio vs 24h ago, e.g. "1.0123" => +1.23% */
  ltp_change_24h: string;
  timestamp: number;
}

export type OrderbookLevel = [price: string, size: string];

export interface OrderbookMessage {
  type: 'l2_orderbook';
  symbol: string;
  /** Best bid first (descending price), 500 levels. */
  bids: OrderbookLevel[];
  /** Best ask first (ascending price), 500 levels. */
  asks: OrderbookLevel[];
  timestamp: number;
}

export interface TradeMessage {
  type: 'all_trades';
  symbol: string;
  price: string;
  size: number;
  buyer_role: 'maker' | 'taker';
  seller_role: 'maker' | 'taker';
  /** Microseconds. */
  timestamp: number;
}

export interface CandlestickMessage {
  type: `candlestick_${Resolution}`;
  symbol: string;
  resolution: Resolution;
  /** Microseconds; changes when a new candle begins. */
  candle_start_time: number;
  open: string;
  high: string;
  low: string;
  close: string;
  volume: number;
  timestamp: number;
}

export type ServerMessage =
  | TickerMessage
  | OrderbookMessage
  | TradeMessage
  | CandlestickMessage
  | SubscriptionsAck;

import { useEffect, useRef, useState } from 'react';
import { socketService } from '../services/socketService';
import type { TradeMessage } from '../services/types';

const FLUSH_INTERVAL_MS = 150;

export interface Trade {
  id: number;
  price: string;
  size: number;
  side: 'buy' | 'sell';
  time: string;
}

let nextTradeId = 1;

function toTrade(message: TradeMessage): Trade {
  return {
    id: nextTradeId++,
    price: message.price,
    size: message.size,
    // No explicit side on the feed: the taker is the aggressor.
    side: message.buyer_role === 'taker' ? 'buy' : 'sell',
    time: new Date(message.timestamp / 1000).toLocaleTimeString('en-US', { hour12: false }),
  };
}

/**
 * Rolling list of the most recent trades for a symbol, newest first.
 * Incoming trades are buffered and flushed on an interval; the list is
 * capped at `limit`, so memory stays constant at any update frequency.
 */
export function useTrades(symbol: string, limit = 30) {
  const [trades, setTrades] = useState<Trade[]>([]);
  const pending = useRef<Trade[]>([]);

  useEffect(() => {
    if (!symbol) return;
    setTrades([]);
    const unsubscribe = socketService.subscribe('all_trades', symbol, (message) => {
      pending.current.push(toTrade(message as TradeMessage));
    });

    const flushTimer = setInterval(() => {
      if (pending.current.length === 0) return;
      const fresh = pending.current.reverse(); // newest first
      pending.current = [];
      setTrades((previous) => [...fresh, ...previous].slice(0, limit));
    }, FLUSH_INTERVAL_MS);

    return () => {
      unsubscribe();
      clearInterval(flushTimer);
    };
  }, [symbol, limit]);

  return trades;
}

export default useTrades;

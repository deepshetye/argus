import { useEffect, useRef, useState } from 'react';
import { socketService } from '../services/socketService';
import type { OrderbookLevel, OrderbookMessage } from '../services/types';

const FLUSH_INTERVAL_MS = 150;

export interface OrderbookRow {
  /** Raw server string — already at the symbol's tick precision. */
  price: string;
  size: string;
  /** Cumulative size from the top of the book down to this row. */
  total: number;
}

export interface OrderbookView {
  bids: OrderbookRow[];
  asks: OrderbookRow[];
  /** Largest cumulative total on either side — scales the depth bars. */
  maxTotal: number;
  spread: number;
  spreadPct: number;
}

function toRows(levels: OrderbookLevel[], depth: number): OrderbookRow[] {
  let total = 0;
  return levels.slice(0, depth).map(([price, size]) => {
    total += parseFloat(size);
    return { price, size, total };
  });
}

function buildView(message: OrderbookMessage, depth: number): OrderbookView {
  const bids = toRows(message.bids, depth);
  const asks = toRows(message.asks, depth);
  const maxTotal = Math.max(bids[bids.length - 1]?.total ?? 0, asks[asks.length - 1]?.total ?? 0);
  const bestBid = parseFloat(bids[0]?.price ?? '0');
  const bestAsk = parseFloat(asks[0]?.price ?? '0');
  const spread = bestAsk - bestBid;
  const spreadPct = bestAsk > 0 ? (spread / bestAsk) * 100 : 0;
  return { bids, asks, maxTotal, spread, spreadPct };
}

/**
 * Live top-of-book view for a symbol. The server sends full 500-level
 * snapshots every 10-40ms; only the latest snapshot is kept and it is
 * sliced/aggregated outside render on a bounded flush interval.
 */
export function useOrderbook(symbol: string, depth = 10) {
  const [view, setView] = useState<OrderbookView | null>(null);
  const latest = useRef<OrderbookMessage | null>(null);

  useEffect(() => {
    if (!symbol) return;
    const unsubscribe = socketService.subscribe('l2_orderbook', symbol, (message) => {
      latest.current = message as OrderbookMessage;
    });

    const flushTimer = setInterval(() => {
      if (!latest.current) return;
      const snapshot = latest.current;
      latest.current = null;
      setView(buildView(snapshot, depth));
    }, FLUSH_INTERVAL_MS);

    return () => {
      unsubscribe();
      clearInterval(flushTimer);
    };
  }, [symbol, depth]);

  return view;
}

export default useOrderbook;

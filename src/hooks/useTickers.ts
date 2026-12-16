import { useEffect, useRef, useState } from 'react';
import { socketService } from '../services/socketService';
import type { TickerMessage } from '../services/types';

const FLUSH_INTERVAL_MS = 150;

/**
 * Live ticker data for a set of symbols. Subscribes on mount, unsubscribes on
 * unmount. Incoming messages (every 10-50ms per symbol) are buffered and
 * flushed to state on an interval so render frequency stays bounded.
 */
export function useTickers(symbols: readonly string[]) {
  const [tickers, setTickers] = useState<Record<string, TickerMessage>>({});
  const pending = useRef<Record<string, TickerMessage>>({});

  useEffect(() => {
    const unsubscribers = symbols.map((symbol) =>
      socketService.subscribe('v2/ticker', symbol, (message) => {
        pending.current[symbol] = message as TickerMessage;
      })
    );

    const flushTimer = setInterval(() => {
      if (Object.keys(pending.current).length === 0) return;
      const updates = pending.current;
      pending.current = {};
      setTickers((previous) => ({ ...previous, ...updates }));
    }, FLUSH_INTERVAL_MS);

    return () => {
      unsubscribers.forEach((unsubscribe) => unsubscribe());
      clearInterval(flushTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [symbols.join(',')]);

  return tickers;
}

export default useTickers;

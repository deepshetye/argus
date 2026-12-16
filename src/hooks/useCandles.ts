import { useEffect, useRef, useState } from 'react';
import { socketService } from '../services/socketService';
import type { CandlestickMessage, Resolution } from '../services/types';

const FLUSH_INTERVAL_MS = 150;

export interface Candle {
  startTime: number;
  open: number;
  high: number;
  low: number;
  close: number;
}

function toCandle(message: CandlestickMessage): Candle {
  return {
    startTime: message.candle_start_time,
    open: parseFloat(message.open),
    high: parseFloat(message.high),
    low: parseFloat(message.low),
    close: parseFloat(message.close),
  };
}

/**
 * Live candle series for a symbol. The server streams the current candle as
 * it forms (no history API), so the series grows one candle per resolution
 * period: same start time replaces the last candle, a new start time appends.
 */
export function useCandles(symbol: string, resolution: Resolution = '1m', limit = 40) {
  const [candles, setCandles] = useState<Candle[]>([]);
  const latest = useRef<CandlestickMessage | null>(null);

  useEffect(() => {
    if (!symbol) return;
    setCandles([]);
    const unsubscribe = socketService.subscribe(`candlestick_${resolution}`, symbol, (message) => {
      latest.current = message as CandlestickMessage;
    });

    const flushTimer = setInterval(() => {
      if (!latest.current) return;
      const candle = toCandle(latest.current);
      latest.current = null;
      setCandles((previous) => {
        const last = previous[previous.length - 1];
        if (last && last.startTime === candle.startTime) {
          return [...previous.slice(0, -1), candle];
        }
        return [...previous, candle].slice(-limit);
      });
    }, FLUSH_INTERVAL_MS);

    return () => {
      unsubscribe();
      clearInterval(flushTimer);
    };
  }, [symbol, resolution, limit]);

  return candles;
}

export default useCandles;

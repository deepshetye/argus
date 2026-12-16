import { CONFIG_API_URL } from './config';

export type StressLevel = '1x' | '2x' | '4x';

type Interval = { min: number; max: number };

// The server's default stream intervals in ms (its config.js).
const DEFAULTS: Record<string, Interval> = {
  all_trades: { min: 5, max: 20 },
  candlestick: { min: 5, max: 20 },
  l2_orderbook: { min: 10, max: 40 },
  'v2/ticker': { min: 10, max: 50 },
};

const MULTIPLIER: Record<StressLevel, number> = { '1x': 1, '2x': 2, '4x': 4 };

// N× message rate = intervals divided by N (server requires min >= 1).
function scaled(level: StressLevel): Record<string, Interval> {
  const factor = MULTIPLIER[level];
  return Object.fromEntries(
    Object.entries(DEFAULTS).map(([channel, { min, max }]) => {
      const scaledMin = Math.max(1, Math.round(min / factor));
      return [channel, { min: scaledMin, max: Math.max(scaledMin, Math.round(max / factor)) }];
    })
  );
}

/** Set the mock server's global update frequency via its runtime config API. */
export async function setServerIntervals(level: StressLevel): Promise<void> {
  const response = await fetch(`${CONFIG_API_URL}/intervals`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(scaled(level)),
  });
  if (!response.ok) {
    throw new Error(`intervals update failed: ${response.status}`);
  }
}

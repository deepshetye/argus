import Constants from 'expo-constants';

// Resolve the dev machine's IP from Metro so simulators, emulators and
// physical devices all reach the local mock server without hardcoded IPs.
const devHost = Constants.expoConfig?.hostUri?.split(':')[0] ?? 'localhost';

export const WS_URL = `ws://${devHost}:8080`;
export const CONFIG_API_URL = `http://${devHost}:3000`;

// The mock server has no products endpoint; this mirrors its config.js.
export const SYMBOLS = ['BTCUSD', 'ETHUSD', 'XRPUSD', 'SOLUSD', 'PAXGUSD', 'DOGEUSD'] as const;
export type ProductSymbol = (typeof SYMBOLS)[number];

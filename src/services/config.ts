import { Platform } from 'react-native';
import Constants from 'expo-constants';

// Resolve the dev machine's IP from Metro so simulators, emulators and
// physical devices all reach the local mock server without hardcoded IPs.
// Without Metro (release builds) fall back to the platform's host alias:
// Android emulators reach the host at 10.0.2.2, iOS simulators at localhost.
const fallbackHost = Platform.OS === 'android' ? '10.0.2.2' : 'localhost';
const devHost = Constants.expoConfig?.hostUri?.split(':')[0] ?? fallbackHost;

export const WS_URL = `ws://${devHost}:8080`;
export const CONFIG_API_URL = `http://${devHost}:3000`;

// The mock server has no products endpoint; this mirrors its config.js.
export const SYMBOLS = ['BTCUSD', 'ETHUSD', 'XRPUSD', 'SOLUSD', 'PAXGUSD', 'DOGEUSD'] as const;
export type ProductSymbol = (typeof SYMBOLS)[number];

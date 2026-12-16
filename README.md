# Argus — Crypto Price Tracker

A React Native (Expo, TypeScript) app that streams live market data — tickers, a depth-visualized orderbook, and recent trades — from a local mock WebSocket server.

| | |
|---|---|
| Stack | React Native 0.88 · Expo SDK 58 (bare workflow) · TypeScript · Expo Router |
| State | Zustand (+ MMKV persistence for favorites) |
| Data | Single shared WebSocket, ref-counted channel subscriptions |

## Setup

### 1. Start the mock server

```bash
git clone https://github.com/saxenanickk/socket-custom-load plutus-server
cd plutus-server
npm install
node index.js        # or: bun start / docker compose up
```

Serves WebSocket market data on `:8080` and a runtime config API on `:3000`.

### 2. Run the app

```bash
npm install          # if peer-dep errors: npm install --legacy-peer-deps
npx expo run:ios     # or: npx expo run:android
```

> **Expo Go is not supported** — the app uses `react-native-mmkv` (native module), so it needs the dev build that `run:ios` / `run:android` produces. After the first native build, day-to-day development only needs `npx expo start`.

**Networking:** the app derives the server host from Metro's `hostUri`, so simulators, emulators, and physical devices on the same Wi-Fi as your machine all reach the server with **zero config**. No hardcoded IPs.

## Project structure

```
src/
├── app/                      # Expo Router routes (file = screen)
│   ├── _layout.tsx           #   Stack navigator + status bar
│   ├── index.tsx             #   Product list (search, All/★ filter)
│   └── product/[symbol].tsx  #   Detail: ticker stats, orderbook, trades
├── components/               # Reusable UI (dumb, prop-driven)
│   ├── AppText.tsx           #   Themed Text wrapper
│   ├── SearchInput.tsx       #   Styled TextInput passthrough
│   ├── Toggle.tsx            #   Generic typed segmented control
│   ├── ProductListItem.tsx   #   Memoized list row
│   ├── FavoriteStar.tsx      #   Favorite toggle (store-connected)
│   ├── ScreenHeader.tsx      #   Themed safe-area header shell
│   ├── TickerStats.tsx       #   Price block + stat tiles
│   ├── StatTile.tsx          #   Label/value tile
│   ├── Orderbook.tsx         #   Top-10 bids/asks with depth bars
│   ├── TradesList.tsx        #   Last 30 trades with arrival flash
│   ├── CandleChart.tsx       #   Pure-View mini candlestick chart
│   ├── ThemeToggle.tsx       #   Auto / light / dark preference pill
│   ├── StressModeBar.tsx     #   1x/2x/4x server-rate presets
│   ├── ConnectionDot.tsx     #   Status-colored dot
│   └── ConnectionFooter.tsx  #   Static connection status bar
├── hooks/                    # Stateful logic; the only layer screens talk to for data
│   ├── useTickers.ts         #   Live tickers for N symbols (batched)
│   ├── useOrderbook.ts       #   Top-of-book view (snapshot coalescing)
│   ├── useTrades.ts          #   Rolling ring buffer of trades
│   ├── useCandles.ts         #   Live candle series (forming candle + history)
│   ├── useConnectionStatus.ts#   connected / connecting / disconnected
│   ├── useTheme.ts           #   Preference + OS scheme -> resolved palette
│   └── useDebouncedValue.ts  #   Generic debounce
├── services/                 # Transport + contracts; no React in here
│   ├── config.ts             #   Server URLs (Metro-derived host), symbol list
│   ├── types.ts              #   Typed WS messages (ticker, orderbook, trade)
│   ├── intervalsService.ts   #   Stress presets -> POST /intervals (HTTP)
│   └── socketService.ts      #   Connection manager (see below)
├── state/
│   ├── mmkv.ts               #   App-wide MMKV instance + zustand adapter
│   ├── stressStore.ts        #   Applied stress level (in-memory)
│   ├── favoritesStore.ts     #   Persisted favorites (zustand + persist)
│   └── themeStore.ts         #   Persisted theme preference (system/light/dark)
├── utils/
│   └── formatters.ts         #   Price / % / compact-number / funding formatters
└── theme.ts                  #   Light/dark palettes (semantic tokens)
```

## Approach

**Layering.** Screens → hooks → service → typed config, mirroring a conventional REST stack (`useQuery` → service → axios) but for WebSockets. Screens never touch the socket; hooks own subscription lifecycles; the service owns the connection.

**One socket, ref-counted subscriptions.** `socketService` is a singleton over a single WebSocket. Subscriptions are keyed `channel:symbol` and ref-counted: the server `subscribe` is sent only for the first listener of a key and `unsubscribe` only when the last one leaves. The list and detail screens can share a ticker stream with zero duplicate traffic, and navigating away provably releases channels (no leaks — StrictMode-safe).

**Reconnection.** Exponential backoff (1s → 15s cap). On reconnect, every active subscription is replayed in one grouped message. Status changes are broadcast and surfaced in the footer on every screen. On app foreground (`AppState`), any pending backoff is skipped and the socket reconnects immediately — the OS frequently kills sockets while the app is backgrounded.

**Performance under high-frequency updates.** The server emits every 5–50 ms per channel; the UI deliberately does not render at that rate:

- Hooks buffer messages in refs and flush to React state every 150 ms — render frequency is bounded regardless of server frequency.
- The orderbook keeps only the latest 500-level snapshot (older ones are overwritten, never queued) and slices/aggregates the top 10 outside render. Rows are fixed slots keyed by position with fixed heights — levels update in place with no remounts and no layout shift. Depth bars are absolutely-positioned background views.
- Trades live in a capped ring buffer (30) — constant memory at any frequency. Rows are memoized and keyed by id; the arrival flash animates opacity only, on the native driver.
- List rows are memoized; `tabular-nums` prevents numeric width shimmer; search input debounces filtering.

Measured (iOS simulator, **release** build, detail screen open, server at max rates — trades 1–5 ms, 500-level orderbook 5–10 ms, ticker 5–10 ms, sustained 80 s): CPU ~45% of one core (idle ~30%), memory flat at ~350 MB (±20 MB heap high-water), instant recovery to idle when rates drop. Note: in **debug** builds memory appears to grow under stress — that is the dev inspector retaining WebSocket frames, not app state; every app-side buffer is capped or latest-only. Judge memory in a release build. Android (emulator, release): ~50% CPU under the same stress, PSS flat at ~110-120 MB with visible GC reclaim, idle recovery within seconds.

**Stress Test Mode (bonus).** 1x / 2x / 4x rate presets on the detail screen drive the server's `POST /intervals` runtime config API (global, all channels) — intervals are the server defaults divided by the multiplier. The optimizations that keep the app usable at Extreme are the batching/coalescing measures above — measured results included.

**Mini candlestick chart (bonus).** Drawn with plain Views (wick + body per candle) — no chart library. The server has no history API, so the series honestly builds from the live `candlestick_1m` stream: the forming candle updates in place and a new one appends each minute (capped at 40).

**Theming (bonus).** Light/dark palettes under shared semantic tokens; `useTheme()` resolves a persisted preference (system/light/dark) against the OS color scheme, and the status bar style follows. The header pill cycles Auto → light → dark; MMKV persistence means the chosen theme is correct on the first frame.

**Favorites.** Zustand + `persist` over MMKV. MMKV is synchronous, so the store hydrates before first render — no flash of unstarred rows, no rehydration handling.

## What I'd improve with more time

- **Unit tests** — `useTickers`, `useOrderbook` ring/flush behavior, and formatters.
- **Viewport-scoped subscriptions** — ref-counting makes subscribing to only visible rows a one-line change; unnecessary at 6 symbols, required at 500.
- An **ErrorBoundary** around the detail sections.

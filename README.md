# Downlink

> _Space news, received._

Downlink is a React Native (Expo) discovery app for space news, built for **IN3210 Mobile Applications Development, Assignment 2**.

You play a **commander at a ground station** receiving **transmissions** (space news articles). Articles you save go into your **Mission Logbook**. When the internet drops, the app keeps working from **onboard records**, like a spacecraft that has lost signal. That story is the **offline-first** twist.

| Assignment choice | Value                                                                                                                        |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Domain            | Space & Science                                                                                                              |
| Twist             | Offline-first                                                                                                                |
| Bonus             | Dark mode toggle (Night Ops), remembered after restart. Also RNTL component tests.                                           |
| Data              | [Spaceflight News API v4](https://api.spaceflightnewsapi.net/v4/docs/) (articles), [DummyJSON](https://dummyjson.com) (auth) |

## Demo video

▶ [Watch the demo video (Google Drive, under 3 minutes)](https://drive.google.com/file/d/1uvlVKIi4yA5leq9BU2__u4ONYLLxzgui/view?usp=share_link): app flow, then a code walkthrough of the technologies and the offline-first twist.

**Android APK:** [v1.0.0 release](https://github.com/dhananjaya-hbc/downlink/releases/tag/v1.0.0)

## Screenshots

| Login                                | Transmissions (Home)               | Transmission Decoded (Details)           |
| ------------------------------------ | ---------------------------------- | ---------------------------------------- |
| ![Login](docs/screenshots/login.png) | ![Home](docs/screenshots/home.png) | ![Details](docs/screenshots/details.png) |

| Mission Logbook (Favourites)             | Offline twist                            | Night Ops                                    |
| ---------------------------------------- | ---------------------------------------- | -------------------------------------------- |
| ![Logbook](docs/screenshots/logbook.png) | ![Offline](docs/screenshots/offline.png) | ![Night Ops](docs/screenshots/night-ops.png) |

## Features

- **Authentication:** register (Enlist) and login (Crew Access Form) with react-hook-form + Zod validation. The token is kept in the Keychain/Keystore through `expo-secure-store`, never in AsyncStorage. The session is restored on launch, and **End Session** clears it.
- **Navigation:** React Navigation with a separate auth flow, bottom tabs (Transmissions, Logbook, Station) and a Transmissions → Details stack. Every route's params are typed.
- **Transmissions:** article cards with image, title and summary. Loading, error (with retry) and empty states. Pull-to-refresh ("Re-scan frequencies") and infinite scroll.
- **Transmission Decoded:** receives only an article `id` and loads its own data.
- **Mission Logbook:** add or remove favourites from the list and Details. They are saved across restarts.
- **Offline-first:** the last loaded list and all favourites work with no connection. A banner shows when offline, and data refreshes by itself when the connection returns.
- **Station:** the commander's profile, onboard memory stats and the Night Ops / Day Ops toggle.
- **Styling:** theme tokens in one place, Feather icons for all icons, touch targets of at least 48, responsive layout.

## Tech stack

| Concern         | Choice                                                                         |
| --------------- | ------------------------------------------------------------------------------ |
| Framework       | Expo (SDK 58), React Native 0.88, React 19, TypeScript                         |
| Navigation      | React Navigation (native stack and bottom tabs)                                |
| State and data  | Redux Toolkit and RTK Query                                                    |
| Persistence     | redux-persist with AsyncStorage (favourites, cached list, theme, user profile) |
| Secure token    | `expo-secure-store`                                                            |
| Forms           | react-hook-form, Zod, `@hookform/resolvers`                                    |
| Network status  | `@react-native-community/netinfo`                                              |
| Images          | `expo-image` with disk caching                                                 |
| Icons           | Feather (`@expo/vector-icons`)                                                 |
| Fonts           | Courier Prime and IBM Plex Sans (`@expo-google-fonts`)                         |
| Tests           | Jest (`jest-expo`) and React Native Testing Library                            |
| Lint and format | ESLint (Expo config) and Prettier                                              |

## Getting started

**Android APK:** download `downlink-v1.0.0.apk` from the [v1.0.0 release](https://github.com/dhananjaya-hbc/downlink/releases/tag/v1.0.0) and install it on an Android phone. No computer needed.

To run from source instead:

**Prerequisites:** Node.js 22 or newer, npm, and the **Expo Go** app on your phone (same Wi-Fi as your computer).

```bash
git clone https://github.com/dhananjaya-hbc/downlink.git
cd downlink
npm install
npx expo start
```

Scan the QR code with Expo Go. Expo Go may ask you to sign in to a free Expo account, and the same account must be signed in on the computer with `npx expo login`.

**Demo account** (DummyJSON): username `emilys`, password `emilyspass`.

> Registration is **simulated**. DummyJSON replies "created" to `POST /users/add` but does not save the user, so a new account cannot log in. Use the demo account to sign in.

### Scripts

| Command            | What it does                  |
| ------------------ | ----------------------------- |
| `npm start`        | Start the Expo dev server     |
| `npm run lint`     | ESLint (zero errors expected) |
| `npm test`         | Run all Jest tests            |
| `npm run format`   | Format the code with Prettier |
| `npx tsc --noEmit` | Type-check the project        |

## Architecture overview

The code is organised **by feature**, with shared building blocks outside the features. The rule is to keep layers separate: API calls only in `*Api.ts` files, state only in slices, and screens never call `fetch` directly.

```
src/
  app/          store, typed hooks, persist config, network listeners
  navigation/   root navigator, auth stack, tabs, transmissions stack, typed param lists
  features/
    auth/         login, register, session restore, authApi, authSlice, Zod schemas, token storage
    articles/     articlesApi (RTK Query), Transmissions list, Details, TelexSlip card
    favourites/   favouritesSlice, LogButton, Logbook screen
    offline/      networkSlice, cacheSlice, selectors, SignalDot, HazardBanner
    station/      Station screen, themeSlice
  theme/        tokens (colours, spacing, fonts), ThemeProvider, useTheme
  components/   AppText, Button, TextField, Stamp, Screen, PaperCard, FormSheet, BrandHeader, loading/error/empty states
  utils/        relativeTime, formatEntry
__tests__/      Jest and RNTL tests
```

**Data flow**

```
Screen ──useQuery / useSelector──▶ Redux store ◀── RTK Query (articlesApi, authApi) ──▶ network
                                       │
                                       ├── favourites, cache, theme, auth.user ──▶ redux-persist ──▶ AsyncStorage
                                       └── network (online / offline), never persisted

access token ──▶ expo-secure-store (Keychain / Keystore), never in Redux
```

## State management: Redux Toolkit with RTK Query

Server data (articles, login, the current user) goes through **RTK Query**. App state (favourites, cached list, theme, connectivity, signed-in user) lives in **Redux Toolkit slices**.

- RTK Query gives loading, error and caching flags for free, so there is no hand-written loading boilerplate and no duplicated request logic. Each screen uses a generated hook such as `useGetArticlesInfiniteQuery`.
- It has built-in support for the things this app needs: refetch on reconnect, paging with `infiniteQuery`, and reacting to a successful fetch from another slice (`matchFulfilled`), which is how the offline cache is filled.
- Plain thunks would have meant writing the loading flags, the caching and the refetch rules by hand. Redux-Saga would be more machinery than this app needs.

## How the offline-first twist works

1. **Network slice:** a NetInfo listener dispatches `setConnected(true/false)`. A `justReconnected` flag drives the green "Downlink restored" bar.
2. **Custom RTK Query listeners:** RTK Query's default listeners use browser events that do not fire reliably in React Native. `setupNetworkListeners.ts` passes NetInfo (online/offline) and AppState (focus) to `setupListeners`, and `articlesApi` uses `refetchOnReconnect: true`.
3. **Cache slice (persisted):** whenever `getArticles` succeeds, the loaded articles and the sync time are saved (`matchFulfilled`).
4. **Transmissions fallback:** if the device is offline or the request fails, the list shows the saved copy with an **ONBOARD COPY** stamp. The error screen appears only when there is nothing saved.
5. **Favourites store the full article**, so the Logbook and Details work with no connection.
6. **Details fallback:** the screen receives only `{ id }`. If the request fails it looks the id up with `selectOfflineArticleById` (favourites first, then the cached list).
7. **Images:** `expo-image` caches to disk, so seen images still show offline.
8. **Opening the app offline:** the signed-in user's profile (name only, never the token) is persisted, so a returning user opens straight into the app. The token is still checked against the server whenever the device is online.

## Authentication and token security

- Login calls DummyJSON `POST /auth/login`. On success `authApi` saves the access token with `expo-secure-store` and puts the user in Redux.
- On launch, the saved token is checked with `GET /auth/me`. An expired or invalid token ends the session. A network error keeps the saved profile so the app still opens offline.
- Logout (**End Session**) deletes the token first, then clears the state. Favourites and the cached list stay on the device.

## Testing

```bash
npm test
```

- **Validation:** Zod login and register rules (`schemas.test.ts`).
- **Reducers:** favourites, cache, network and theme slices.
- **Utilities:** relative time, logbook entry numbers, page merging with de-duplication.
- **Component tests (RNTL):** the log button toggles a favourite and updates its accessibility label; the error state's Retry button calls `onRetry`.

41 tests in 9 suites pass, and `npm run lint` reports 0 errors.

## Key decisions

### 1. RTK Query for server data

I chose RTK Query. With one hook, useGetArticlesInfiniteQuery(), I get the articles, the loading and error states, refetch for retry and pull-to-refresh, and fetchNextPage for loading more on scroll, so I didn't have to write my own fetch thunks, loading flags or caching code. It also caches the results and refetches automatically when the internet comes back, which helped with my offline-first twist.

### 2. Token in SecureStore, profile in AsyncStorage

The token is stored in SecureStore because it is the key to the account: anyone who steals it can call the API as me. SecureStore encrypts it in the phone's Keychain/Keystore, while AsyncStorage is plain unencrypted text. The name and username aren't secret and can't be used to log in, so it's fine to keep them in AsyncStorage. That lets the app show "Cmdr. <name>" and open the main screens offline without calling /auth/me. The trade-off is that the saved profile can go stale if the user changes their details on the server. It also leaves some personal info on the phone unencrypted, so logout has to clear it too.

End Session clears two things. First, deleteToken() removes the token from SecureStore. Second, clearSession() removes the user from Redux, and redux-persist then wipes the saved profile from AsyncStorage, which sends me back to the login screen. The token goes first, and the code waits for it to finish, because the token is what lets the app log back in. If the app crashed or was closed halfway through, the token is already gone, so on the next start session restore finds nothing and the user stays logged out. If the order were reversed and the app crashed in between, the token would still be there and the app would silently log the user back in.

### 3. Favourites store the whole article

I save the whole article because the Logbook and Details screens need the title, image, summary and source to display it, and offline there is no API to fetch them from. If I saved only the id, opening the Logbook with no internet would give me a list of numbers and nothing to show, and Details would hit the error screen for any article that isn't also in the cached list. With the full object, the Logbook works with no extra fetch, and the Details fallback (selectOfflineArticleById) finds the article in favourites first. The cost is more space in AsyncStorage, and the saved copy can go out of date if the article is edited on the server, because it's a snapshot from the moment I logged it.

## Use of AI tools

I used an AI coding assistant while building this project. What I used it for, and where I corrected or changed its output, is described in [AI_USAGE.md](AI_USAGE.md).

## Credits

- News data: [Spaceflight News API](https://spaceflightnewsapi.net)
- Authentication demo: [DummyJSON](https://dummyjson.com)
- Fonts: Courier Prime and IBM Plex Sans (Google Fonts)

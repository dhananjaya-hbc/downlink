# CLAUDE.md — Downlink (IN3210 Assignment 2)

> This file is read by Claude Code at the start of every session.
> It describes the project, the rules for how we work together, and the step-by-step roadmap.

---

## 1. Who I am and how I want to work

I am a 3rd-year IT undergraduate (University of Moratuwa) building this app for **IN3210 Mobile Applications Development, Assignment 2**. Deadline: **13 December 2026, 11:59 PM (Sri Lanka time)**.

**I want to LEARN while building, not just receive code.** I must be able to explain every line in a narrated demo video, so follow these teaching rules strictly:

### Teaching mode rules (follow on EVERY step)
1. **One step at a time.** Only work on the current step from the roadmap (section 8). Never jump ahead or build several steps at once.
2. **Before coding, explain** (max ~150 words, simple English):
   - the goal of this step,
   - the key concept(s) involved (e.g. "what is RTK Query and why use it"),
   - which files you will create or change and why.
3. **Then write the code** in small, readable files. Add short comments only where the logic is not obvious. No giant files.
4. **Let me run things myself.** Tell me the exact command(s) to run (install, start, test, lint) and what output I should expect. Do not assume it worked — wait for me to report back.
5. **"Your turn" task:** where it is reasonable, leave ONE small piece for me to write myself (e.g. one validation rule, one empty-state message, one test case) with a hint. Review my attempt when I share it.
6. **Verify:** tell me how to check the step works on my phone/emulator (what to tap, what I should see).
7. **Quick check:** ask me 2–3 short questions about what we just built so I can test my understanding. Correct me kindly if I'm wrong.
8. **Commit:** suggest a conventional commit message (e.g. `feat(auth): store token in SecureStore`). I will commit myself. One feature = one commit.
9. **AI log:** add 1–2 lines to `docs/ai-log.md` describing what AI helped with in this step. When I change or correct your output, remind me to note it there (I need at least one such case for `AI_USAGE.md`).
10. **STOP** and wait for me to type `next` before starting the next step.

### Other rules
- If I type `explain <thing>`, go deeper on that concept with an example from our own code.
- If I type `why`, give me the reasoning and the alternatives you rejected.
- If I'm stuck on an error, help me read the error first before giving the fix.
- **Do not write the README "Key decisions" section for me.** That must be in my own words. You may ask me guiding questions and review my draft.
- Always use `npx expo install <pkg>` for packages so versions match the installed Expo SDK. Check `package.json` before assuming versions.
- Keep explanations short. I prefer bullet points and small code blocks.

---

## 2. My assignment (digits from index 234052)

- Last digit **2 → Domain: Space & Science**
- Second-last digit **5 → Twist: Offline-first**
  - The last loaded list and all favourites are available with **no internet connection**.
  - An **offline banner** appears when the device is offline.
  - Data **refreshes automatically** when the device comes back online.

### Core requirements (all must be met)
1. **Auth:** register + login with validation (react-hook-form + Zod). On success go to Home and show the user's name in the header/profile. Token stored **securely** (expo-secure-store → Keychain/Keystore). **AsyncStorage/MMKV are NOT allowed for the token.** Logout clears the session. Auth uses **DummyJSON** (register may be simulated via `POST /users/add`, then redirect to login).
2. **Navigation:** React Navigation with separate auth flow, bottom tabs (at least Home and Favourites), Home → Details stack. **Route params must be typed.**
3. **Home:** API items as cards (image, title, description/status) with **loading, error (with retry) and empty** states.
4. **Details:** receives **only an item ID**, loads its own data, has a favourite toggle.
5. **State:** Redux Toolkit + **RTK Query**.
6. **Favourites:** add/remove from list and Details, a Favourites tab, persisted across restarts (AsyncStorage via redux-persist).
7. **Styling:** theme tokens in one place (colours, spacing, typography), **Feather icons for ALL icons**, responsive, touch targets ≥ 44pt / 48dp.
8. **Code quality:** TypeScript everywhere, feature-based folders, **ESLint with zero errors**, **≥ 3 meaningful Jest tests**.
9. **Bonus (chosen):** dark mode toggle remembered after restart.
10. **Git:** feature-based commits spread over the week (never one big commit).
11. **Deliverables:** public GitHub repo, README (setup, screenshots of Login/Home/Details/Favourites/offline twist, architecture overview, state-management choice, Key decisions), `AI_USAGE.md`, ≤ 3 min demo video (1 min app flow + 2 min narrated code walkthrough), optional release APK.

---

## 3. App concept — "Downlink"

**Tagline:** *Space news, received.*

The user is a **commander at a ground station** receiving **transmissions** (space news articles) from space. Saved items go into the **Mission Logbook**. When the internet drops, the app keeps working from **onboard records** — just like a real spacecraft losing signal. That story IS the offline-first twist.

### Vocabulary (use consistently in UI copy)
| Normal | Downlink |
|---|---|
| Login screen | Crew Access Form |
| Login button | Initiate Downlink |
| Register | Enlist |
| Home / list | Transmissions |
| Details | Transmission Decoded |
| Favourite / unfavourite | Log / Remove from log |
| Favourites tab | Mission Logbook |
| Profile tab | Station |
| Logout | End Session |
| Offline | Downlink lost — operating on onboard records |
| Back online | Downlink restored |
| Dark / light mode | Night Ops / Day Ops |
| Pull to refresh | Re-scan frequencies |

---

## 4. Visual theme — "Apollo Telex" (1969 mission-control retro)

The app looks like **printed telex reports from the Apollo era**: cream paper, typewriter text, NASA-orange accents, ink stamps. Flat design — no blur, no heavy shadows.

### Colour tokens
| Token | Day Ops (light, default) | Night Ops (dark) |
|---|---|---|
| `background` | `#F3ECDD` paper cream | `#16130F` control-room black |
| `surface` (cards/slips) | `#FBF7EE` | `#221D17` |
| `text` | `#1C1B19` ink | `#F1E6CF` |
| `textMuted` | `#8C8577` | `#A39882` |
| `primary` (Apollo orange) | `#E4572E` | `#FF7A4D` |
| `secondary` (mission blue) | `#1D3557` | `#FFB347` amber |
| `success` | `#2F6B3B` | `#7BC47F` |
| `danger` | `#B3261E` | `#FF6B5E` |
| `border` | `#1C1B19` | `#F1E6CF` (at low opacity) |
| `hazard` (offline stripes) | `#E4572E` + `#1C1B19` | `#FFB347` + `#16130F` |

### Typography
- **Headings, codes, labels, buttons:** `Courier Prime` (typewriter) — via `@expo-google-fonts/courier-prime`
- **Body text:** `IBM Plex Sans` — via `@expo-google-fonts/ibm-plex-sans`
- Labels in UPPERCASE with letter-spacing (e.g. `TX-24813`, `RECEIVED`, `ENTRY 004`).

### Spacing & shape
- Spacing scale: `xs 4, sm 8, md 12, lg 16, xl 24, xxl 32`
- Radius: small (`4`) — paper slips are almost square-cornered
- Borders: 1.5px solid ink, dashed for "tear lines"
- Minimum touch target: **48** (use `minHeight` / `hitSlop`)

### Signature components
- **TelexSlip (article card):** dashed tear line at the top, header row `TX-<id> · <SOURCE>` in Courier, image, title, 2-line summary, footer `T+3h` (relative time) and a star button. A small rotated orange **"RECEIVED"** stamp in the corner.
- **Stamp:** rotated, bordered, uppercase label (e.g. `LOGGED`, `RECEIVED`, `ONBOARD COPY`).
- **HazardBanner (offline):** diagonal orange/black stripes with text `⚠ DOWNLINK LOST · OPERATING ON ONBOARD RECORDS`. When reconnected: green bar `DOWNLINK RESTORED · N TRANSMISSIONS SYNCED`, auto-hides after ~2s.
- **SignalDot:** small dot in the header — green when online, red when offline.
- **Loading:** skeleton slips + text `RECEIVING▌` (blinking cursor).
- **Logbook rows:** ruled-notebook style with `ENTRY 001`, `ENTRY 002`…
- **Login:** "CREW ACCESS FORM" with underlined fields like a paper form.

### Icons (Feather only, via `@expo/vector-icons/Feather`)
`radio` (Transmissions tab), `book-open` (Logbook tab), `user` (Station tab), `star` (log), `wifi-off` (offline), `refresh-cw` (retry), `external-link` (open article), `log-out` (end session), `moon` / `sun` (theme), `alert-triangle` (error), `inbox` (empty).

---

## 5. Tech stack

| Concern | Choice |
|---|---|
| Framework | Expo (TypeScript template), runs in Expo Go; APK via EAS Build |
| Navigation | React Navigation: native-stack + bottom-tabs, typed param lists |
| State | Redux Toolkit + RTK Query |
| Persistence | redux-persist + `@react-native-async-storage/async-storage` (favourites, cache, theme only — NEVER auth token) |
| Secure token | `expo-secure-store` |
| Forms | react-hook-form + zod + `@hookform/resolvers` |
| Network status | `@react-native-community/netinfo` |
| Images | `expo-image` with `cachePolicy="disk"` (thumbnails also work offline) |
| Icons | Feather from `@expo/vector-icons` |
| Fonts | `@expo-google-fonts/courier-prime`, `@expo-google-fonts/ibm-plex-sans`, `expo-font` |
| Tests | Jest (`jest-expo` preset) — optional RNTL / Maestro |
| Lint | ESLint (Expo config) + Prettier |

### APIs
- **Spaceflight News API v4** (no key):
  - `GET https://api.spaceflightnewsapi.net/v4/articles/?limit=20`
  - `GET https://api.spaceflightnewsapi.net/v4/articles/{id}/`
  - Fields used: `id, title, summary, image_url, news_site, url, published_at`
- **DummyJSON auth** (`https://dummyjson.com`):
  - `POST /auth/login` `{ username, password }` → `accessToken`, user info
  - `GET /auth/me` with `Authorization: Bearer <token>`
  - `POST /users/add` (simulated registration — the new user cannot actually log in; demo account is `emilys` / `emilyspass`)

---

## 6. Folder structure (feature-based)

```
src/
  app/            store.ts, hooks.ts (typed useAppDispatch/useAppSelector), persistConfig.ts, setupNetworkListeners.ts
  navigation/     RootNavigator.tsx, AuthStack.tsx, MainTabs.tsx, TransmissionsStack.tsx, types.ts
  features/
    auth/         screens/LoginScreen.tsx, screens/RegisterScreen.tsx, authSlice.ts, authApi.ts, schemas.ts, tokenStorage.ts
    articles/     screens/TransmissionsScreen.tsx, screens/DetailsScreen.tsx, components/TelexSlip.tsx, articlesApi.ts, types.ts
    favourites/   screens/LogbookScreen.tsx, favouritesSlice.ts, components/LogButton.tsx
    offline/      cacheSlice.ts, networkSlice.ts, selectors.ts, components/HazardBanner.tsx, components/SignalDot.tsx
    station/      screens/StationScreen.tsx, themeSlice.ts
  theme/          tokens.ts, ThemeProvider.tsx, useTheme.ts, fonts.ts
  components/     AppText.tsx, Button.tsx, TextField.tsx, Stamp.tsx, LoadingState.tsx, ErrorState.tsx, EmptyState.tsx, Screen.tsx
  utils/          relativeTime.ts
__tests__/        schemas.test.ts, favouritesSlice.test.ts, cacheSlice.test.ts, relativeTime.test.ts
docs/             ai-log.md, screenshots/
```

**Separation rule:** API calls live only in `*Api.ts` files, state only in slices, UI never calls `fetch` directly.

---

## 7. How the offline-first twist works (reference design)

1. **Network slice:** NetInfo listener dispatches `setConnected(true/false)`. A `justReconnected` flag drives the "Downlink restored" banner.
2. **Custom RTK Query listeners:** RTK's default `setupListeners` uses browser `online`/`offline` events, which don't fire reliably in React Native. We call `setupListeners(store.dispatch, customHandler)` where the handler subscribes to **NetInfo** (→ `onOnline`/`onOffline`) and **AppState** (→ `onFocus`/`onFocusLost`). Queries use `refetchOnReconnect: true`.
3. **Cache slice (persisted):** `extraReducers` uses `articlesApi.endpoints.getArticles.matchFulfilled` to save `lastArticles` + `lastSyncedAt` whenever a fetch succeeds.
4. **Home fallback:** if the query errors or the device is offline, show `lastArticles` with an `ONBOARD COPY` stamp instead of the error screen (error screen only if there is no cache at all).
5. **Favourites store the full article object** (not just the ID), so the Logbook and Details work fully offline.
6. **Details fallback:** the screen receives only `{ id }`, calls `useGetArticleQuery(id)`, and if that fails uses `selectOfflineArticleById(id)` (favourites first, then cache).
7. **Images:** `expo-image` with disk caching so previously seen images still show offline.

---

## 8. Step-by-step roadmap

Each step = one teaching cycle (section 1) = one or more commits. Planned dates in brackets.

### Phase 1 — Foundation (Sun 6 Dec)
- **Step 0 — Orientation:** check my Node/Expo/Git setup, explain the project structure Expo created, run the app on my phone with Expo Go.
- **Step 1 — Tooling:** ESLint + Prettier, `npm run lint` script, TypeScript path alias `@/` → `src/`, create the folder skeleton, `docs/ai-log.md`.
- **Step 2 — Theme tokens:** `tokens.ts` (Day Ops + Night Ops), `ThemeProvider`, `useTheme`, load fonts, show a test screen with colours and fonts.
- **Step 3 — Base components:** `AppText`, `Button` (≥ 48dp), `TextField`, `Stamp`, `Screen`, `LoadingState`, `ErrorState`, `EmptyState`.
- **Step 4 — Navigation skeleton:** typed param lists in `navigation/types.ts`, AuthStack, MainTabs (Transmissions / Logbook / Station with Feather icons), TransmissionsStack (Home → Details `{ id: number }`), placeholder screens.

### Phase 2 — Authentication (Mon 7 Dec)
- **Step 5 — Redux store:** `store.ts`, typed hooks, redux-persist setup (whitelist: favourites, cache, theme — NOT auth).
- **Step 6 — Validation:** Zod schemas for login and register + **Jest test #1** (`schemas.test.ts`). Set up Jest here.
- **Step 7 — Login:** Crew Access Form with react-hook-form, `authApi` (RTK Query) for DummyJSON login, save token with `expo-secure-store`, `authSlice` holds user in memory.
- **Step 8 — Session restore & logout:** on app start read token → call `/auth/me` → route to Main or Auth. "Cmdr. <firstName>" in header. End Session clears SecureStore + state + favourites cache stays.
- **Step 9 — Register (Enlist):** form + `POST /users/add`, success message, redirect to Login.

### Phase 3 — Transmissions (Tue 8 Dec)
- **Step 10 — Articles API:** `articlesApi` with `getArticles` and `getArticle(id)`, response types.
- **Step 11 — TelexSlip + Home:** list with FlatList, TelexSlip cards, `relativeTime` util (+ optional test), loading / error-with-retry / empty states, pull-to-refresh ("Re-scan frequencies").
- **Step 12 — Details:** Transmission Decoded screen loading by ID, "Open full report" via `Linking.openURL`.

### Phase 4 — Mission Logbook (Wed 9 Dec)
- **Step 13 — Favourites slice:** add/remove/toggle storing full article, no duplicates, + **Jest test #2** (`favouritesSlice.test.ts`).
- **Step 14 — Log button & Logbook screen:** star on slips + Details, "LOGGED" stamp, Logbook tab with `ENTRY 00N` rows and empty state. Verify persistence by killing and restarting the app.

### Phase 5 — Offline-first twist (Thu 10 Dec)
- **Step 15 — Network detection:** `networkSlice`, NetInfo listener, `SignalDot`, `HazardBanner`.
- **Step 16 — Onboard records:** `cacheSlice` with `matchFulfilled`, Home fallback, Details fallback selector, `expo-image` disk cache, + **Jest test #3** (`cacheSlice.test.ts`, including the fallback selector).
- **Step 17 — Auto-refresh:** custom `setupListeners` with NetInfo + AppState, `refetchOnReconnect`, "Downlink restored · N synced" banner. Full airplane-mode test.

### Phase 6 — Station, bonus & polish (Fri 11 Dec)
- **Step 18 — Station screen:** profile info, onboard memory stats (cached count, logged count, last sync), End Session.
- **Step 19 — Night Ops / Day Ops (bonus):** `themeSlice` persisted, toggle on Station, all screens use tokens.
- **Step 20 — Polish:** responsive layouts (`useWindowDimensions`), touch targets, accessibility labels, check every icon is Feather, `npm run lint` → 0 errors, all tests pass.
- *(Optional)* **Step 21 — Extra tests:** RNTL component test or Maestro login flow.

### Phase 7 — Delivery (Sat 12 – Sun 13 Dec)
- **Step 22 — README:** setup steps, screenshots, architecture overview, state-management choice. Guide me to write **Key decisions** myself (ask me questions, review my draft — do not write it).
- **Step 23 — AI_USAGE.md:** build it from `docs/ai-log.md`, including at least one case where I corrected the AI's output.
- **Step 24 — Release APK:** EAS Build (`preview` profile, APK), attach to a GitHub release.
- **Step 25 — Demo video prep:** help me write a ≤ 3 min script — 1 min app flow (login → list → details → log → restart → logbook still there → airplane mode → hazard banner + onboard data → reconnect → restored) and 2 min code walkthrough (navigation types, store + RTK Query, SecureStore, persistence, tests, offline flow).

---

## 9. Definition of done (check before submission)
- [ ] Login/Register validation with clear error messages
- [ ] Token only in SecureStore; logout clears it
- [ ] User's name shown in header/Station
- [ ] Auth flow separate; tabs + Home → Details stack; params typed
- [ ] Details receives only `id`
- [ ] Loading, error (retry) and empty states on Home (and Logbook empty state)
- [ ] Favourites persist after app restart
- [ ] Offline: last list + all favourites visible, banner shows, auto-refresh on reconnect
- [ ] Theme tokens in one place; Feather icons only; touch targets ≥ 48
- [ ] Night/Day Ops toggle remembered after restart
- [ ] `npm run lint` → 0 errors; `npm test` → ≥ 3 passing meaningful tests
- [ ] Many feature-based commits across the week
- [ ] README (with my own Key decisions), AI_USAGE.md, screenshots
- [ ] Demo video ≤ 3 min with narrated code walkthrough

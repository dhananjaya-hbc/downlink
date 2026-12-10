# Demo video script (max 3:00)

Record the phone screen (iOS: Control Centre screen recording; Android: built-in recorder). Read the narration in your own words. These lines are only prompts.

## Part 1: App flow (0:00 to 1:00)

| Time | Show                                                | Say (prompt)                                                          |
| ---- | --------------------------------------------------- | --------------------------------------------------------------------- |
| 0:00 | Login screen                                        | "Downlink: space news, received. This is the Crew Access Form."       |
| 0:08 | Type a wrong password, then `emilys` / `emilyspass` | "Validation with react-hook-form and Zod. Token goes to SecureStore." |
| 0:18 | Transmissions list, scroll to load more             | "Articles from Spaceflight News API. Infinite scroll."                |
| 0:28 | Open an article, tap the star                       | "Details gets only an id and loads its own data. I log it."           |
| 0:38 | Logbook tab, then kill and reopen the app           | "Favourites persist with redux-persist."                              |
| 0:48 | Airplane mode on: hazard banner, ONBOARD COPY stamp | "Downlink lost. The last list and the logbook still work."            |
| 0:55 | Airplane mode off: green RESTORED banner            | "It refreshes by itself when the signal returns."                     |

(Optional 3 seconds: Station tab, switch to Night Ops.)

## Part 2: Code walkthrough (1:00 to 3:00)

Keep VS Code at a large font size. About 20 seconds each.

1. **Navigation types** (`src/navigation/types.ts`): typed param lists; `Details: { id: number }`.
2. **Store** (`src/app/store.ts`): Redux Toolkit, RTK Query APIs, persist whitelist `favourites`, `cache`, `theme`. Auth is not persisted, except the user's name.
3. **RTK Query** (`src/features/articles/articlesApi.ts`): infinite query, `refetchOnReconnect`.
4. **SecureStore** (`src/features/auth/tokenStorage.ts`): why the token is not in AsyncStorage.
5. **Offline flow** (`cacheSlice.ts`, `setupNetworkListeners.ts`, `selectors.ts`): `matchFulfilled` saves the last list; NetInfo drives `setupListeners`; favourites first, then cache.
6. **Tests** (`__tests__/`): run `npm test` in the terminal (41 tests passing); mention lint is at 0 errors.

## Tips

- Rehearse once with a timer. Cut anything that runs over 3:00.
- Do the airplane-mode part on the phone control centre, not by unplugging Wi-Fi on the laptop.
- Trim the video, don't speed it up.
- Upload it as unlisted or put the file in the repo release; put the link in the README.

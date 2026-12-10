# AI usage

## Tools

- **Claude Code** (Anthropic's Claude), inside VS Code, used from the first step to the README.
- It worked in a "tutor" mode set by the project's `CLAUDE.md`: one roadmap step at a time, an explanation before code, a short quiz after each step, and a commit message suggestion. Step-by-step notes are in [docs/ai-log.md](docs/ai-log.md).

## What I used AI for

- **Explaining** Expo, React Navigation, Redux Toolkit, RTK Query, redux-persist, NetInfo and Jest, before each piece of code was written.
- **Writing most of the source code**, step by step: theme tokens and base components, navigation and typed params, the Redux store, login, Enlist and session restore, the articles API and list, Details, favourites and the Logbook, the offline layer (network slice, cache slice, banner, fallbacks, auto-refresh), the Station screen, Night Ops, infinite scroll, and the accessibility and layout polish.
- **Writing tests**: validation, reducers, utilities and one React Native Testing Library component test.
- **Writing the README** (setup, architecture and the offline design).
- **Small tasks left for me.** Several "your turn" tasks were completed by AI at my request: the digit rule for passwords, the offline login message, the Enlist success message, the `formatEntry` padding, the Station "Last sync" row, and four small tests. I am listing them here so it is clear which lines I did not write myself.

## What AI did not write

- **The Key decisions section of the README.** The assistant declined to write it. It asked me questions instead, and I answered them in my own words. It then checked my answers against the code for accuracy.

## How I checked AI output

Before every commit, `tsc --noEmit`, `npm run lint`, `npm test` and Prettier were run. Several AI mistakes were caught only because of that (see below). I also checked real API responses (for example the Spaceflight News response shape) before writing the types.

## Cases where AI output was wrong and was corrected

| Where                        | What was wrong                                                                                               | How it was found and fixed                                                                            |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------- |
| Setup (Step 0)               | AI gave a `shopt` command that does not work in zsh, my shell.                                               | I reported the error. The hidden files were moved with an explicit `mv` instead.                      |
| Jest and TypeScript 6        | The first Jest setup left `describe`, `it` and `expect` unknown to `tsc`.                                    | `tsc` failed; `"types": ["jest"]` was added to `tsconfig.json`.                                       |
| Jest and Redux Toolkit       | Tests for slices failed because Immer and `react-redux` ship ES modules that Jest does not transform.        | Read the error, then added both packages to `transformIgnorePatterns`.                                |
| List screen (Step 11)        | `onRefresh={refetch}` did not compile: `refetch` returns an object, not nothing.                             | `tsc` error; wrapped it in a function.                                                                |
| React Native Testing Library | The first component test used the old synchronous API and failed with "render has not been called".          | The installed version 14 is async, so `render` and `fireEvent` were awaited.                          |
| Prettier in a bulk command   | One command reformatted six unrelated template files.                                                        | Seen in `git status`; reverted before committing.                                                     |
| `expo lint`                  | Two errors appeared that `eslint` did not show. AI first dismissed them as a cache problem without checking. | Verified with `expo lint --no-cache` (exit code 0) before trusting that explanation.                  |
| Offline start (Step 8 to 17) | Opening the app with no internet landed on the login screen, which broke the offline twist.                  | AI flagged the gap; the fix persists the user's name (not the token) and keeps it on a network error. |

## Cases where I changed the direction

- **Infinite scroll.** I asked whether the list could load more on scroll. It was not in the roadmap, so it was added as an extra step with a tested de-duplication helper.
- **Quiz answers.** I asked for the answers to be included with each quick-check quiz, and that preference was saved.
- **Key decisions.** I asked the assistant to write them, it declined, and I wrote them from my own explanations.

## My own corrections and changes

These are the times I changed or corrected what the AI produced, or told it to work differently. I list only what I did.

1. **A command that failed in my shell (Step 0).** The AI gave me a `shopt -s dotglob` command. I ran it in zsh and it failed. I pasted the error back, so the AI replaced it with explicit `mv` commands. I caught this by running the command myself, not by trusting it.
2. **The list showed the same 20 articles.** I noticed that the app always loaded the same news, and I asked for posts to load while scrolling. The first version only fetched one page. I changed the requirement, and the AI rebuilt the list as an infinite query with de-duplication.
3. **Quiz answers.** After the first quick-check questions I told the AI to give the answers too. That is now a saved rule for the rest of the project.
4. **The scope of the UI redesign.** The AI offered three options. I chose to polish the Apollo Telex theme and not switch to a new look, and I asked for all four screen groups (login, list, details, logbook and station).
5. **Key decisions.** I asked the AI to write this section. It declined because the assignment needs my own words, so I answered its questions in chat and those answers are in the README.
6. **Depth of the buttons and cards.** I tried different offset values on my phone and changed the button depth (`SLAB`) from 3 to 5 and the card depth (`offset`) from 4 to 6. The AI had suggested 3 and 4. I picked the new values myself by looking at the result. (The AI helped word this entry, but the change and the choice were mine.)

Apart from that, the AI wrote the code. The small "your turn" tasks were finished by the AI at my request, as listed above.

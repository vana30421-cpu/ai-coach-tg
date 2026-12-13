## 2026-12-13 — Cognitive exercises discoverability fix
- Kept the existing 50 unique exercises across 10 categories; this change fixes discoverability rather than duplicating the catalogue.
- Added direct catalogue access from the dashboard, Learning screen, and Memory screen, plus a dedicated `cognitive` navigation route.
- Loaded the exercise catalogue before `app.js` so its renderer is registered before app navigation initializes.
- Bumped the front-end build marker and Service Worker cache to `LIFEOS-20261213-2` / `life-os-v218` to force clients to refresh the affected assets.
- Added regression assertions for all entry points, route registration, script order, and cache version. Pages deployment and physical Android/Telegram WebView verification remain pending until independently confirmed.

## 2026-12-13 — 50 cognitive exercises (implementation added; verification pending)
- Added a dedicated offline-first catalogue of 50 distinct practical exercises across 10 domains: attention, memory, mathematics, logic, verbal skills, flexibility, spatial reasoning, estimation, planning, and critical reasoning.
- Each item has a unique ID, objective/skill, task prompt, answer or open-response criterion, and feedback explanation. Memory tasks use a timed display before recall; completed items and attempt history are saved additively under `state.cognitiveExerciseProgress`.
- Integrated the catalogue into the existing Memory screen without replacing the existing working/short-term memory exercises or FSRS review flow.
- Added regression tests for catalog count/uniqueness, category diversity, answer checking, persistence, route integration, and offline precache.
- App build marker: `LIFEOS-20261213-1`; Service Worker cache: `life-os-v216`.
- GitHub Actions verification is running for the latest commit. Pages deployment and physical Android/Telegram WebView verification are not yet confirmed.


## 2026-12-12 — 90-day Learning OS (additive, in progress)
- Added an offline-first learning route extension: a 90-day default path covering personal effectiveness, communication/negotiation, and business execution.
- Each weekly stage includes measurable outcome, skills, knowledge map, preselected resources, practical assignment, and evidence criterion. Weekly completion requires a written practice result and reflection; resource status and progress are stored additively under `state.learningOS`.
- Existing learning renderer, curricula, local records, and lesson progress are preserved. Module is integrated after existing learning modules and added to Service Worker precache.
- Automated regression tests added for route wiring, 12-week roadmap, evidence-gated completion, additive persistence, and offline asset registration. CI and Pages deployment must pass before release is considered confirmed; physical Android/Telegram WebView testing remains outstanding.

## 2026-12-06 — Productivity and task-entry UX (additive)

- Added a lightweight offline-first UX layer for the existing task screen: quick task entry, voice dictation for text fields where browser speech recognition is available, one-tap duration presets (5–90 minutes), deadline shortcuts (today/tomorrow/next week/no date), and difficulty shortcuts.
- Added responsive overflow handling for long task text and narrow screens. Existing task schema, IDs, local state, and renderers remain unchanged; quick entry opens the existing task editor and uses its existing save path.
- Added the module to the app shell and Service Worker precache; build marker `LIFEOS-20261206-1`, cache `life-os-v213`.
- Regression coverage: LIFEOS checks passed on commit `c956edb16979869c6413d84752f3bfd1f0cc7cb9` (297/297 tests; browser and Worker syntax checks passed). GitHub Pages build/deploy workflow also succeeded for that commit. Direct live-page inspection and physical Android/Telegram WebView verification remain outstanding. Browser speech recognition availability and permission depend on the browser/device; text entry remains available without it.

## 2026-11-25 — Home screen clarity pass (additive)

- Fixed the recovery bedtime input validator to accept valid `HH:MM` values; regression coverage now exercises saving `22:45`.\n- Added a lightweight dashboard organizer that preserves the original renderer and moves existing dashboard cards into a clear hierarchy: next action, tasks, habits and focus first; planning, progress and extra tools collapsed below.
- Added direct shortcuts to Tasks, Learning, Calendar and All sections. Existing cards, routes, state keys, user records and feature renderers are retained; this change only reorganizes dashboard presentation.
- Added the organizer as a deferred script after the existing application modules and included it in the offline Service Worker precache. Cache namespace advanced to `life-os-v212`; script query version is `20261125-1`.
- Automated regression coverage checks script order, offline precache, preserved renderer delegation and route shortcuts. CI, Pages deployment and physical Android / Telegram WebView verification remain pending.

## 2026-11-24 — Daily momentum experience (additive)\n\n- Added a date-keyed five-minute daily practice card to the existing dashboard, with rotating offline prompts for recall, focus, goal decomposition, reflection, spaced review, prioritization and recovery.\n- Completion is optional, stored additively under `state.dailyMomentum.completed`, capped to 90 records, and never resets or penalizes missed days. Existing tasks, goals, schedules, learning progress, gamification and user records are untouched.\n- Dashboard build marker and Service Worker cache were advanced together. Automated regression coverage added; CI, Pages deployment, live URL and physical Android / Telegram WebView verification must be checked before calling this release confirmed.\n\n## 2026-11-17 — Recovery coach integration

- Added an offline-first recovery screen that is wired to the existing Recovery navigation route and reuses the existing sleep diary records without rewriting them.
- Displays the adolescent sleep-duration target (8–10 hours), a user-editable bedtime defaulting to 23:00, recent recorded sleep-duration/quality averages, and a daily checklist for morning daylight, movement, adequate food/water, restorative breaks, screen wind-down and schedule consistency.
- Checklist and bedtime settings are stored additively in LIFEOS state; no existing sleep records, IDs or schedule entries are modified. Missed checklist items are not penalized.
- Added the module to the Service Worker precache; build marker updated to LIFEOS-20261117-1 and cache namespace to life-os-v210.
- Automated recovery coach tests added. CI, deployment and physical Android / Telegram WebView verification are pending; do not mark as released/device-verified until those checks complete.

## 2026-11-14 — Android reduced-motion effects fix

- Root cause: Android/WebView can report `prefers-reduced-motion: reduce`. Existing CSS disabled particle animation but left each particle at `top:-8vh`, so the particles remained above the viewport and appeared absent.
- Added a stable per-particle vertical position. Under reduced-motion, ambient particles and aura remain visible but stationary; the explicit in-app motion override animates them only when the user opts in. The app-wide disable-motion preference still wins.
- Updated app build to `LIFEOS-20261114-9`, CSS query to `20261114-9`, effects bridge query to `20261114-4`, and Service Worker cache to `life-os-v204`.
- Added regression coverage for static visibility, explicit animation override, global disable-motion precedence, and cache/version wiring.
- PR #53 merged to `main`: `af18db6a053c763933635cdd7e98308d51ffaf00`.
- GitHub Actions: LIFEOS checks passed (276/276), Jarvis tests passed, Detox verification passed; browser and Worker syntax checks passed.
- GitHub Pages build and deploy jobs succeeded for the merged release; direct live-page inspection was unavailable in this run.
- Android Chrome and Telegram WebView physical-device verification remains outstanding; do not mark the fix as device-confirmed until tested.

# LIFEOS — PROJECT_STATE

Last updated: 2026-11-14
Default branch: `main`
Latest verified application/test commit: `af18db6a053c763933635cdd7e98308d51ffaf00` (PR #53 Android reduced-motion effects fix); Pages deployment job succeeded for `98cbd5afa78220974ecfb5c2b98494e5cf9ada5a`; live URL content could not be fetched for independent confirmation.
Merged PR: [#41 — Add LIFEOS applied mastery and five-minute learning](https://github.com/vana30421-cpu/ai-coach-tg/pull/41)

## 2026-11-14 — Dashboard tomorrow plan and motion restoration

- PR #52 merged to `main`: `a4a51153f583ff7947b8ba07c2ecc48eb7c44087`.
- Dashboard now has a date-keyed editable plan for tomorrow: three priorities, schedule/time blocks, and preparation notes. Plans are saved locally in `state.tomorrowPlans`, retained separately by date, and capped to the latest 90 dates.
- Restored the ambient aurora animation on desktop. The OS `prefers-reduced-motion` preference and the app's explicit `life-disable-motion` class remain respected.
- Front-end build advanced to `LIFEOS-20261114-8`; Service Worker cache advanced to `life-os-v203`.
- Regression suite: 274 passed, 0 failed; browser/Worker syntax checks passed; Jarvis and Detox workflow checks passed.
- Manual physical-device verification and confirmation of the new GitHub Pages deployment remain outstanding.

## Implemented in the merged change

- Five new applied academies, 43 lessons total: finance, psychology, martial arts foundations, communication, and business/marketing/sales.
- Existing advanced-thinking and RAD learning modules are reused and exposed through learning navigation.
- RAD public-source catalogue is visible in the learning screen, with official links, public topic index, named challenge inventory, and explicit labels for closed materials that are not copied.
- Five-minute coach on dashboard and learning screen, with explainable next-step recommendations, due-review priority, error recovery, and expanding review intervals.
- Dedicated routes for finance, psychology, critical/analytical/strategic thinking, and biohacking.
- Topic-specific animated SVG concept maps and expandable step explanations.
- Communication vocabulary starter bank: 25 curated terms, daily word, sentence practice, and spaced repetition.
- Memory training adds exact-recall quality alongside existing volume, accuracy, speed, and retention measurements.
- Offline cache and navigation integration updated.
- Full target specification: `LIFEOS_COMPLETE_LEARNING_SPEC.md`.

## Verification

- GitHub Actions `LIFEOS checks`: success on the RAD catalogue update test commit `6b583fd870548e77faa14f20d41a19aa5aadcd10`.
- Applied mastery regression suite: 224 passed, 0 failed on `dca13058`; subsequent RAD catalogue tests also passed.
- GitHub Actions `LIFE OS Jarvis tests`: success on the same commit.
- Detox course verification: success on the same commit.
- GitHub Pages deployment for application commit `e9e27600ae66018ebff0f3494caee4c74d8b5ff4`: success. Deployment for the later RAD catalogue update: pending.
- Physical Android and Telegram Android WebView manual verification: not yet performed.

## Incomplete requirements — do not mark as done

1. 5,000 unique psychology learning units.
2. 5,000 unique communication/vocabulary learning units.
3. Exhaustive RAD public-material source catalogue and lesson coverage; current app now exposes the public inventory and marks gated content explicitly.
4. Full original/licensed photo, animation, and interactive video library. Current SVG diagrams are not video lessons.
5. Full implementation and verification of all useful features from the 50-app benchmark. The new `LIFEOS_50_APP_IMPLEMENTATION_MATRIX.md` maps all 50 products to candidate LIFEOS screens, statuses, gaps and acceptance criteria; it is a planning/QA matrix, not evidence that all features have shipped.
6. Full combat-sport curriculum beyond foundational lessons.
7. Manual device testing and confirmation that the deployed app works in Android Chrome and Telegram WebView.

## Next priorities

1. Verify Pages deployment and load the live app after the deployment completes.
2. Test dashboard, learning, category routes, vocabulary practice, local save, offline reload, and Telegram WebView.
3. Build the psychology and communication content banks in curated, deduplicated batches with sources and practical exercises.
4. Turn the 50-app audit into a per-feature implementation matrix with screen, data model, status, and test.
5. Continue public RAD source indexing without copying closed or paid materials.


## 2026-11-11 — Sleep, calendar and check-in automation
- Hardened sleep saving: validate date/time/duration, ensure list exists, preserve record IDs on edit, confirm storage write before success, award XP only for new entries.
- Calendar adds persisted 75–150% zoom, expanded event types, 12-color picker, and event reminders connected to the notification center with configurable lead time.
- Added once-per-period morning review (default 08:00–11:00) of yesterday, evening plan (default 18:00–21:00) for tomorrow, plus configurable weekly/monthly reviews.
- Check-in history and settings stay in offline-first local state; no user records are reset.
- Client timers cannot guarantee delivery after Android suspends/terminates the app; guaranteed background delivery requires push infrastructure.
- Target cache life-os-v175. Source regression tests added; CI and Android/Telegram WebView verification pending.

- Final cache namespace advanced to life-os-v172 after the last asset updates; regression expectations refreshed accordingly.

- Added an eight-lesson, source-linked wellbeing academy covering mood tracking, behavioral activation, emotional regulation, self-compassion, energy, movement, recovery and social connection. It is exposed through the learning academy catalogue.

- Morning and periodic review dialogs now include actual local summaries for mood, sleep, calendar events and journal coverage; weekly/monthly prompts summarize the previous completed period. Foreground re-entry rechecks once-per-period eligibility.
- Final offline cache and Service Worker registration version: life-os-v174 / 20261111-174.

- When weekly and monthly review windows coincide, eligible reviews are queued sequentially after each save instead of silently deferring the second.


## 2026-11-11 — LIFEOS Intelligence Core, first integrated slice
- Added a deterministic, offline-capable analysis core that reads existing saved LIFEOS state without creating or mutating user records.
- Jarvis now consumes explainable recommendations with evidence, estimated time, success criteria, destination and confidence.
- Initial signals: overdue tasks, unusually large active task queues, sleep review from at least three actual records, seven-day paired sleep/mood correlation with explicit non-causality warning, and active goals without next actions.
- Data coverage distinguishes missing sections from zero-valued measurements; recommendations are based only on available local records.
- Added unit tests for empty profiles, overdue work, load heuristics, correlation minimum sample size and missing-data handling.
- New core is loaded before app.js and included in offline cache. Cache namespace advanced to life-os-v176; app script query advanced to 20261111-6.
- This is the first Intelligence Core slice, not completion of the full 19-section catalogue or all predictive/adaptive requirements.


## 2026-11-11 — Expanded in-app diagnostics
- Replaced the basic checklist with live checks for local storage read/write, app state, backup, export, Service Worker, offline cache, key screen renderers, Jarvis and Intelligence Core.
- Added a bounded in-session JavaScript error and unhandled-rejection log; entries are not persisted and do not contain full user records.
- Shows browser notification permission separately from background push capability; it does not claim guaranteed delivery without a confirmed push subscription and server.
- Shows counts of actual local tasks, sleep, mood and calendar records; empty data is not interpreted as a zero health score.
- Updated app asset version and offline cache namespace. CI regression and device verification pending.


## 2026-11-11 — Verification after PR #42 and PR #43
- PR #42 (Intelligence Core) merged to `main`: `780069d9aaf6ae9faebaa168067cb0aec4ecf21f`.
- PR #42 GitHub Actions: LIFEOS checks passed; 237 tests passed, 0 failed. Jarvis tests and Detox verification also passed.
- PR #43 (expanded diagnostics) merged to `main`: `50eee766a3b3609b7c71f4cdbb07a74792e7c26d`.
- PR #43 GitHub Actions: LIFEOS checks passed; 239 tests passed, 0 failed. Jarvis tests and Detox verification also passed.
- Android Chrome / Telegram WebView physical-device verification remains outstanding. Do not claim that real push delivery or device invocation is verified.
- Production Pages deployment status after these merges has not been independently confirmed.


## 2026-11-11 — Notification renderer precedence fix
- Found that `lifeos-systems.js` loaded after `lifeos-notifications.js` and replaced its richer notification center renderer with a legacy preference-only screen.
- Reordered deferred scripts so the full notification module loads after the legacy systems module and owns the final `renderNotifications` route.
- Existing calendar reminder integration remains available because the notification module still loads before the calendar-v2 module.
- Offline cache namespace advanced to life-os-v178. CI and device verification pending.


## 2026-11-11 — Notification renderer fix verification
- PR #44 merged to `main`: `17abcdd80857d121ab19f44ba6ced8f41620dc56`.
- Fixed deferred-script precedence so the full reminder center is not overwritten by the legacy notification preferences renderer.
- GitHub Actions LIFEOS checks passed: 241 tests passed, 0 failed. Jarvis tests also passed.
- Local scheduled reminders still depend on the app being active or resumed; guaranteed background delivery remains unimplemented pending push infrastructure and device subscription.


## 2026-11-12 — Additive learning expansion
- Added three integrated applied academies: psychology (6 lessons), communication (6 lessons), and martial-arts foundations/safety (6 lessons).
- Every lesson includes objective, explanation, practice, mastery criterion, retrieval quiz, answer key, duration, steps, and a source link.
- Martial-arts material explicitly restricts contact techniques and sparring to qualified supervision and prioritizes de-escalation outside sport.
- Loaded the additive module before the learning renderer and included it in the offline core cache; cache namespace advanced to life-os-v179.
- Added regression tests for unique lesson IDs/titles, schema completeness, quiz bounds, integration order, offline caching, and martial-arts safety.
- This is a verified-scope expansion, not completion of the 5,000-unit targets, full media library, full benchmark, or physical-device QA.


## 2026-11-12 — Adaptive spaced repetition
- Replaced the fixed four-day review interval for rich academy lessons with successful-retrieval intervals of 1, 3, 7, 14, and 30 days (then capped at 30 days).
- Review count and actual interval are stored additively in the existing per-course progress record; previous completion, recall, example, and checklist fields are preserved.
- Incorrect quiz answers still do not advance the schedule; a lesson is only recorded after the existing practice, recall, example, and quiz gates pass.
- Updated the learning renderer asset version and offline cache namespace to life-os-v180.
- Added regression coverage for interval progression, cap behavior, and preservation of existing progress fields.


## 2026-11-12 — Adaptive learning release verification
- PR #48 merged to `main`: `ba0a814e154b185c74c5e6cef98ce8715e21a1ae`.
- Adaptive spaced repetition now schedules successful retrieval at 1, 3, 7, 14, and 30 days (capped); progress writes are additive and preserve existing record fields.
- LIFEOS checks: 246 passed, 0 failed on the release commit.
- LIFE OS Jarvis tests: success.
- GitHub Pages build and deployment: success; deployment environment URL reported as https://vana30421-cpu.github.io/ai-coach-tg/.
- Live browser interaction and physical Android / Telegram WebView testing have not been independently completed in this run.
- Remaining targets are unchanged: 5,000 unique psychology units, 5,000 communication units, exhaustive RAD lesson coverage, licensed/original media library, full 50-app feature implementation matrix, complete combat-sport curriculum, and physical-device QA.


## 2026-11-13 — Sleep editor handler exposure fix
- Root cause identified: sleep editor buttons and calendar cells use inline HTML handlers, but `saveSleepEntry`, `deleteSleepEntry`, and `openSleepForDate` were private functions inside the app IIFE and were not attached to `window`. Browser inline handlers therefore could not resolve them.
- Exposed these three existing handlers on `window`; no sleep schema, IDs, records, or existing user data were changed.
- Replaced the new-entry inline assignment to the IIFE-private `currentSleepDate` with the exported date-opening handler, preventing stale selected dates from leaking into a new entry.
- Bumped the app asset query to `20261113-1`, build marker to `LIFEOS-20261113-1`, and Service Worker cache to `life-os-v182`.
- Added regression tests for global handler exposure and corresponding inline UI wiring.
- Verification status at commit time: pending GitHub Actions; Android Chrome / Telegram WebView manual verification remains outstanding.


## 2026-11-13 — Sleep overview usability
- Sleep overview now sorts records by date, shows a seven-day average for duration and subjective quality, and provides direct editing access to the seven latest records.
- Calculations read existing `sleepEntries` only; no record fields, IDs, or persistence format changed. Empty data remains an explicit empty state.
- App asset query advanced to `20261113-2`; Service Worker cache advanced to `life-os-v183`.
- Regression coverage extended for the history and trend UI. Automated CI and manual device verification remain pending.

- Trend calculations explicitly exclude missing duration/quality values instead of interpreting missing measurements as zero.


## 2026-11-13 — Focus training academy
- Added `lifeos-focus-academy.js`, an offline-first course with 12 practical lessons in three modules: attention foundations, focus-session execution, and resilience/progress measurement.
- Topics include task switching, concrete session goals, distraction-resistant environment, if-then plans, short start ritual, adaptive session length, active recall, restorative breaks, returning after distraction, task initiation, measurement, and a personal deep-focus protocol.
- Added a featured training card to the Learning page with a 14-day learning path and progress count. The existing generic course engine stores progress under the separate `focus_mastery_courseProgress` key; existing learning records and course IDs are untouched.
- Added the academy script before `app.js`; bumped the app asset query to `20261113-4` and Service Worker cache to `life-os-v185`.
- Added the new academy file to the Service Worker precache so the course is available after offline installation/update.
- Added static regression tests for course lesson count, module structure, progress integration, and script load order. Runtime/browser and device verification remain pending.

## 2026-11-14 — CI recovery and release verification

- Root cause of the red CI was stale version-pinned regression assertions: tests expected old app.js query strings and Service Worker cache generations even though the assets had been deliberately bumped.
- Updated affected regression tests to validate versioned app assets and the presence of a valid Service Worker cache namespace without pinning obsolete build identifiers.
- CI now runs `node --check` for every root-level JavaScript module, in addition to Worker syntax checks and the full test suite.
- GitHub Actions LIFEOS checks: **254 passed, 0 failed** on `db6251bb501205acbcca2727ed65e788420320b5`.
- LIFE OS Jarvis tests: **success** on the same commit.
- GitHub Pages deployment: **success** for the same application commit. Documentation-only follow-up commit `3d28747613b9221c15236602f79ef277199b359a` is awaiting its own workflow completion.
- Updated the implementation roadmap: the vision-comfort catalogue currently has 200 unique routines, so 100 remain to reach the 300-card target. The older count of 7 is obsolete.
- Physical Android Chrome / Telegram WebView testing, real-device performance profiling, and verification of actual sleep entry interaction remain outstanding. Automated tests do not replace device QA.

## 2026-11-14 — Evidence-based eye-comfort content

- Removed palming from the challenge catalogue and eye-comfort instructions; existing stored records are not deleted or rewritten.
- Replaced unsupported claims that screen use causes myopia or that eye exercises prevent/correct myopia with accurate guidance about temporary digital eye discomfort, blinking, breaks, screen distance, brightness and symptom escalation.
- Updated the legacy eye-care persona and daily tips to avoid Bates-method treatment claims, sun-gazing / removing glasses advice, and claims that individual foods improve visual acuity.
- Added official AAO reference links to the relevant eye-comfort routines.
- Updated `content.js` and `content3.js` asset versions; Service Worker cache advanced to `life-os-v186`.
- Added regression coverage for misleading claims, palming removal, asset versioning and offline precache.
- GitHub Actions LIFEOS checks: **256 passed, 0 failed** on `28ff4e4be8a6ca632b5b90f12b792fd7c6b61253`.
- LIFE OS Jarvis tests: **success** on the same commit.
- GitHub Pages deployment: **success** on the same commit.
- Manual Android Chrome / Telegram WebView verification remains outstanding.

## 2026-11-14 — Focus timer integration and persistence

- Fixed the dashboard focus presets: they referenced an undefined `startFocusSession`; all presets now call the existing shared `startJarvisFocus` timer.
- Unified the timer's active state with the existing `state.focus.active` record so the dashboard, focus screen and Jarvis use the same session.
- Completed and manually stopped sessions are stored in the existing `state.focus.history`; duration is measured from actual elapsed time, planned duration is kept separately, and partial sessions are not marked complete or awarded XP.
- History is bounded to the latest 500 sessions; existing focus history and unrelated user data are preserved.
- Added a runtime regression test that starts, partially stops, restarts and completes sessions, verifies measured duration, and ensures stopping twice does not duplicate a record.
- Updated app asset query to `20261114-2` and Service Worker cache to `life-os-v187`.
- GitHub Actions LIFEOS checks: **258 passed, 0 failed** on `0b96e03d1949e20695b9c2c1d83ed97187f914ea`.
- LIFE OS Jarvis tests: **success** on the same commit.
- GitHub Pages deployment: **success** on the same commit.
- Physical Android Chrome / Telegram WebView timer behavior remains unverified; automated runtime tests do not replace device testing.

## 2026-11-14 — Focus history and weekly analytics

- Expanded the focus screen with today's recorded minutes, seven-day session count, weekly total, average session length, completed count and the five most recent sessions.
- The renderer merges canonical `state.focus.history` with legacy `timerSessions` and `focusSessions`, deduplicating records by stable ID or session fields.
- Date-only legacy records are parsed in local time to avoid timezone shifts in weekly summaries.
- The renderer displays actual elapsed minutes, planned duration and whether the session was completed or stopped early; empty history is clearly distinguished from zero performance.
- Bumped `lifeos-systems.js` to query version `20261114-2`; Service Worker cache is `life-os-v189`.
- GitHub Actions LIFEOS checks: **259 passed, 0 failed** on `31d9ab74a15845ed1cd43bfc59b96f58aa5ebff4`.
- LIFE OS Jarvis tests: **success** on the same commit.
- GitHub Pages deployment: **success** on the same commit.


## 2026-11-14 — Sleep-entry runtime regression coverage

- Hardened sleep input validation: dates must be real calendar dates and clock values must be within 00:00–23:59 before duration calculation or persistence.
- Added runtime tests that execute the actual sleep functions from `app.js` in an isolated VM: overnight entry persistence, stable-ID editing, XP idempotency, invalid date/time rejection, and rollback when local persistence fails.
- Existing sleep records and IDs are preserved; invalid input is rejected before state mutation.
- App asset query advanced to `20261114-3`, build marker to `LIFEOS-20261114-5`, and Service Worker cache to `life-os-v190`.
- GitHub Actions and Pages deployment are pending for this change; physical Android Chrome / Telegram WebView input verification remains required.


## 2026-11-14 — Sleep runtime validation and 50-app execution matrix

- Sleep input now rejects impossible calendar dates and out-of-range clock values before changing state.
- Added runtime tests against the actual sleep functions: overnight create, edit with stable ID, no duplicate XP, invalid date/time rejection, and rollback on persistence failure.
- Fixed stale asset-version assertions in the regression suite. GitHub Actions LIFEOS checks: **263 passed, 0 failed** on `f6ef995449e36789bb72b1789c2006e351a192e9`.
- LIFE OS Jarvis tests: **success** on the same commit.
- GitHub Pages deployment: **success** on the same commit.
- Added `LIFEOS_50_APP_IMPLEMENTATION_MATRIX.md`: all 50 reference apps are mapped to LIFEOS destinations, conservative implementation statuses, gaps and acceptance criteria.
- Remaining manual requirement: verify sleep create/edit/delete, offline reload, focus timer and core navigation on physical Android Chrome and Telegram Android WebView.


## 2026-11-14 — Latest release and benchmark tracking

- Main branch documentation now includes `LIFEOS_50_APP_IMPLEMENTATION_MATRIX.md`, mapping all 50 benchmark products to LIFEOS destinations, conservative statuses, implementation gaps and acceptance tests.
- Roadmap and AI_CONTEXT link to this matrix. `PROJECT_STATE.md` remains the source of truth for unfinished requirements.
- Final GitHub Actions run on main commit `4ddffb0ff50fcbb397664babef19c2f0ba468721`: LIFEOS checks **263 passed, 0 failed**; Pages build/deployment **success**.
- The successful app code/test commit is `f6ef995449e36789bb72b1789c2006e351a192e9`; later commits are documentation/roadmap updates.
- The 50-app matrix does not mean all benchmark features are implemented. Remaining: psychology/communication banks (5,000 unique units each), exhaustive RAD public-source lesson coverage, original/licensed media, complete combat-sport curriculum, remaining benchmark features, and physical Android Chrome / Telegram Android WebView QA.
- No physical device was available to this run; do not claim device-level verification.


## 2026-11-14 — JavaScript, Python and English academy foundation

- Added lifeos-engineering-language-academies.js and registered three new offline-first academies in the existing ALL_NEW_COURSES learning engine.
- JavaScript path target: 1,000 lessons; Python path target: 1,000 lessons; English path target: 1,500 lessons across CEFR A1–C2.
- Career ladder metadata covers Intern, Junior, Middle, Senior, Staff, Principal and Distinguished Engineer.
- Added 18 authored starter lessons (6 JavaScript, 6 Python, 6 English), each with objective, substantive explanation, worked example, practical assignment, mastery criterion, quiz, answer key, steps and official/reference source.
- Integrated academy cards into the actual Learning renderer and added the module to Service Worker precache; cache advanced to life-os-v191.
- Added tests/lifeos-engineering-language-academies.test.js for target metadata, lesson completeness, unique IDs, source presence and idempotent registration.
- NOT COMPLETE: 18 lessons are the initial authored slice, not the 3,500-lesson target. Remaining: 994 JavaScript, 994 Python and 1,494 English lessons. Remaining lessons must be authored and reviewed in batches; no count inflation with placeholders.
- CI, Pages deployment and manual Android/Telegram WebView verification are pending for this change until workflows complete.


## 2026-11-14 — Engineering and English academy content batch 2

- Expanded the curated curriculum from 18 to **36 authored lessons**: JavaScript 9/1,000, Python 9/1,000, English 18/1,500.
- JavaScript additions cover numeric edge cases, API error contracts, and event-loop scheduling.
- Python additions cover LEGB scope, decorators/metadata, and concurrency model selection.
- English adds two distinct practice lessons at each CEFR level A1–C2, covering questions/frequency, quantifiers/polite requests, tense/conditionals, passive/collocations, inversion/discourse markers, and idiomatic editing.
- Each addition includes an objective, substantive explanation, worked example, independent practice, retrieval quiz, answer key, mastery criterion and reference link.
- English lessons are grouped correctly into six CEFR modules (three lessons per level); the earlier one-lesson-per-level layout is retained and expanded.
- Updated academy asset query and Service Worker cache to `life-os-v192`.
- Regression tests now assert 36 unique lessons, per-academy counts, CEFR module distribution, schema completeness and idempotent registration.
- Remaining to target: JavaScript 991, Python 991, English 1,482. These targets are not represented as completed content.
- CI, Pages deployment and manual Android Chrome / Telegram WebView verification are pending until the updated workflows finish.


## 2026-11-14 — Engineering and English academy content batch 3

- Expanded the authored curriculum from 36 to **60 unique lessons**: JavaScript 15/1,000, Python 15/1,000, English 30/1,500.
- JavaScript: prototypes/classes, iterators/generators, DOM event delegation and XSS, browser storage/schema migration, profiling, and performance-first optimization.
- Python: resource management, iterators/generators, package boundaries, pytest fixtures/parameterization, Protocol/generics, profiling and algorithmic optimization.
- English: additional distinct A1, A2, B1, B2, C1 and C2 grammar, pragmatic and academic-register lessons.
- Each lesson uses the existing academy schema with objective, explanatory theory, example, practical task, quiz and mastery criterion.
- Updated regression assertions, asset query version and offline cache to `life-os-v193`.
- Remaining to target: JavaScript 985, Python 985, English 1,470. No placeholders or target-count inflation.
- CI, Pages deployment and real Android/Telegram WebView checks remain pending; no successful run is claimed.


## 2026-11-14 — Lesson schema and career-stage structure

- Added deterministic stable IDs to all authored lessons and answer explanations to quiz records.
- Split JavaScript curriculum into Intern, Junior, Middle and Senior modules; Python into Intern, Junior and Middle modules. Advanced Staff/Principal/Distinguished levels remain explicit targets and are not misrepresented as completed curriculum.
- Expanded regression tests to require unique lesson IDs and non-empty answer explanations.
- Bumped the academy script query and offline cache to `life-os-v194`.
- Current authored count remains 60/3,500 (15 JavaScript, 15 Python, 30 English); remaining targets 985, 985 and 1,470 respectively.
- Automated CI and Pages deployment are not confirmed in this environment.


## 2026-11-14 — Engineering and English academy content batch 4

- Expanded the authored curriculum to **81 lessons**: JavaScript 20/1,000, Python 20/1,000, English 41/1,500.
- JavaScript adds TypeScript boundary validation, HTTP/retry safety, concurrency limits, frontend observability and release strategy.
- Python adds dataclasses, descriptors, context managers, async generators and dependency-injected service architecture.
- English adds twelve distinct lessons across A1–C2.
- Fixed CEFR module assembly to group lessons by their explicit A1–C2 title prefix. This prevents later authored lessons from being silently omitted because they were appended in batches.
- Regression tests now assert actual counts per course, expected distribution per CEFR level, unique IDs, answer explanations and schema completeness.
- Updated academy asset version and offline cache to `life-os-v195`.
- Remaining: JavaScript 980, Python 980, English 1,459. Full curriculum and deployment verification remain incomplete.


## 2026-11-14 — Senior engineering and English curriculum batch 5

- Expanded authored curriculum to **104 unique lessons**: JavaScript 26/1,000, Python 25/1,000, English 53/1,500.
- JavaScript topics: frontend state ownership, Web Workers, memory leaks, Service Worker lifecycle/cache strategies, ADRs and Staff-level RFCs.
- Python topics: GIL/free-threaded runtime considerations, asyncio cancellation/TaskGroup, transaction isolation, message delivery guarantees, SLO/error budgets.
- English: 12 further distinct lessons across A1–C2, including advanced argumentation, corpus use, register and negotiation.
- Updated regression targets and per-level CEFR distribution; bumped script version and offline cache to `life-os-v196`.
- Remaining to target: JavaScript 974, Python 975, English 1,447. Staff/Principal/Distinguished pathways still require substantial authored depth; current career labels are not a claim of completed mastery.
- CI, Pages deployment and physical-device verification remain unconfirmed.

- Count reconciliation: batch 5 contains 6 JavaScript, 5 Python and 12 English lessons (23 additions); the verified authored total is 104, not 105.


## 2026-11-14 — Platform strategy, reliability and advanced English batch 6

- Expanded the authored curriculum to **128 unique lessons**: JavaScript 32/1,000, Python 31/1,000, English 65/1,500.
- JavaScript: Principal/Distinguished platform strategy, distributed consistency/idempotency, chaos engineering, circuit breakers/bulkheads, technical due diligence and long-term technical vision.
- Python: packaging/reproducible builds, supply-chain security, safe serialization, load/capacity testing, disaster recovery and platform strategy.
- English: 12 lessons across A1–C2, including spoken interaction, complex grammar, data presentation and expert discussion.
- Updated tests for exact lesson totals and per-level CEFR grouping. Updated app asset version and offline cache to `life-os-v197`.
- Remaining: JavaScript 968, Python 969, English 1,435. Full 3,500-lesson target is not complete.


## 2026-11-14 — Security, governance and proficiency batch 7

- Expanded the authored curriculum to **152 unique lessons**: JavaScript 38/1,000, Python 37/1,000, English 77/1,500.
- JavaScript: STRIDE threat modeling, OAuth/OIDC token handling, frontend supply-chain security, offline-first conflict resolution, architecture fitness functions and technical portfolio governance.
- Python: subprocess security, observability/tracing, zero-downtime schema migrations, feature-flag rollout, performance trade-offs and Distinguished-level ecosystem governance.
- English: 12 further A1–C2 lessons covering core communication, complex grammar, argumentation, quantitative accuracy and executive summaries.
- Updated regression counts and CEFR distribution, script asset version and offline cache to `life-os-v198`.
- Remaining to target: JavaScript 962, Python 963, English 1,423. CI, Pages deployment and device verification are still not confirmed.

- CEFR count reconciliation from source inspection: A1 13, A2 13, B1 13, B2 13, C1 13, C2 12 (77 English lessons total). Regression expectation aligned to the source records.


## 2026-11-14 — Engineering & English academies, batch 8
- Added 12 authored lessons: 3 JavaScript (time semantics, versioned state serialization, async race protection), 3 Python (context managers, asyncio cancellation, profiling), and 6 English (one each at A1–C2).
- Current verified curriculum totals by module construction: JavaScript 41/1,000; Python 40/1,000; English 83/1,500. Total 164/3,500 (4.69%); remaining 3,336.
- English CEFR distribution: A1 14, A2 14, B1 14, B2 14, C1 14, C2 13.
- Regression expectations updated to 164 total and the per-course/CEFR counts above. Asset query bumped to v9 and Service Worker cache to life-os-v199.
- GitHub source commits are recorded in this batch; runtime tests, Actions, Pages deployment, and Android/Telegram WebView checks are not yet verified. Do not describe the full curriculum as complete.


## 2026-11-14 — 100-lesson academy milestone and guided practice
- Published exactly 100 lessons in each requested academy: JavaScript 100/1,000 long-term target; Python 100/1,000; English 100/1,500. First milestone is 100 per track; the original larger curriculum targets remain unchanged.
- JavaScript and Python now expose 14 career stages, from Intern through Junior/Middle/Senior subdivisions, Lead, Staff, Principal, Distinguished and Fellow/architecture tracks.
- English is split into 12 visible sublevels: A1.1/A1.2, A2.1/A2.2, B1.1/B1.2, B2.1/B2.2, C1.1/C1.2 and C2.1/C2.2.
- Every lesson now includes four actionable task instructions, a concrete deliverable and acceptance criteria. The lesson screen shows these instructions and a dedicated field to save the actual task result; completion requires a written result, recall, example, checklist and correct quiz answer.
- Added a total of 136 authored records in this milestone (59 JavaScript, 60 Python, 17 English) to the previous 164 records. Removed unused overage records; published totals are exactly 300 lessons.
- Regression tests now assert 100 lessons per track, 14 engineering stages, 12 English sublevels, exact CEFR distribution, and actionable task fields. Asset query bumped to v10; Service Worker cache to life-os-v200.
- Runtime test execution, GitHub Actions result, Pages deployment, and manual Android/Telegram WebView verification must be confirmed separately. Do not claim success until verified.


## 2026-11-14 — Verification update: 100-lesson academies
- Current curriculum source commit: `afefeb1d921104a85b6afd7a9600b741e1429ee8`.
- GitHub Actions `LIFEOS checks`: success, 267 passed / 0 failed. Browser JavaScript syntax and Worker module syntax checks also passed.
- GitHub Pages deployment workflow for the curriculum commit: success. Direct live-page verification through the available browser fetch was unavailable; physical Android and Telegram WebView checks remain outstanding.
- The first CI attempt exposed a duplicate Python lesson title/ID; renamed the duplicate and reran checks successfully. A cross-realm array assertion was also normalized in the test.
- Published content remains exactly 100 JavaScript, 100 Python and 100 English lessons, 14 career-stage modules in each engineering track and 12 English sublevels. Long-term targets remain 1,000 / 1,000 / 1,500.
- Task UI now displays step-by-step instructions, expected deliverable, acceptance criteria and a required saved task result. No user learning progress or existing records are reset.

## 2026-11-14 — Accessibility and reduced-motion pass (PR #51)
- Added a shared keyboard-focus treatment for links, buttons, form controls, tabs, summaries and explicitly focusable elements.
- Added consistent disabled-state affordances, system text selection styling and focus scroll margin for form controls.
- Strengthened `prefers-reduced-motion`: short-circuits transitions/animations and hides decorative background particles.
- Added `prefers-reduced-transparency` fallbacks for glass navigation and modal surfaces, plus `forced-colors` focus/border support.
- Updated Service Worker cache namespace from `life-os-v200` to `life-os-v201`; the CSS asset is already part of the offline core asset list.
- Changes are isolated to presentation/accessibility and cache versioning; no application data or state schema is changed.
- PR #51 is open. CI has not yet reported a run for this branch; Android Chrome and Telegram WebView manual verification remain outstanding.

## 2026-11-14 — LIFEOS reliability and accessibility batch (PR #51)
- Extended the accessibility pass with keyboard-visible focus, reduced-motion, reduced-transparency and forced-colors fallbacks; retained the existing visual theme and responsive layout.
- Hardened the local intelligence engine: invalid calendar dates are rejected, blank numeric strings remain missing data, and cancelled/canceled/archived/deleted/done tasks are excluded from active workload and overdue counts.
- Added regression tests for inactive task states, impossible dates and blank observations.
- Bumped the Service Worker cache namespace to `life-os-v202` so the updated CSS and intelligence module are refreshed offline.
- No localStorage keys, user records, learning progress or stored schemas were migrated or reset.
- CI status must be read from the PR checks; no Android Chrome / Telegram WebView device session has been run in this work batch. Pages deployment is not claimed.

## 2026-11-14 — Merged LIFEOS reliability/accessibility release
- Merged PR #51 to `main`: `81947999bf986af41cf0037353e9d2f252132082`.
- GitHub Actions `LIFEOS checks`: success; browser and Worker syntax checks passed; regression suite: 270 passed, 0 failed.
- GitHub Actions `LIFE OS Jarvis tests`: success; regression suite: 270 passed, 0 failed.
- Shipped UI accessibility improvements (visible keyboard focus, reduced motion/transparency and forced-colors support) and intelligence input hardening (strict calendar-date validation, blank numeric values remain missing, inactive task states excluded from workload/overdue counts).
- Service Worker cache namespace is now `life-os-v202`. Existing user data and storage schema are unchanged.
- Merge is confirmed. Pages deployment and live-site reflection of this merge have not yet been verified; Android Chrome and Telegram WebView manual QA remain outstanding.


## 2026-11-14 — Programming from absolute zero + Android reduced-motion visibility

- Added a dedicated beginner-first module to both JavaScript and Python academies: 10 authored lessons per language, before the existing Intern modules.
- First lessons explain what code/programming is, how commands run, and how to read the first output command. The first exercises require no IDE, terminal, Node.js or local installation; they use prediction, line-by-line reading and small modifications.
- Added plain-language explanations, worked code snippets with expected output, step-by-step tasks, deliverables, mastery criteria, quizzes, answer explanations and official documentation links.
- Existing 100 lessons per academy and all lesson IDs/progress are preserved. Current JS/Python totals are 110 each; English remains 100. Long-term targets remain 1,000 / 1,000 / 1,500.
- Android effects diagnosis: CSS hid all .life-effect particles under prefers-reduced-motion: reduce; the opt-in override restored display and animation duration but did not restore the animation shorthand after a later animation:none!important rule. Particle CSS also did not consume the per-particle --life-static-y value already set by the renderer.
- Fixed the CSS to show particles at stable visible positions when reduced motion is active, animate them when the user explicitly opts in, and preserve the global life-disable-motion preference as the final override.
- Updated app build to LIFEOS-20261114-10, academy asset query to v11, effects bridge query to 20261114-5, and Service Worker cache to life-os-v205; added the new module to the offline precache.
- Added tests/lifeos-programming-zero-start.test.js for lesson order, beginner prerequisites, expected curriculum counts, idempotence and preservation of English course.
- Work is on branch fix/programming-zero-start-android-effects-2026-11-14. Automated CI, Pages deployment and physical Android APK / Telegram WebView verification are pending. Do not claim the APK issue is device-confirmed until tested.


- Follow-up CSS root-cause verification: the global reduced-motion media query hid the entire #themeEffect overlay (`display:none`), so child-level visibility rules could not render anything. The final fix keeps the overlay mounted, hides only unrelated decorative particles, uses the existing per-particle static Y position, and restores the full animation shorthand only for the explicit in-app override. The global disable-motion selector remains authoritative.
- Updated stylesheet query to `20261114-10` and refreshed the regression assertions for the current app/CSS/effects/Service Worker versions.


## 2026-11-14 — PR #54 merged: programming zero-start and Android effects

- PR #54 merged to main by squash commit `8f6ceeb1d6101affc5daa4683136344755eae9e3`.
- Added 10 absolute-beginner lessons each to JavaScript and Python before Intern; current totals are 110 lessons each, English remains 100. Existing lesson IDs and progress are preserved.
- Fixed the actual Android reduced-motion root cause: the CSS media query hid the entire `#themeEffect` layer, making child particle visibility rules ineffective. The layer now remains mounted; particles are visible and stationary under system reduced-motion, animate only after explicit in-app opt-in, and remain disabled by the global motion-off setting.
- Main-branch versions: app build `LIFEOS-20261114-10`, stylesheet query `20261114-10`, effects bridge query `20261114-5`, Service Worker cache `life-os-v205`.
- GitHub Actions on the PR head: LIFEOS checks **280 passed / 0 failed**; LIFE OS Jarvis tests **280 passed / 0 failed**. Browser/Worker syntax checks passed.
- Main branch files were re-fetched after merge and confirmed to contain the beginner module, CSS fix and new cache version. Pages deployment and physical Android APK / Telegram WebView behavior are not independently verified in this run.


## 2026-11-15 — Daily value loop (PR in progress)

- Added an offline-first daily action panel with 35 distinct, authored micro-actions across programming, school, focus, planning, communication, languages, memory, thinking, creation, wellbeing and other practical areas.
- The daily suggestion rotates by date and avoids recently used task IDs; users can request a different action.
- Added quick entry points for a 10-minute focus sprint and a structured fact/assumption review.
- Added local XP, once-per-day completion, completion history and consecutive-day streak display. Progress uses a separate additive localStorage key; no existing user records or schemas are reset.
- Added a short screen-break prompt that explicitly does not claim to treat or reverse myopia.
- Loaded the feature in the app and Service Worker precache; app build LIFEOS-20261115-11, cache life-os-v206.
- Added regression tests for unique action IDs, category coverage, anti-repeat selection, once-daily reward and offline precache wiring.
- Implementation branch: feat/lifeos-daily-value-loop-2026-11-15. CI, Pages deployment, and Android/Telegram WebView verification remain pending.


## 2026-11-15 — Daily value: remove compulsive gamification

- Removed XP and consecutive-day streaks from the daily action panel; the feature no longer rewards opening/tapping or pressures the user to maintain a streak.
- Reframed completion as an optional saved self-report, with a neutral skip/replace action and a clear 'not required' state.
- Kept local history and once-per-day state additive; no prior LIFEOS records or learning progress are modified.
- Updated app build to `LIFEOS-20261115-12`, daily module query to `v2`, Service Worker cache to `life-os-v207`, and registration query to `20261115-1`.
- Regression tests now assert absence of XP/streak mechanics and verify the revised action labels and cache wiring.
- CI, Pages deployment, and Android/Telegram WebView verification are pending.


## 2026-11-15 — Context-aware daily value (PR #56, extended)

- Replaced the generic, randomly selected daily-task popup with a compact dashboard "Следующий полезный шаг" card.
- The card reads the existing offline Intelligence Core and prioritizes its evidence-backed recommendations; when there is no signal, it falls back to the highest-priority existing pending task. If neither exists, it offers optional task capture rather than inventing an assignment.
- Removed the floating daily-task launcher from the application entry point and Service Worker precache. The legacy module and its localStorage key are retained but are no longer loaded; no user records are deleted.
- Kept the non-punitive direction from PR #56: no XP, streaks, daily penalties, or reward for opening the app.
- Bumped app build to `LIFEOS-20261115-13`, Service Worker cache to `life-os-v208`, and registration query to `20261115-2`.
- Added regression assertions for dashboard intelligence wiring, fallback to actual tasks, legacy-data preservation, and removal of the generic popup from load/precache.
- Verification status: GitHub Actions must be checked on the latest PR head. Pages deployment and physical Android Chrome / Telegram WebView verification remain outstanding.
- This is a focused product correction, not completion of the full LIFEOS specification. Outstanding work still includes the full psychology/communication banks, multimedia library, 50-app feature acceptance matrix, integrations, and physical-device QA.


## 2026-11-15 — PR #56 merged and CI verified

- PR #56 merged to `main` by squash commit `00339388d30b41f754b6c2d451eb2b93c5294dca`.
- Final main-branch verification confirms the dashboard context-aware next-step card, Intelligence Core integration, app build `LIFEOS-20261115-13`, Service Worker cache `life-os-v208`, and removal of the generic daily popup from the app entry point and offline precache.
- GitHub Actions for final PR head `eb8ceb98dceb2c1c0d51038da9afec18c8db566e`: LIFEOS checks passed; LIFE OS Jarvis tests passed; Detox course verification passed.
- The first CI pass exposed three stale version assertions; all were corrected and the final three workflows passed.
- Pages deployment/live URL reflection is not independently confirmed in this run. Android Chrome and Telegram Android WebView physical-device QA remain outstanding.
- PR #50's large curriculum expansion remains a separate, non-mergeable PR; it was not merged as part of this release.
- This release completes only the daily-value correction. It does not complete the full LIFEOS specification or the remaining content, media, benchmark and integration targets.


## 2026-11-15 — Vision routine variety correction (PR pending)

- Root cause: the visible "200 routines" catalogue was generated from only seven base protocols crossed with context labels. The displayed count overstated meaningful variety.
- Added a curated core of 28 genuinely distinct, non-treatment comfort routines across blinking, distance breaks, screen ergonomics, lighting, activity changes, hygiene and symptom self-observation.
- Kept the legacy 200-item array and IDs for compatibility with existing saved history; the UI now uses the curated 28-item core instead of context-renamed duplicates.
- Added a date-rotated daily suggestion that avoids the last seven completed core routines. It is optional, has no streak/XP reward, and is hidden when the app has an active red-flag state.
- Removed XP and pet-XP awards for health-related eye-comfort routines. Existing routine history remains preserved.
- Bumped content asset query to `20261115-1`, app build to `LIFEOS-20261115-14`, Service Worker cache to `life-os-v209`, and registration query to `20261115-3`.
- Added regression tests for 28 unique core routines, category/schema completeness, rotation logic, and absence of health-action rewards.
- CI, Pages deployment and Android/Telegram WebView verification are pending. The catalog is for comfort and ergonomics, not treatment or myopia correction.


## 2026-11-15 — PR #57 merged: real vision-routine variety

- PR #57 merged to `main` as `2583100f827f76735d705967d1f80e93abc468b1`.
- Root cause corrected: the old visible 200-entry list was generated from seven base routines crossed with context labels. The interface now uses a curated 28-item core with distinct actions; the legacy 200 IDs remain available for old history compatibility.
- Added a date-rotated optional practice suggestion that avoids the last seven completed core routines.
- Removed XP/pet-XP rewards for eye-comfort practices; routine logs remain preserved.
- Final PR-head CI: LIFEOS checks passed (run 1849), Jarvis tests passed (run 1095), Detox verification passed (run 283).
- Main-branch source verification confirms app build `LIFEOS-20261115-14`, content asset query `20261115-1`, Service Worker cache `life-os-v209`, and core catalogue export.
- Pages deployment/live URL reflection and physical Android/Telegram WebView QA are still not independently confirmed.
- PR #50 curriculum expansion remains open and non-mergeable; the full learning-content rebuild is not complete.

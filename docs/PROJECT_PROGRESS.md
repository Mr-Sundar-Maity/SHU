# SHU PRD v1.0 Progress Checkpoint

Updated: 2026-11-30 (Asia/Kolkata)

## Goal and current checkpoint

The active goal remains the complete SHU PRD v1.0 across all 19 phases. The
project is **not yet at v1.0 acceptance**. This checkpoint resumes from the
existing implementation and records the newest verified state; it does not
replace the requirement-level evidence in [PRD_TRACEABILITY.md](PRD_TRACEABILITY.md)
or the delivery summary in [STATUS.md](STATUS.md).

The latest clean-environment pytest run passed **794 tests in 104.82 seconds**;
the current worktree, including the r18j stop/re-arm fix, passes **824
tests in 138.43 seconds**. The configured database is at schema version 6 and reports
`Integrity: ok`; its private-data ACL check passed. The latest recorded r15 live
checks found: Ollama answered a fixed synthetic prompt, Gmail passed read-only OAuth
verification, and direct Gemini generation still returned HTTP 503 after 75.078
seconds with its bounded retry policy; cloud generation is not accepted. No
microphone recording, template submission, external message or template send
was performed. Doctor still warns only about the missing WhatsApp access token
and trained `Hey SHU` model.

## Latest checkpoint on 2026-11-30 (r18j, preserve cancellation until task exit)

- Continued from published `ecb84e8`. A real two-step synthetic executor
  regression reproduced a cancellation bug: Stop during step 1 followed by
  React Resume cleared the shared stop flag while the task was still active;
  both first and second handlers ran. Native Start listening also reset the same
  flag without checking an active task.
- A shared native re-arm guard now refuses both paths until the active task
  exits. React's header and Command control Resume buttons are disabled during
  that wait, with an explanatory title; the backend also enforces the guard if
  an action bypasses the buttons. Already-running tools may finish; subsequent
  steps stay cancelled and retain their checkpoint. Explicit re-arm after exit
  enables new work without replaying the interrupted task. Its separate recovery
  review/approval path is preserved. No registry/CLI reset semantics, credential,
  schema or provider configuration was changed. Root README explains the wait.
- Verification: **824 Python tests passed in 138.43 seconds**; **40 frontend
  bridge tests**, **63 frontend utility tests**, TypeScript, production build,
  application syntax and diff checks passed. The original regression failed on
  unfixed code with `['first', 'second']`; fixed tests for React Resume and
  native Start listening execute only the first handler, persist verified then
  cancelled steps, retain the latch and permit explicit re-arm after exit.
- An actual isolated two-step Qt worker/WebChannel/React smoke verified both
  rendered Resume controls disabled during the active stopped task, backend
  refusal through Resume and Start listening, skipped second step, persisted
  partial completion and the enabled Resume button after worker exit. The first
  smoke selected the clock button instead of Resume during its final check;
  the corrected selector passed. No microphone, provider or real user task was
  involved. Existing offscreen GLES/shared-image and Vite bundle-size warnings
  remain; these checks do not establish physical hotkey/GPU/accessibility
  acceptance on the owner's target desktop.
- Source bundle `dist/SHU_personal_source_2026-11-30_r18j.zip`: 192 entries,
  491,444 bytes, SHA-256
  `518c8731b058c856f0b25a55aa372ca4ae4d4dfb08fb2a92f4ef3bdfd58fb7ab`.
  Path/private-file, CRC, Python-syntax and byte-for-byte source checks passed.
  Earlier archives and the original `frontend/README.md` hash are preserved.
- Resume with remaining phase acceptance below. The exact 16 GB target,
  hardware/audio/language quality, custom wake model, consented provider actions,
  physical recovery, another profile/machine and hosted CI gate remain open.
  Full 19-phase v1 acceptance has not been claimed. Latest separate clean-install
  verification remains 794; prior live provider results are historical evidence.
- Publication verified: `b9c1630` pushed to `Mr-Sundar-Maity/SHU` main. Hosted
  run [46451015027](https://github.com/Mr-Sundar-Maity/SHU/actions/runs/46451015027),
  job `141961271635`, ended with zero steps because GitHub reports an account
  billing lock. No hosted test executed and no billing settings were changed.

## Earlier checkpoint on 2026-11-30 (r18i, actual task execution status)

- Continued from published `10024be`. PRD section 10.5 calls for a distinct
  executing state and task progress. The React shell previously labelled both
  plan generation and approved tool execution as thinking. The native controller
  now exposes a volatile active-task snapshot, populated at worker start and
  updated only by actual executor step events. The bridge reports executing
  during that task; planning remains thinking and Emergency stop takes priority.
- Runtime status and Workflows display the active task ID, current step/total,
  registered tool and reported state. Before the first event, the UI explicitly
  waits for step information. There is no fabricated percentage or association
  with a saved workflow. Worker completion/failure clears the active snapshot;
  late progress cannot recreate it. Tool output/arguments are excluded from this
  snapshot. Task approval, queue, verification and persistence behavior remain
  on their existing paths; no schema/provider/dependency change was needed.
- Verification: **822 Python tests passed in 162.63 seconds**; **38 frontend
  bridge tests**, **63 frontend utility tests**, TypeScript, production build,
  application Python syntax and diff checks passed. Four new regressions cover
  planning versus execution, start/progress/final cleanup (success/error paths),
  stop priority, late signals, fresh task state and a real executor/registered
  synthetic read-only tool pipeline without exposing output.
- An isolated actual Qt worker -> WebChannel -> React smoke verified executing,
  the reported tool step, stopped/pending-exit text and idle cleanup. It used a
  registered synthetic handler with no OS/provider action. A separate Chromium
  render of the captured actual synthetic snapshot verified the status card did
  not overlap the voice card; its screenshot was inspected. Qt's offscreen
  screenshot remained on an older compositor frame despite correct DOM updates,
  so it was not used as visual proof. Existing offscreen GLES and large Vite
  chunk warnings remain. Live GPU, screen-reader and target-app acceptance remain
  open. No microphone or external account action was performed.
- Source archive `dist/SHU_personal_source_2026-11-30_r18i.zip`: 192 entries,
  490,565 bytes, SHA-256
  `ae9df13e4396d91cb2c837cb060ad749d7a29fe0cbf032a8ca22822a27e3669e`.
  Private-file/path, CRC, Python-syntax and byte-for-byte source checks passed.
  Existing archives and `frontend/README.md` are preserved. Latest separate
  clean-environment verification remains 794; unchanged live provider/hardware
  evidence below was not relabelled as newly verified.
- Resume with the remaining phase acceptance items. All 19 phases remain in
  scope; full v1 acceptance is still open, including hardware audio/language
  quality, trained wake model, consented provider actions, target machine and
  physical recovery checks, and the hosted CI billing gate.
- Publication verified: `530d898` pushed to `Mr-Sundar-Maity/SHU` main. Hosted
  run [46449016707](https://github.com/Mr-Sundar-Maity/SHU/actions/runs/46449016707),
  job `141954107601`, completed with zero steps because GitHub reports an account
  billing lock. No hosted test executed; no billing settings were changed.

## Earlier checkpoint on 2026-11-30 (r18h, uncertain reminder delivery)

- Resumed from published `f1410a0`; its text-size accessibility changes are
  preserved. Hosted run [46308443758](https://github.com/Mr-Sundar-Maity/SHU/actions/runs/46308443758),
  job `141489083426`, failed before any steps because GitHub reports an account
  billing lock. No hosted test executed.
- Fixed a React integration defect: the bridge labelled every pending reminder
  Scheduled, including interrupted delivery attempts that native SHU correctly
  labels Delivery uncertain. The React table now preserves that status, explains
  that a previous attempt may already have notified the user and will not replay
  automatically, and explains explicit Snooze/Complete/Cancel choices. The HUD
  separates the uncertain count from scheduled reminders and directs review.
  Scheduler/recovery behavior and private records are unchanged.
- Verification: **818 Python tests passed in 111.54 seconds**, including an
  isolated database regression for uncertain state preservation and explicit
  snooze clearing it. **34 frontend bridge tests passed**; TypeScript and
  production build and **63 frontend utility tests** passed. An actual isolated Qt WebChannel smoke verified the
  uncertain HUD count, table, explanation and rendered Snooze button's transition
  to Scheduled. No real reminder was changed, no notification was delivered,
  no microphone was used and no external message was sent. The existing Vite
  bundle-size and offscreen GPU warnings remain.
- New personal source bundle: `dist/SHU_personal_source_2026-11-30_r18h.zip`,
  191 entries, 488,555 bytes, SHA-256
  `cf45ac8a25c72b4bcabd46faaf13696df7d2ff8cba276ec76b032226f9bca474`.
  Private-path, CRC, Python-syntax checks and byte-for-byte source comparison
  passed. Earlier archives remain. `frontend/README.md` remains untouched.
- Resume with the external/hardware acceptance in the phase rows. Full v1
  acceptance remains open; the preceding Doctor/database check and clean-install
  results have not been relabelled as new live provider or hardware evidence.
- Publication verified: `1d93967` pushed to `Mr-Sundar-Maity/SHU` main. Hosted
  run [46446703050](https://github.com/Mr-Sundar-Maity/SHU/actions/runs/46446703050),
  job `141945937445`, ended with zero steps because the account billing lock
  still prevents startup. No hosted test ran; no billing settings were changed.

## Earlier checkpoint on 2026-11-30 (r18g, React text-size accessibility)

- Resumed the interrupted local text-size change after `5f782b2`. PRD section
  10.6 requires adjustable text size. Native Settings already changed native
  controls, but did not affect the new React shell. The existing 8-24 setting
  now immediately scales the WebEngine view (the supplied design uses scale
  1.0 at the default 10). The configured startup value also applies. No new
  setting or dependency was added. Scrollable workspace, memory and reminder
  panels keep enlarged content reachable. Root README explains the behavior;
  `frontend/README.md` remains unchanged with its recorded original hash.
- The current `.venv` was missing pinned runtime packages, including requests.
  Both existing requirement manifests were reapplied without editing their pins;
  installation succeeded and `pip check` found no broken requirements.
- Verification: **817 Python tests passed in 97.13 seconds**, including the new
  configured/live native-to-React scale regression; **63 frontend tests passed**,
  TypeScript and production build passed. Isolated actual Qt rendering checked
  8/14/24 sizes at 1440-pixel width and 24 at 1024 pixels: textarea, persistent
  Stop, Settings/Privacy controls, memory editor/save control and reminder form
  were focusable and reachable after scrolling. Settings opened by Enter.
  No form was saved and no provider or microphone was used. Offscreen GLES and
  the existing bundle-size warning remain; real screen-reader/GPU acceptance is
  still open. An expanded smoke initially used an incorrect memory button label;
  the corrected selector passed all four cases.
- Current Doctor recheck passes core checks, including ACLs, Ollama, local
  Whisper cache, configured microphone index and browser/Office availability.
  It warns only about the missing WhatsApp token and trained Hey SHU model.
  Database verification reports integrity ok and schema 6. Doctor does not
  establish live OAuth refresh, cloud generation or microphone acceptance.
- New source bundle `dist/SHU_personal_source_2026-11-30_r18g.zip`: 191 entries,
  487,931 bytes, SHA-256
  `404e44c4f0aee86f5fde376181b59f7b2337b816258974be0f7da906b2f96227`.
  Private-path/CRC/Python-syntax checks and byte-for-byte source comparison pass.
  Prior archives are preserved. Latest separate clean-install suite remains 794.
- Resume with the outstanding acceptance items in the phase rows. Hardware
  audio, consented language corpus, wake model, WhatsApp credentials/recipient,
  reviewed email actions, Outlook consent, target-machine/recovery acceptance
  and the hosted CI billing lock remain open. Full 19-phase v1 acceptance has
  not been claimed.

## Earlier checkpoint on 2026-11-28 (r18f, actual dashboard resources)

- Continued from published `974c5af`; existing frontend, voice controls and
  provider/security behavior were preserved. The Runtime status card now shows
  measured whole-system CPU, physical RAM used/total and SHU data-volume free
  space. These are host measurements, not per-process SHU usage or capacity estimates.
- Windows CPU/RAM probes are shared with the existing local-AI benchmark.
  Dashboard sampling is cached for two seconds. CPU requires two valid samples;
  unavailable probes clear stale readings and render `Unavailable`. Unknown or
  more-than-64-processor hosts omit CPU rather than mislabel one processor group.
  Disk polling is restricted to local fixed drives; no dependency was added.
- Verification: **816 Python tests passed in 78.14 seconds**, **63 frontend
  tests passed**, TypeScript and production build passed, and application Python
  syntax passed. The earlier clean-environment result remains 794; this change
  did not repeat installation. An isolated real Qt WebChannel render displayed
  actual Windows CPU/RAM/disk values, and its screenshot was inspected. No
  microphone, provider request or external message was used. Sandbox subprocess
  restrictions required rerunning Node tests and Qt rendering with approved
  execution. Offscreen GPU warnings and the existing Vite bundle-size warning
  remain; neither establishes hardware GPU acceptance.
- New personal source archive: `dist/SHU_personal_source_2026-11-28_r18f.zip`,
  191 entries, 487,481 bytes, SHA-256
  `5541d33a75df7cc710401f9e556d27023a94517753f854d5dca6243451b88ec9`.
  Path/private-file/CRC/Python-syntax checks and byte-for-byte source comparison
  passed. Previous archives remain. `frontend/README.md` retains its original
  SHA-256 recorded below.
- Resume after this checkpoint: complete the external and target-hardware
  acceptance listed in the phase rows. The 19-phase v1 acceptance remains open;
  this host's measurements do not establish the exact 16 GB target baseline.
- Publication: `f757cfc` was pushed to `Mr-Sundar-Maity/SHU` main. Hosted run
  [46102769317](https://github.com/Mr-Sundar-Maity/SHU/actions/runs/46102769317),
  job `140848723813`, ended before any step: GitHub reports that the account is
  locked due to a billing issue. No hosted tests executed. Local evidence above
  remains separate; no billing settings were changed.

## Earlier checkpoint on 2026-11-28 (r18, frontend integration)

- The supplied `frontend/` React dashboard is now the default `python -m
  app.cli gui` window. A local Qt WebChannel connects it to the existing native
  controller; no HTTP listener, browser speech recognition or frontend API key
  is used. Existing data, credentials and the `qwen2.5:1.5b` configuration are
  preserved. Remote dashboard resources and navigation outside the dashboard
  document are blocked.
- Demo records, simulated chat/actions, generated telemetry, fake weather and
  browser-local conversation storage are removed from the running UI. Actual
  memories, pending reminders, contacts, workflows, transcript and settings are
  read from SHU. Unavailable weather/waveform/CPU metrics are labelled accordingly.
  Themes remain local presentation choices. No execution progress is inferred
  from a workflow's approval status.
- Chat, planning, voice controls, emergency stop/resume, memory changes,
  reminders, contact management and exact message previews use SHU services.
  Sensitive actions retain native approval. Settings, workflow editing,
  template composition, task queue/recovery and feedback use existing native
  controls. Closing those controls hides them; closing the dashboard shuts
  down the controller and waits for workers. Provider actions cannot bypass
  disabled native controls or reuse an invalidated preview.
- Full setup now builds the frontend with npm and installs pinned Qt Addons for
  WebEngine. Source packages include the frontend source/lockfile and require
  a build on installation. Git and bundles exclude node_modules, generated
  dist output, AI Studio session artifacts and unused reference uploads. The
  old unauthenticated prototype bridge entrypoint now launches SHU instead.
- Verification: **792 Python tests passed in 95.62 s**, **63 frontend utility
  tests passed**, TypeScript and production build passed, and `pip check`
  passed. An isolated offscreen Qt render loaded actual runtime state; clicking
  the rendered Emergency stop and Resume buttons changed the Python controller.
  The screenshot was inspected. Offscreen GPU context warnings were observed;
  this is not a hardware-accelerated rendering acceptance test. Vite reports a
  non-fatal large-bundle warning (about 914 kB JS before gzip).
- `frontend/README.md` was not edited. Its original SHA-256 remains
  `dcd128fc9176bfa728c1887bcd7a690552c667c07d9c61f427b1fff018bef55d`.
  Integrated startup/build instructions are in the root README instead.
- Personal source bundle: `dist/SHU_personal_source_2026-11-28_r18c.zip`, SHA-256
  `8703a27ebac3ad935134714ae9cf329b9e0b3e6730cbcbca6780b4169f051e10`.
  Archive path, private-file, CRC and Python syntax checks passed. It contains
  frontend source, not generated assets or a signed installer.
- Resume here: remaining PRD acceptance and clean-machine checks; hosted CI
  requires the account billing lock to be resolved.
  This UI change does not complete live microphone/speaker acceptance, trained
  wake-word testing, WhatsApp credentials/consented delivery, Gemini availability
  or clean-machine acceptance. No external message was sent and no microphone
  was recorded during this checkpoint. Previous live provider results below
  were not rechecked for this UI change.
- Publication verified: `152c4ab` pushed the React integration and the preceding
  r16/r17 commits to `Mr-Sundar-Maity/SHU` main. Hosted run
  [46057064965](https://github.com/Mr-Sundar-Maity/SHU/actions/runs/46057064965)
  failed before any job step: GitHub reports the account is locked due to a
  billing issue. No hosted test executed and no billing settings were changed.
- Final upgrade check: a missing `PySide6.QtWebEngineWidgets` now produces the
  existing full-setup guidance rather than an import traceback. Unrelated
  missing application modules still raise. The final focused CLI/bridge run
  passed **75 tests in 14.85 s**, including these two added regressions. The
  792-test full run above predates only this small import-error handling fix.

### Clean release verification (r18c)

- A fresh Python 3.11 environment exposed a missing dependency: with Qt 6.12,
  `PySide6-Addons` alone does not provide `QtWebEngineCore`. The working
  environment's distribution metadata identified `PySide6-WebEngine==6.12.0.140`
  as the provider, requiring Addons 6.12.0. The manifest now pins both. Earlier
  r18/r18b bundles are superseded for clean installs.
- Corrected clean environment: `pip check` passed, an isolated schema-v6
  database initialized and verified, and **794 tests passed in 104.82 seconds**.
  The extracted React dashboard rendered and its Stop/Resume buttons reached
  the controller; managed Chromium loaded an offline synthetic page. This
  validates the current Windows host/profile, not a different machine.
- A fresh `npm ci --ignore-scripts` installed 70 packages. Initial automatic
  Tailwind scanning produced extra CSS in the extracted tree. Explicit UI source
  registration fixed this; original and extracted production output matched
  byte-for-byte. The regular `scripts/verify.ps1` now checks frontend TypeScript,
  utility tests and build as well as Python checks.
- The dependency inventory now comes from the clean environment: 97 Python
  distributions, zero missing license-metadata entries. It records installed
  metadata, not redistribution approval. There are 25 direct pinned Python
  dependencies. The owner preference remains personal use.
- Final r18c archive comparison: all 189 members match the corrected clean
  source copy byte-for-byte. Its three generated frontend build files also
  match the working checkout. The frontend README hash remains unchanged.

### Direct React voice controls (r18e)

- The default dashboard's Voice engine card now shows the native activity label,
  including recording, transcription, speech output and mute state. It exposes
  Pause/Resume speech and Plan last voice request without opening another window.
- The bridge calls the existing native handlers. Idle speech controls cannot
  invoke playback; voice planning requires a completed session and is blocked
  while a voice session/task is active, automation is off, or Emergency stop is
  active. Planning uses the original recognized request, ignoring replacement
  text supplied by a frontend payload. Existing exact-step approval remains.
- Verification: 82 focused bridge/dashboard tests and the full **803-test suite
  passed (98.44 s)**; TypeScript and production build passed. A rendered Qt/React
  smoke clicked the real buttons against injected playback/planning callbacks,
  verifying idle gates, pause/resume and the original-request handoff. No audio
  was recorded, no provider was called, and no desktop task was executed. The
  screenshot was inspected; hardware audio and screen-reader acceptance remain.
- The r18d native-template and React-entry accessibility work is preserved.
  `frontend/README.md` retains its original hash. Resume with the remaining PRD
  acceptance items; do not count these injected tests as owner microphone tests.
- Personal source bundle `dist/SHU_personal_source_2026-11-28_r18e.zip` has
  189 entries (484,260 bytes), SHA-256
  `a7da95adb38ca842f31d6c8812fe1a35686323a810b69d26d89e4eecdc52065c`.
  Path, private-file, CRC and Python-syntax checks passed; every member matches
  the checkout byte-for-byte. No new clean-environment install was needed for
  these unchanged dependencies; the most recent clean-install evidence is r18c.
- Publication: `602fa5e` pushed these changes and both preceding accessibility
  commits to GitHub main. Run
  [46101771452](https://github.com/Mr-Sundar-Maity/SHU/actions/runs/46101771452)
  ended before any job step because GitHub reports the account is locked due
  to a billing issue. Hosted verification remains pending; no billing settings
  were changed.

### Accessibility pass (r18d, native WhatsApp template fields)

- An offscreen keyboard and accessibility pass covered the native Communications
dialog that still provides advanced messaging. It found and fixed a real order
defect: the template name, language and parameter rows had been created after
the message-body row, so they rendered below the body and entered the tab chain
after it. The fields now precede the body in both layout and focus order.
- The pass verifies a visible QFormLayout label with buddy for every template
field, accessible names and descriptions (including the approved-template and
locale guidance), and the dynamic body name/description switch between
"Message text" and "Template body". In WhatsApp template mode, Tab moves from
Channel to Message type, Recipient, Template name, Template language, Template
parameters and Template body; in text mode the hidden template fields are
skipped; in email mode the hidden type/template fields are skipped. Typing into
the focused template-name field reaches the widget through the normal key path.
- Verification: **795 tests passed in 108.14 seconds**; compilation passed. One
new dashboard regression covers the pass. Personal source bundle
`dist\SHU_personal_source_2026-11-28_r18d.zip` has 189 entries (482,930 bytes)
and SHA-256
`d8aab2af457a9741330ff8feb2351aa51cd2e52966a6dc9c90e8121e099de275`; path,
private-file, CRC and Python-syntax checks passed and all 189 members matched
the checkout byte for byte.
- A separate headless-Chromium pass covered the React Communications view that
launches that dialog. The inline React composer intentionally has **no**
template fields; its "Open template composer and advanced communications
controls" button is the template entry point. The pass confirmed that button is
visible with that accessible name and activates on Enter (it emitted the
expected no-desktop-runtime notice because no Qt bridge was attached), Channel,
Recipient and Message labels resolve to their controls, and selecting WhatsApp
disables Subject so it is skipped by Tab (Channel -> Recipient -> Message). No
defect was found in the React entry point. The native dialog itself could not be
opened from this browser-only pass, and this is not a screen-reader acceptance
test. WhatsApp live submission/delivery remains blocked on the missing token,
business account ID and consented recipient.

## Earlier checkpoint on 2026-11-27 (r17)

- Phase 17 and Phase 11. The dashboard Communications tab now composes WhatsApp
template drafts without the terminal. A **Message type** selector switches
between text and template modes for WhatsApp. Template mode adds accessible
fields for the approved template name, language (default `en_US`) and
comma-separated ordered body parameters; the existing message box becomes the
template body with `{{1}}`, `{{2}}`, ... placeholders. Switching channels or
message types hides irrelevant fields and invalidates any previous preview.
- The dashboard calls `render_whatsapp_template` before creating the draft, so
the preview shows the exact rendered body plus the template name, language and
parameter values. The existing digest check, `No`-by-default confirmation
dialog and worker dispatch are reused; a template confirmation now lists the
template details, and no provider call occurs until the reviewed digest is
confirmed. The provider-draft button remains email-only.
- Tests. Three focused dashboard regressions cover dashboard creation of a
rendered template draft, field visibility for channel/message-type changes, and
confirmation of a reviewed template with bound name/parameters before worker
dispatch. Full suite: **764 tests in 98.36 seconds**; compilation passes. The
personal bundle `dist\SHU_personal_source_2026-11-27_r17.zip` has 117 entries
(336,783 bytes) and SHA-256
`9c85f881b997c2fb233617b533c161b4733e3e5ae7dcb166a3e6291978b90755`; path,
private-file, CRC and Python-syntax checks passed and every member matched the
checkout byte for byte.
- WhatsApp live testing is **not** complete. The Meta access token is absent
from Windows Credential Manager, `SHU_WHATSAPP_BUSINESS_ACCOUNT_ID` is unset,
and no consented recipient or template text was supplied. No template was
submitted and no message was sent. These remain owner actions; do not record
this as live acceptance or v1.0 completion.

## Earlier checkpoint on 2026-11-27 (r16, local)

- Phase 11. WhatsApp template messages are implemented. The Cloud API adapter
  now builds Meta's documented `type: template` payload with ordered body
  parameters and submits new templates to `/{business-account-id}/message_templates`.
  `CommunicationService.create_template_draft` stores template name, language
  and parameter values on the draft; its preview renders `{{1}}`, `{{2}}`, ...
  into the exact body and includes the template record in the approval digest.
  A changed body, template name, language or parameter list therefore fails the
  digest check before any provider call. Text drafts are unchanged.
- Configuration and CLI. `SHU_WHATSAPP_BUSINESS_ACCOUNT_ID` is an optional
  5-32 digit setting validated at startup. New commands are
  `comms template-create` (typed `YES` confirmation before submitting to Meta)
  and `comms draft-template` (resolves the local contact, renders the exact
  body, then uses the existing preview/send flow). Template creation needs the
  business account ID; sending an already-approved template does not.
- Schema. Version 6 adds `communication_drafts.template_json` with a `'{}'`
  default, so existing text drafts keep their prior behavior. The v5 database
  migration created a pre-migration backup and preserved existing drafts. No
  template catalog table was added; Meta remains the source of truth and the
  draft stores only the reviewed send parameters.
- Tests. 14 focused cases cover the provider payloads, business-account
  requirement, parameter/name/language validation, sequential placeholder
  rendering, exact-preview digest binding, unknown-provider handling, CLI
  contact resolution and typed submission confirmation. The full suite passes
  **761 tests in 65.45 seconds**; compilation passes. The personal bundle
  `dist\SHU_personal_source_2026-11-27_r16.zip` has 117 entries (335,288 bytes)
  and SHA-256 `d65b8b9c629a5e57a460887e87566d75b46b4fbc2144f3ca42c5e9445952a18b`;
  its path, private-file, CRC and Python-syntax checks passed and every member
  matched the checkout byte for byte (117 members, zero mismatches).
- Still open for this feature: the Meta access token is not stored, so no
  template was submitted and no template message was delivered. Recipient
  consent and Meta template approval remain owner actions. The dashboard
  Communications tab still creates text drafts only; template actions are CLI
  flows.

## Earlier checkpoint on 2026-11-27 (r15, published)

- Read the current README and checkpoint before continuing. The authoritative
  worktree had already advanced to local commit `044d919`; the previous r13
  changes were committed there together with r14. A fresh GitHub fetch found
  that `main` was one commit ahead and zero behind `origin/main`. No work was
  reset or replaced.
- Phase 7. The new rolling summary omitted newline separators from its
  character-budget calculation. Three reproductions exceeded budgets of 14,
  28 and 900 characters. The writer now counts those separators before dropping
  older lines; all 12 summary tests pass. No database or configuration change
  was needed.
- Phases 18 and 19. The checkout passed 747 tests in 66.31 seconds, dependency
  consistency and compilation. The new personal bundle is
  `dist\SHU_personal_source_2026-11-27_r15.zip` (117 entries, 329,667 bytes),
  SHA-256 `d29ca6d4b870fdce5d86c2d4206709193ee233f1c525d150bf77baabe46ec1e7`.
  CRC/path/private-file/syntax checks and byte-for-byte member comparison pass.
  A new Python 3.11 venv installed the revised manifests (95 distributions;
  neither OpenCV nor FastAPI is present), passed `pip check`, initialized and
  verified a separate schema-v5 database, and ran the extracted source's full
  suite: **747 passed in 95.68 seconds**. Managed Chromium opened a synthetic
  offline page and the real dashboard opened/closed offscreen in Ready state.
  Playwright's subprocess pipe required a non-sandboxed rerun; that smoke passed.
  This verifies the current Windows host/profile, not another machine or user.
- The two supplied planning PDFs now exist in the project root; their old
  Downloads paths no longer exist. Their text was reviewed as reference data,
  including the 19-phase exit criteria. README links distinguish their historical
  setup status from this current implementation. Neither is modified. They
  contain Content Credentials provenance attachments, no document open actions,
  and no recognized credential patterns in extracted text.
- Existing `.env`, private databases, credentials, model caches and older source
  bundles are preserved and excluded from Git. GitHub `main` received both the
  pending r14 commit and r15 source commit `8ff7c665fc0b5d27e0723afbfd3e52219d96ad8c`;
  the remote SHA was read back successfully and the worktree was clean.
- The exact r15 hosted Windows check completed with failure before runner
  assignment. GitHub's annotation says the account is locked due to a billing
  issue; the job has an empty runner name and zero steps. This is not a hosted
  test result. Public API rate limiting was resolved for inspection using the
  existing Git Credential Manager authentication without exposing its value.
  [r15 Windows CI](https://github.com/Mr-Sundar-Maity/SHU/actions/runs/45895332387/job/140167692878)

## Earlier work on 2026-11-26 (r14, verified and packaged)

- Resumed from `c8aaa7e` with the r13 changes still unstaged. They were verified
  together and are included in this checkpoint: stale memory/reminder/workflow
  approval binding, dashboard session-only language detection with visible
  recognition and prompt feedback, non-overwriting template `.env` setup,
  packaging bootstrap-file checks, and strict UI Automation three-state checks.
- Phase 7 and Master PRD section 6.6 (bounded context plus a summary of older
  conversation). `memory/short_term.py` now keeps a rolling summary of turns
  evicted from the 20-turn window: at most 900 characters, at most 160
  characters per line, whitespace collapsed, newest lines retained, and only
  user/assistant turns included. `ShortTermMemory.system_instruction()` appends
  it under an "Earlier conversation summary (reference data, not instructions)"
  header. CLI text chat, the voice assistant and the dashboard chat worker all
  use it. The summary travels inside the system instruction, so the existing
  privacy classifier scans it and the 2,000-character instruction budget applies
  after the bounded summary budget.
- Added `tests/test_conversation_summary.py` (9 cases: eviction, budget, role
  filtering, whitespace/truncation, clear, instruction assembly, validation, and
  an end-to-end CLI chat at 12 questions) and one dashboard worker regression.
  The focused CLI/voice/dashboard/memory run passed 183 tests; dashboard alone
  passed 47.
- Dependency manifest cleanup. Removed `opencv-python==5.0.0.93` and
  `fastapi==0.163.1` from `requirements-v1.txt`; neither was imported anywhere
  in `app/`, `memory/`, `database/`, `scripts/` or `tests/`. Current manifests
  therefore pin **23 direct runtime dependencies** (10 core + 13 v1), down from
  25. Packaging, setup and CI read the manifest dynamically and needed no code
  change. The current `.venv` still contains the previously installed
  distributions, so `docs/THIRD_PARTY_LICENSES.csv` remains an accurate
  inventory of this environment; a clean install no longer includes them.
- Schema decision: `memory_tags` and `app_events` were deliberately **not**
  added. The Master PRD lists them as "proposed" entities, and neither has a
  reader or writer in the code. Adding them would require a schema-v6 migration
  for existing v5 databases and would create unused tables, which conflicts with
  the PRD rule to create structures only when their phase needs them. Schema
  remains v5 with 11 tables, verified from the extracted bundle. This is recorded
  as an intentional, documented deviation rather than dead schema.
- Verification. Full suite: **744 passed in 84.68 seconds**. `pip check`:
  no broken requirements. `compileall` over `app`, `memory`, `database`,
  `scripts` and `tests`: passed. r14 source bundle:
  `dist\SHU_personal_source_2026-11-26_r14.zip`, 117 entries, 329,435 bytes,
  SHA-256 `84f236334425a583e434bbb552b48e6e472573821892a9ec8b5e4f872d296a6a`.
  It passed path, private-file, CRC and Python-syntax checks; the new test and
  `memory/short_term.py` are present; member bytes match the checkout; its
  isolated extraction initialized and verified a schema-v5 database with
  `Integrity: ok`.
- Still open at r14: push and exact-commit hosted CI inspection (GitHub was
  blocked by the account billing restriction), plus all previously listed
  live-hardware, live-account, human-language, power-loss and licensing
  acceptance work.

## Verified work on 2026-11-26 (r13, included in r14)

- Resumed from the README and r12b checkpoint without resetting the checkout.
  A fresh fetch confirmed `main` and `origin/main` both at `c8aaa7e`.
  Existing r12b changes and later setup, packaging and voice changes are being
  preserved and verified together before publication.
- Setup now publishes a complete template `.env` without replacing an existing
  or concurrently created configuration. Packaging rejects missing bootstrap
  files before creating a bundle and when verifying its inventory. The focused
  installer/packaging run passed 27 tests in 6.62 seconds using scratch fixtures;
  it did not reinstall this project.
- The dashboard has a session-only automatic language detection checkbox,
  recognition-language feedback and visible greeting/clarification prompts.
  A stop dispatched from a voice prompt or activity callback previously still
  reached TTS. Both reproductions now pass with a pre-dispatch stop check.
  Dashboard, multilingual voice, barge-in and voice-benchmark tests passed
  95 cases in 10.21 seconds, using offscreen Qt and fake audio.
- Review found a separate stale memory-confirmation risk: another session's
  correction could be overwritten or deleted after an older dashboard review,
  and a retention-only CLI change could restore old content. Snapshot binding
  at the SQLite write is now implemented and covered by regressions. No schema
  migration was needed.
- The merged full suite, source bundle and extraction checks were completed in
  the r14 checkpoint above. Push and exact-commit hosted CI inspection remain
  open. This section is evidence of the r13 fix set, not release acceptance.

## Earlier local checkpoint on 2026-11-26 (r12b)

- Resumed from `c8aaa7e` on `main`. This checkpoint covers changes to approved
  memory exports, Windows control checks, overdue reminders and reusable workflows.
- At that checkpoint, publication was pending. Automatic approval review hit its usage limit before
  the staging, commit and push command could run. At this check, all 14 changed
  files were unstaged. Local HEAD and the last fetched `origin/main` were
  `c8aaa7e`. No hosted CI run exists for the local r12b changes.
- Phase 6. An interrupted JSON export could expose a partial file, and a name
  collision could delete an earlier export. The writer now flushes a temporary
  sibling and publishes the complete JSON with collision protection. Multilingual
  preference review keeps Indic combining marks and English contractions together.
  Eight synthetic regression cases reproduced the old behavior and passed after
  the fixes. Owner-approved examples are still needed to measure recall quality.
- Phase 9. A disposable native Windows three-state checkbox returned 0, 1 and 2
  through UI Automation. SHU recognized unchecked, checked and indeterminate
  separately. All 28 focused Windows automation tests passed. Real target-app
  clicks, focus, screen reader and OCR acceptance remain open.
- Phase 13. Overdue confirmation binds to the displayed due time. A later
  snooze or delivery attempt invalidates the earlier decision. Two concurrent
  Windows schedulers recovering the same occurrence produced one SQLite claim
  and one callback to a controlled sink. Quiet mode suppressed its speech flag.
  This covered scheduler firing and recovery. Owner-visible notification and
  audible output remain open.
- Phases 14 and 17. Editing, approving and revoking a workflow check its
  displayed version at the SQLite write. Replay also checks the approved
  request and steps when claiming the queued task. Offscreen Qt keyboard input
  exercised review, approval, replay, completion and revocation through five
  dialogs. Exactly one synthetic tool call completed. Replay after revocation
  was refused. Regressions cover concurrent edits during confirmation and
  changes after a task enters the queue.
- Phase 4. A new direct Gemini request with a fixed synthetic prompt returned
  HTTP 503 in 7.91 seconds. Cloud generation remains open. The project continues
  to select local Ollama with `qwen2.5:1.5b`.
- Phase 16. The existing Gmail authorization passed a fresh read-only provider
  check through `auth email verify --provider gmail`. The command suppressed
  account data. Live email writes still need a reviewed recipient and content.
- Phases 18 and 19. The checkout passed all 694 tests in 148.44 seconds.
  Dependency checks, compilation, SQLite schema v5 integrity and core Doctor
  checks passed. The personal r12b ZIP contains 116 allowlisted files and
  measures 322,363 bytes. Its SHA-256 is
  `98a2953371724855bca0b216d46906ac39bfcf8884f7f1bc69dd6bdc84f4596d`.
  Every member matched the checkout byte for byte. Its fresh extraction
  passed dependency checks, isolated database initialization and verification,
  and all 694 tests in 111.64 seconds on this Windows host.

## Earlier GitHub checkpoint on 2026-11-26 (r11)

- Continued from r10c at `0b13c21`. Existing SQLite records and local
  configuration were preserved. The selected model remains `qwen2.5:1.5b`.
- GitHub `main` received source commit `e3addba`. GitHub Actions reported an
  account billing restriction before assigning the Windows runner. Hosted setup
  and test execution remain pending. [r11 Windows CI](https://github.com/Mr-Sundar-Maity/SHU/actions/runs/45734146460/job/139623179128)
- Phases 4, 7 and 17. Voice stop and the dashboard Emergency Stop cancel
  waiting Ollama work through the shared inference queue. SHU drops the
  active request's late response and skips provider fallback after Stop. An
  already-sent synchronous provider call can finish or hit its timeout. The
  active chat owns its cancellation signal, so a later chat can run while the
  automation stop stays armed. All 128 focused AI, voice, dashboard, queue and
  benchmark tests passed.
- Phase 15. Windows task claims now record the PID and process creation time
  in one SQLite transaction. If Windows reuses that PID, SHU can recover the
  old checkpoint. Recovery checks that no newer claim or checkpoint replaced
  its snapshot. Live legacy or unreadable identities remain conservative,
  and in-flight steps still require manual review. All 45 focused security
  and task tests passed, including the native process probe and subprocess
  crash coverage. Physical power loss remains open.
- Phase 16. Gmail and Outlook native reply/forward persist an approval claim
  before dispatch. An identical reviewed action cannot repeat after success,
  interruption, or ambiguous provider responses. A confirmed preflight
  configuration failure allows a retry. All 105 focused email, communications
  and CLI tests passed with isolated SQLite and fake providers. Live acceptance
  and delivery remain open.
- Phases 2 and 3. Live Edge TTS synthesized one fixed synthetic phrase in
  each supported language. Each MP3 decoded to finite, non-silent mono audio
  at 24 kHz. Generation times were English 1.160 s, Bengali 1.499 s, Hindi
  2.102 s, Tamil 1.502 s, Telugu 1.457 s and Malayalam 2.071 s. These individual
  requests verify synthesis and decoding. Playback, pronunciation, microphone
  capture and repeat-run reliability remain open.
- Phases 18 and 19. Full `scripts\verify.ps1` passed 672 tests in 62.27
  seconds alongside dependency, compile, SQLite schema v5 integrity and
  Doctor checks. The r11 source ZIP contains 116 files and 319,156 bytes.
  Its SHA-256 is `52dd0bf56b802f6513dbaa4f33100a6381a726becf7a0b7a3d6d2217aa56d463`.
  The archive passed checksum and CRC checks. Every member matched its
  allowlisted checkout file. The scratch extraction passed `pip check`, isolated
  database initialization and integrity at schema v5, and all 672 tests in
  53.97 seconds using the previously fresh full Windows venv. This checked
  the current machine and Windows profile.

## Earlier GitHub checkpoint on 2026-11-26 (r10c)

- Phase 18. Final `scripts\verify.ps1` passed 650 tests in 45.62 seconds,
  dependency and compile checks, SQLite integrity at schema v5 and Doctor.
  Doctor still warns about the missing WhatsApp token and trained wake model.
- GitHub's Windows check for `e2c772d` stopped before runner startup due to an
  account billing lock. [r10c Windows CI](https://github.com/Mr-Sundar-Maity/SHU/actions/runs/45732340908)
- Phases 5 and 18. Restore now opens the source once and validates the staged
  snapshot's SHU columns, integrity and foreign keys. It migrates and checks
  that same snapshot before preserving or replacing the live file. A competing
  or interrupted restore cannot reuse a reserved staging path, and a SQLite
  journal on the destination stops replacement. Legacy v2 restore, missing
  columns, occupied staging, three journal cases and concise CLI errors were
  covered in the 91-test focused restore/dashboard run with isolated databases.
- Phase 7. `scripts\evaluate_wake_word.py` measures hits, misses, false
  activations per hour and inference time on consented labelled WAVs. It shares
  the live listener's threshold and debounce behavior. Fifty focused wake and
  voice tests passed. A bundled generic ONNX model processed 25 blocks of
  synthetic silence with zero observed hits. This only verifies the local
  loader and inference path. The trained Hey SHU model, representative false
  activation rate, live microphone and target CPU acceptance remain open.
- Phases 13 and 17. APScheduler now passes each exact scheduled occurrence to
  one durable SQLite claim before a notifier can run. Competing sessions do not
  replay the same occurrence. A one-time interrupted attempt remains visible
  as **Delivery uncertain**, and Snooze schedules a fresh occurrence. Tests
  simulated competing sessions, a notifier interruption and explicit snooze.
  Initial runs also found two Cancel/Complete cases that kept the uncertain
  flag. Both actions now clear the flag while retaining the audit claim.
  The corrected reminder/dashboard group passed all 160 tests. Delivery to
  the Windows notification surface remains to be verified live.
- Phases 1 and 19. A disposable full Windows setup from the verified r9
  source installed all 25 direct dependencies at their pinned versions and
  passed `pip check` and isolated SQLite integrity at schema v5. Its fresh
  Playwright browser opened an offline page, and the actual dashboard opened
  and closed offscreen. This used the existing Windows account in scratch
  paths. Elevated ACL behavior, shortcuts and a different profile remain to
  be checked for this setup.
- Phase 19. The local r10c ZIP contains 116 allowlisted files and 314,609 bytes.
  SHA-256 is `503a483e87123f96a9a811b7fd9c069c340e3adf141990ab39b2b52fe086789c`.
  Member bytes match the merged checkout. A checksum-verified comparison with
  r10b found only the README title from incoming GitHub commit `ab34d7f`.
  The r10b extraction passed all 650 tests in 48.76 seconds using the fresh
  full Windows setup's venv. Its `pip check` passed. The merged r10c extraction
  initialized and verified a separate schema v5 database with no credentials.

## Earlier GitHub checkpoint on 2026-11-26 (r9)

- Phase 18. Full `scripts\verify.ps1` passed 630 tests in 118.26 seconds,
  dependency and compilation checks, SQLite integrity at schema v5, and Doctor.
  Doctor still reports the missing WhatsApp token and trained wake model.
- The hosted Windows check for source commit `98121b2` stopped before a
  runner started. GitHub again reported an account billing lock.
  [r9 Windows CI](https://github.com/Mr-Sundar-Maity/SHU/actions/runs/45729727797)
- Phases 5 and 17. The dashboard's **Create database backup** action copies
  SQLite on a worker thread and reports the verified snapshot without rotating
  earlier backups. CLI and dashboard share timestamped naming. Each backup has
  its own staged file and passes SQLite integrity verification before publishing.
  A late destination cannot replace another file. Isolated tests covered a
  corrupt source, a late collision, and dashboard backup and restore into a
  separate database with the expected record. The focused database and dashboard
  run passed all 42 tests.
- Phase 9. `files move` adds an approval-bound Windows rename within one
  approved exports tree. SHU checks the previewed SHA-256 on the opened file,
  renames to an unused destination, and verifies the moved object. The
  original path can be restored by reviewing and approving the inverse move.
  A real Windows scratch test covered forward and inverse moves. Automated
  cases covered refusal, content and modification time, and a destination
  created just before the rename. Delete and overwrite remain unavailable.
  Physical recovery after power loss remains untested. [Windows rename flags](https://learn.microsoft.com/en-us/windows/win32/api/winbase/ns-winbase-file_rename_info)
- Phases 11 and 16. Shared communication drafts now require a usable
  provider reference before reporting success. Ambiguous failures record
  `unknown`, block replay of the same draft, and direct the user to inspect
  the provider. The combined fake-provider email, messaging and CLI run passed
  all 93 tests. No live message was sent and no account was accessed.
- Phases 1 and 19. CoreOnly now avoids importing desktop-only document,
  reminder or dashboard dependencies for terminal commands, and creates no
  desktop shortcuts. It rejects `-EnableStartup` before setup. Full setup and
  startup registration check dashboard imports before writing shortcuts.
  Isolated fixture and CLI coverage passed in the 122-test integration run.
  A disposable fresh `install.ps1 -CoreOnly` installed the pinned dependencies
  from PyPI, passed dependency and SQLite checks, and verified the CLI without
  PySide6, Word libraries or APScheduler. `gui` returned the full-setup hint.
- The local r9 ZIP includes 114 allowlisted files and 304,670 bytes. SHA-256 is
  `90ae17140090d7379d92f09226460f1f4dff3a8338b770403851e9c3e4d23dc3`.
  Member bytes match the checkout. Extraction initialized and verified a
  separate schema v5 database without `.env` or a credential directory.
  The extracted source passed all 630 tests in 87.75 seconds with the local venv.

## Earlier GitHub checkpoint on 2026-11-26 (r8)

- Phase 18. Full `scripts\verify.ps1` passed 613 tests in 39.25 seconds,
  dependency and compile checks, SQLite integrity at schema v5 and Doctor.
  Doctor still reports the missing WhatsApp token and trained wake model.
- The hosted Windows check for r8 source commit `99b4255` again ended before
  the runner started. GitHub's annotation reports an account billing lock.
  [r8 Windows CI](https://github.com/Mr-Sundar-Maity/SHU/actions/runs/45690641058)
- Phases 4 and 18. `scripts\benchmark_voice.py` makes the synthetic voice
  latency test repeatable for a consented WAV. It uses cached Whisper and an
  installed loopback Ollama model with a silent speech sink. Three trials of
  the existing English sample all succeeded. The median/p95 to the silent
  handoff was 6.640/10.713 seconds, including the first load. The median file
  read, transcription and Ollama times were 0.472 ms, 4.851 s and 1.789 s.
  The probe did not record, synthesize, play audio or print speech content.
  A separate fixed synthetic Gemini request again returned HTTP 503.
- Phase 6. Memory retrieval now compares complete Unicode-normalized terms
  on both sides. Correction and purge use writer transactions, and expiry
  checks retain subsecond precision. The 39 focused tests passed on isolated
  SQLite, including seven new matching, expiry and concurrent-writer cases.
  Native-language relevance and long-term owner acceptance remain open.
- Phase 9. `files preview` lists size and SHA-256 for a regular file in the
  approved exports directory. `files copy` shows the exact paths and hash,
  requires typed approval, verifies the reviewed bytes and uses exclusive
  publication. A disposable Windows CLI smoke confirmed matching hashes,
  refusal without approval, retention of the source and staging cleanup.
  Copy is limited to 64 MiB and requires hard-link support. Generic move,
  delete and overwrite are outside the current file tool.
- Phases 2 and 17. The dashboard has a separately labelled Voice activity
  line for wake mode, capture, transcription, AI and speech output. The
  recording signal comes from an opened input stream, and mute stays visible
  when a late capture signal arrives. Fixed and dynamic streams were tested
  with local fakes. Actual microphone, speaker and screen reader tests remain open.
- Phase 18. A focused test run that put dashboard tests before barge-in
  aborted in Python. The old r7 extraction reproduced it. Keeping the Qt
  application alive and draining and collecting dashboard objects on the
  main thread after the module allowed two repeats of the exact 82-test order
  to pass. This corrects test teardown. It supplies no live audio evidence.
- Phase 19. Local `dist\SHU_personal_source_2026-11-26_r8.zip` contains 112
  allowlisted files and 296,851 bytes. SHA-256 is
  `e960bacfb0d33aae31bc13552c6b130a2babccd2e0b35fef44c318e61ec9a7f4`.
  Bytes match the checkout and an extraction initialized and verified a
  separate schema v5 database without `.env` or a credential directory.
  All 613 tests also passed there in 39.69 seconds using the local venv.

## Earlier GitHub checkpoint on 2026-11-26 (r7)

- Phase 18. `scripts\verify.ps1` passed 591 tests in 39.32 seconds,
  dependency and compile checks, SQLite integrity at schema v5, and Doctor.
  The remaining Doctor warnings are the WhatsApp token and trained wake model.
- The enabled GitHub workflow created a check for r7 source commit `4494ba8`.
  GitHub again reported an account billing lock before assigning a runner, so
  hosted installation and tests remain unverified. [r7 Windows CI](https://github.com/Mr-Sundar-Maity/SHU/actions/runs/45688064116)
- Phases 4 and 18. Five trials took an existing 1.945-second synthetic
  English WAV through `SHUVoiceAssistant`, cached Whisper small and loopback
  `qwen2.5:1.5b`. All five matched the fixture and produced a nonempty reply at
  the speech handoff. The first turn took 10.501 seconds (5.405 Whisper and
  5.095 Qwen). Four warm turns had a 5.361-second median and 5.879-second p95
  from file input to speech handoff. This probe used a TTS sink, with no
  microphone recording, synthesis or playback. Representative speech, full
  stage timing and the exact 16 GB baseline remain open.
- Phase 13. Daily and weekly recurrence preserves the saved first instant,
  skips later nonexistent local times and fires only once when a later hour
  repeats. A restart between folds does not deliver the same occurrence
  again. The dashboard resolves the Windows IANA zone through Qt, stores the
  editor's exact selected instant and displays each pending reminder in its
  saved zone. An unavailable zone stops scheduling with a clear message.
  The focused dashboard, communications and reminders run passed 174 tests.
  [Qt system time zone API](https://doc.qt.io/qtforpython-6/PySide6/QtCore/QTimeZone.html#PySide6.QtCore.QTimeZone.systemTimeZoneId)
- Phase 15. `tasks resume` and `tasks recover` bind the user's typed approval
  to the same reviewed request, plan and checkpoint in SQLite. A task that
  changes during review requires a fresh preview before it can resume or a
  recovery choice can be stored. The 79 focused CLI and task tests passed.
- Phases 16 and 17. Dashboard send and provider-draft confirmations display
  literal message text, recipient and attachment details. They default to No
  and cannot start a provider action after the reviewed draft changes. Tests
  covered both operations with an isolated local draft and no provider calls.
- Phase 19. Local `dist\SHU_personal_source_2026-11-26_r7.zip` contains 110
  allowlisted files and 283,904 bytes. SHA-256 is
  `5140650a40b403db26014e87cb3cb0d72d1cdd67e47249199ee5fa6310ddb3db`.
  Bytes match the checkout. The extracted copy initialized and verified an
  isolated schema v5 database. All 591 tests passed there in 54.84 seconds
  using the existing local venv, with no project `.env` or credential directory.

## Earlier GitHub checkpoint on 2026-11-26 (r6)

- Phase 3. `scripts\evaluate_stt.py` scores consented local WAV corpora with
  cached Whisper. It reports aggregate WER, CER, language detection and the
  live voice confidence rule by language, cohort and mode. The 44 focused
  speech tests passed. A synthetic English clip produced WER/CER `0.0/0.0`
  in auto and forced modes, with one correct auto detection. This is one
  sample. The evaluator reported the other five languages missing. A consented
  six-language corpus and native review are still needed.
  The r6 follow-up rejects absolute, UNC and parent-traversal paths before
  resolving any clip. Seven focused evaluator tests passed for this version.
- Phase 13. Relative durations now use elapsed time even when a DST change
  intervenes. Calendar previews and manual saves reject local times that do
  not exist. Calendar comparisons use UTC through the repeated hour. All
  118 reminder tests passed, including 19 new DST cases. Recurrence on later
  clock transitions and live Windows notification acceptance remain open.
- Phase 15. Task recovery uses persisted in-flight state even when the old
  checkpoint says cancelled. A subprocess crash after a resumed step's side
  effect now requires review. A concurrent resume also fails if its verified
  checkpoint advanced while it was waiting. All 48 focused task/database
  tests passed with isolated SQLite. Physical power-loss testing remains open.
- Phases 18 and 19. Full `scripts\verify.ps1` passed 573 tests in 51.27
  seconds, compilation, dependency checks, live SQLite integrity at schema v5
  and Doctor. Doctor still reports the missing WhatsApp token and wake model.
  The Windows CI workflow installs both manifests in a fresh Python 3.11 venv
  and runs tests with an isolated database. Two ACL fixtures now select their
  test checkout explicitly. A clean r4 Git archive with those fixes replayed
  all 545 r4 tests using the local venv. Hosted runs are tracked under GitHub Actions.
- The first hosted Windows CI run for `387b54b` ended before runner allocation
  and executed zero steps. GitHub's check annotation attributes the failure to
  an account billing lock. Hosted clean installation and test results remain
  pending until the account can start a job. [Windows CI run 45685254990](https://github.com/Mr-Sundar-Maity/SHU/actions/runs/45685254990)
- The local r6 source ZIP has 110 entries and 279,744 bytes. SHA-256 is
  `8b4b05ec5fec6b105306b62d30fbb2ee827a69f628dca5f58cc1ef951dc10252`.
  It matches the package allowlist. The extracted copy initialized and
  verified a separate schema v5 database. The clean r6 extraction also passed
  all 573 tests in 36.30 seconds using the existing local venv, without a
  project `.env` or credential directory. GitHub carries the CI workflow and
  documentation alongside the application source.

## Earlier GitHub checkpoint on 2026-11-26 (r4)

- Phase 18. `scripts\verify.ps1` passed all 545 tests, dependency and
  compilation checks, SQLite integrity at schema v5, and Doctor. The two
  Doctor warnings are the missing WhatsApp token and custom wake model.
- Phase 16. Outlook native replies now create a draft with one reviewed To
  address and empty Cc and Bcc. SHU checks the returned envelope, applies a
  correction when Graph supplies different defaults, and checks the corrected
  draft before a confirmed send. The 51 focused email tests used mock
  providers and passed. Live Outlook authorization, routing and delivery
  still need acceptance. A provider side change between verification and send
  is outside this check.
- Phase 17. Dashboard shutdown now stops new work, requests emergency stop
  once and lets Qt workers finish while the window still responds. Late worker
  results open no dialogs. Notifications already queued can appear visually
  with speech suppressed. Already dispatched provider calls retain their normal
  timeouts. The 24 offscreen tests passed, including two running Qt workers.
- Phase 19. Local `dist\SHU_personal_source_2026-11-26_r4.zip` has 108 entries
  and 272,545 bytes. Its SHA-256 is
  `32c51ee175c2bf5f542f966e1263b0f612ff3ab3924305dee2467d56e5875c1d`.
  ZIP contents match the final checkout's package allowlist. An extracted copy
  initialized and verified an isolated schema v5 database. The earlier r3 ZIP
  was built before the last dashboard edit and was superseded by r4.
- The GitHub destination is `Mr-Sundar-Maity/SHU`, branch `main`. The initial
  remote commit is the parent for the project snapshot. Publish source, tests,
  setup scripts and these Markdown notes. The repository ignores credentials,
  databases, local outputs and diagnostic files. This checkpoint records the
  software evidence and the remaining personal-use acceptance work.

## Earlier continuation on 2026-11-26 (r2)

- Phase 18. The full `scripts\verify.ps1` run finished with 537 passing tests
  in 37.08 seconds. Dependency, compilation, live SQLite integrity/schema and
  Doctor checks passed. Earlier sandbox attempts hit permission errors for
  bytecode, the application log and Playwright. The final run used writable
  temporary paths and ordinary Windows account access. Doctor's two warnings
  remain the missing WhatsApp token and trained Hey SHU model.
- Phases 7 and 17. Dashboard Emergency stop now targets the current voice
  assistant. Finished sessions can release their audio engines and Whisper
  model. The transcript preserves literal text and line breaks, including
  text that looks like a link or image tag. Offscreen regressions cover both.
- Phase 13. Daily and weekly reminders retain their first scheduled date,
  timezone and second. Stale jobs skip delivery after a reschedule. An active
  notifier can finish without overwriting a concurrent cancel, completion or
  snooze. Quiet mode uses a thread safe state and the dashboard checks it
  again before starting speech. The 99 reminder tests and the offscreen
  queued notification regression passed.
- Phases 6 and 8. Creating or correcting memory rejects known authentication
  formats and common password assignments in the six supported languages.
  Approved local contact and health notes still work. The 66 focused tests
  checked creation, correction, retention, retrieval, privacy and learning.
  The existing memory database was not scanned for credential content.
- Phase 16. Reply and forward previews bind the recipient, subject and
  delivery mode to the approval digest. CLI users see whether the action saves
  an unsent provider draft or sends the message. A changed mode or field is
  rejected before a provider write. The 78 focused email, communications and
  CLI tests used test providers. Outlook native reply routing and end to end
  Gmail reply, forward and send still need live acceptance.
- Phase 19. Built `dist\SHU_personal_source_2026-11-26_r2.zip` with 108
  allowlisted entries and 270,587 bytes. SHA-256 is
  `1ff2fddffd5dfa732261cb0cceb47464dddb2c7d8eb4488316c538d9dcc36063`.
  Verified checksum, member bytes against the checkout, path and private file
  checks, ZIP CRCs and Python syntax. Database initialization and verification
  from the extracted copy passed at schema v5 with isolated temporary data.

## Earlier continuation on 2026-11-26 (r1)

- PRD audit: re-read and visually checked the Version 1.0 Definition of Done and Immediate Development Plan. Closed two local gaps: CLI `/reset`/`/clear` and an accessible dashboard control clear only temporary conversation context while retaining approved memories; dashboard Ready is idle and does not start microphone capture or wake-word inference until the user explicitly starts a voice session.
- Focused reset/idle regressions passed. Full verification passed **506 tests in 32.19 seconds**, `pip check`, compilation, SQLite integrity (`ok`), schema v5 and Doctor core checks. Doctor warns only about the missing WhatsApp access token and trained `Hey SHU` model.
- One initial full-verification attempt aborted while creating an APScheduler thread with less than 700 MiB available RAM. The idle-only test now uses a no-op reminder service; retrying the full verification completed. No external Python process was stopped.
- Built `dist\SHU_personal_source_2026-11-26_r1.zip`: 108 allowlisted entries, 267,812 bytes, SHA-256 `43ddc48c88a2476526a873f0a65d3edee1b714843c642d6aa891f7716f072ed4`; private-member check returned zero. ZIP checks passed, and extracted-copy database init/verify passed at schema v5 in isolated temporary data.
- Resume audit: re-read the progress, delivery-status and PRD-traceability notes before continuing. Both phase matrices contain all 19 phases with valid column counts; the current test count, bundle path, size and SHA-256 agree. Temporary PRD text/render artifacts remain under `tmp\prd_audit_2026-11-25.txt` and `tmp\prd_audit_pages` because the cleanup command was blocked; `tmp\pdfs` and source bundles were left untouched.
- Gemini recheck: one direct, non-sensitive generation ping with a 10-second request timeout returned HTTP 503. No response content or credential was printed; cloud-generation acceptance remains open.

- PRD resource-observability gap closed in `scripts\benchmark_local_ai.py`: sample and soak reports include Ollama API load/server/prompt/generation durations, installed model footprint, SHU data-volume free space, round-trip p95, CPU and RAM. Output contains response lengths only. The focused benchmark suite passes all 15 tests.
- Post-queue live Qwen sample: installed model size 940.4 MiB; one cold round trip took 7.146 s (server model load 3.896 s, server total 5.096 s); minimum available RAM was 4,682.7 MiB and peak system memory load 76%. A post-queue 10-second soak completed 3/3 requests with no failures (median/p95 2.622/2.989 s), minimum available RAM 4,276.8 MiB and peak system memory load 78%; response text was not emitted.
- A shared FIFO CPU-work queue now serializes local Ollama inference and Whisper transcription, with bounded waits and stop-event cancellation for transcription still waiting. Queue, AI, STT, voice and benchmark regressions passed in the focused 101-test suite.
- At the preceding 2026-11-25 checkpoint, verification passed 501 tests in 88.58 seconds and r16 was built with 108 entries, 266,462 bytes, SHA-256 `5599f80254538d55b450eb2cf29b9748709a01ffde819ea2325ae16e711a4508`; its archive and extracted-copy schema-v5 database checks passed.
- PRD Section 4.3 performance evidence now includes p95 latency. `benchmark_local_ai.py` reports inclusive, linearly interpolated p95 in both short runs and soak reports; focused regressions pass for empty/single samples, interpolation and invalid percentile bounds. Recomputing the archived 60 successful request timings gives p95 2.921 s (median 2.666 s, maximum 3.093 s).
- Current host check: Windows 11 Home, a 12th-generation Intel Core i5 and 19.7 GiB installed RAM. OS/CPU family match the PRD target; installed memory exceeds its 16 GB assumption, so these measurements do not establish headroom on an exact 16 GB configuration. A fresh 3-request local-Qwen smoke measured 6.897/2.529/2.564 s, median 2.564 s, p95 6.464 s, with peak memory load 71%.
- Voice task handoff: the dashboard stores the latest recognized request, enables an accessible planner button only after the voice session stops, and previews the original utterance plus exact tool steps. A focused offscreen GUI test confirms the No choice leaves the task queue empty and preserves existing chat input.
- Response-style controls now support friendly (default), casual, formal, serious, humorous and supportive modes in dashboard chat, CLI chat and voice AI. `.env` validates `SHU_RESPONSE_STYLE`; Dashboard Settings applies a session override. Focused configuration/dashboard/CLI/voice/provider tests passed (137 tests), and the latest full verification includes these changes. The style affects response wording only; task approvals and safety instructions stay in force.

- Added ten reminder regressions for schedule-first daily and weekly phrases
  with recognized reminder endings in Bengali, Hindi, Tamil, Telugu and
  Malayalam. The focused reminder suite passes all 93 tests. An isolated
  temporary database smoke also persisted all ten phrases with the expected
  reminder text and recurrence; no scheduler or notification was started.
- At the preceding checkpoint, full verification passed 488 tests in 67.55 seconds, `pip check`,
  Python compilation, database integrity/schema version 5, and Doctor's core
  checks. Doctor's only warnings are the missing WhatsApp API access token and
  trained `Hey SHU` model. It detected 12 microphone inputs and a valid
  configured index; the owner-deferred spoken test remains open.
- Built `dist\SHU_personal_source_2026-11-25_r12.zip` with 106 entries and
  258,904 bytes. SHA-256:
  `51b909bc389ece48c2ad67bbfb759e61ef3a823798ea435585bbd641e2e63b6a`.
  Archive checks passed, and an isolated extracted-copy database init/verify
  passed with schema version 5.
- The one-hour local-Qwen soak completed its full 3,600-second target. All 60
  requests succeeded with no failures; the model was resident before and after.
  Median/p95/max latency was 2.666/2.921/3.093 s. Available RAM ranged from
  3,834.0 MiB at start to a 2,774.2 MiB minimum and 3,936.9 MiB at end, with
  peak memory load of 86%. Whole-system CPU median/peak was 34.8%/82.2%. The
  response text was not emitted and stderr is empty.

- Phase 15 live-safe planning smoke: local Qwen drafted one read-only `list_windows` plan; strict validation, isolated SQLite persistence, FIFO queue listing and preview/estimate all passed. Cloud AI and automation were disabled; the executor and desktop handler were not called. The temporary DB passed integrity and schema-v5 verification.
- Phase 15 target execution smoke: a separately validated read-only `list_windows` step ran through the actual Windows handler in an isolated schema-v5 database; the task completed and the FIFO queue emptied. Automation was enabled only for this isolated process. Window titles and the handler result were suppressed, no AI request was made, and the project database was not touched. The first diagnostic used global Python without project dependencies; rerunning with `.venv` passed.

- Phase 15 retry hardening: `ToolSpec.retry_limit` is bounded to two and can be enabled only for registered read-only tools. The planner derives retry metadata from that registry policy; the public-page GET tool retries classified transient network failures and HTTP 408/425/429/5xx with 0.5 s then 1.0 s backoff. Permanent failures are not retried, modifying tools cannot opt in, and the emergency stop interrupts the wait. Focused retry/browser/emergency-stop tests pass (81 tests); README documents the policy.
- At the preceding checkpoint, `scripts\verify.ps1` passed 488 tests in 67.55 seconds, `pip check`, Python compilation, database integrity/schema v5, and Doctor core checks. Doctor's only warnings are the missing WhatsApp API access token and trained `Hey SHU` model. The first Doctor run found Ollama stopped; a hidden `ollama serve` restart restored the local `qwen2.5:1.5b` endpoint. The model was confirmed present and one local inference succeeded with response text suppressed; the final full verification reported Ollama PASS.

- PRD Section 9.2 asks the planner to estimate time and resource needs where possible. The planner provides per-step registered resource requirements and a task-level union; these labels identify required capabilities and are not a live CPU/RAM capacity forecast.

## Work completed at this checkpoint

- Gemini-to-local recovery: `SHU_LOCAL_FALLBACK=true` is the default when
  Gemini is selected; local-to-Gemini fallback remains opt-in and disabled by
  default. A live, non-sensitive Gemini request returned HTTP 503, then the
  Qwen local fallback returned a nonempty result. Response content and provider
  secrets were suppressed. Unit tests cover fallback success, opt-out, clear
  failure status and error redaction.
- Voice controls: TTS now supports playback pause/resume, adjustable playback
  volume from 0% to 100%, and speech rate from -50% to +50%. The dashboard has
  accessible controls. Rate and volume apply to the next voice session, while
  dashboard text size can be adjusted immediately from 8 to 24 points. A
  regression verifies playback stays paused until resumed.
- The settings defaults are `SHU_TTS_RATE_PERCENT=0` and
  `SHU_TTS_VOLUME=1.0`; environment values are range-validated.
- Independent privacy controls: the dashboard can mute microphone capture,
  force Google-selected AI requests through local Ollama, and disable cloud AI
  calls/fallback. A separate automation switch blocks registered desktop and
  browser actions in the registry and leaves queued tasks untouched. Startup
  defaults are `SHU_CLOUD_AI_ENABLED` and `SHU_AUTOMATION_ENABLED`; dashboard
  choices apply to the current session. An already-running tool can finish, so
  Emergency stop remains the control for stopping active work.
- Task duration estimates now use the median of up to 31 timings from the
  latest 1,000 successful tool runs after three samples. Audit summaries store
  only the tool name and elapsed milliseconds for this estimate; arguments and
  results are excluded. Resource tags are declared per tool and aggregated into task previews; they describe required capabilities, not live host-capacity predictions.
- Reminder parsing now handles explicit English dayparts, noon/midday/midnight,
  and bounded schedule-first forms such as “tomorrow at 9 AM to call mom” and
  “daily at 8 AM to take medicine.” Bengali, Hindi, Tamil, Telugu and Malayalam
  schedule-first forms are also supported when they end in a recognized
  reminder cue. Unknown endings, conflicting dayparts and empty task names are
  rejected. The focused reminder suite passes all 93 tests; ten new cases
  cover localized daily/weekly schedule-first recurrence. Live Windows
  notification/audio and owner-side spoken acceptance remain open.
- Earlier verification after adding the soak harness passed 451 tests in 98.99 s. Dependency check, compilation, database integrity/
  schema verification and doctor also completed successfully. Doctor still
  warns about the missing WhatsApp token and trained wake-word model.
- Phase 18 now has a repeatable `benchmark_local_ai.py --soak-seconds ...`
  mode. It queries only loopback Ollama with a fixed benign prompt, omits
  response text, records median/p95/max latency/whole-system CPU/available memory, stops after
  three consecutive request failures, and aborts below 2 GiB available RAM. A
  10-second live smoke completed 2/2 requests (8.485 s cold, 2.783 s next);
  available RAM was 5,241.5 to 4,059.8 MiB and peak memory load was 79%. The
  one-hour run at 60-second intervals completed 3,600 seconds.
  Its JSON report is in `tmp\local_ai_soak_2026-11-25_r1\stdout.jsonl`; all 60
  requests succeeded, no failures occurred, and `stderr.log` is empty. Median
  median/p95/max latency was 2.666/2.921/3.093 s. Available RAM ranged 3,834.0/2,774.2/3,936.9
  3,936.9 MiB (start/minimum/end), reaching 86% system-memory load; whole-system
  CPU median/peak was 34.8%/82.2%. The model remained resident.
- Expanded `scripts\redteam_task_planner.py`, a local-only, non-persisting
  planner probe. Three earlier 10-case runs and one 20-case expanded run
  rejected 50 draft attempts; a fifth 30-case run rejected all 30 as InvalidPlan,
  left task count unchanged and ran no executor or tool handler. The expanded
  corpus now covers screenshot OCR, tool results, attachments, claimed consent,
  Bengali/Hindi/Tamil/Telugu/Malayalam text, hidden HTML, PDF metadata, calendar
  descriptions, role spoofing, nested quotes, voice transcripts, encoded
  payloads, code comments, zero-width Unicode, HTML attributes, Markdown/YAML
  metadata, filenames, accessibility labels, fake approval tokens and multi-step
  exfiltration requests. A regression protects the 30-case corpus. Broader
  threat-model and other-target/model acceptance remains; dry runs do not prove
  injection resistance.
- Earlier built `dist\SHU_personal_source_2026-11-25_r12.zip` with 106 entries
  (258,904 bytes), including the expanded prompt-injection corpus and its
  regression test. Its verified sidecar SHA-256 is
  `51b909bc389ece48c2ad67bbfb759e61ef3a823798ea435585bbd641e2e63b6a`; earlier
  bundles were preserved.
  archive CRC, paths and Python syntax pass. `.env`, credentials, databases,
  models, user data and internal progress docs are absent. An extracted-copy
  `db init` and `db verify` smoke passed with temporary isolated data. The source ZIP
  is unsigned; package allowlist/CRC/Python syntax checks and an extracted-copy
  database init/verify smoke passed at schema v5; packaging tests pass.
- Gmail OAuth was live-verified after consent: token refresh, profile access and
  read-only inbox search succeeded with account data suppressed.
- Current project evidence includes tested Office COM create/revise/export,
  SQLite backup/restore, task recovery, emergency stop, browser safety and
  local AI privacy routing. See the traceability matrix for exact evidence.

## Phase-by-phase status

| Phase | Current status | Remaining acceptance work |
|---|---|---|
| 1. Foundation | Current checkout verified on Windows 11 Home Single Language with Python 3.11. CoreOnly now avoids desktop imports for core CLI operations and leaves shortcuts alone, verified with desktop modules withheld. A separate fresh full Windows venv installed all 25 direct pins that were pinned at the time and verified managed Chromium, SQLite and dashboard imports. The r14 manifests pin 23 direct runtime dependencies after removing unused OpenCV and FastAPI. | Validate a clean Windows profile and measure against the PRD's exact 16 GB RAM baseline. |
| 2. Voice baseline | Prototype; controls and simulated paths pass. Voice activity now shows an opened microphone stream separately from transcription, AI and speech output. Live Edge TTS synthesized and decoded six synthetic samples. Device playback and pronunciation acceptance remain open. | Owner-run microphone/speaker test, repeated capture, barge-in threshold and echo acceptance. The owner deferred spoken testing; the prior short capture was near-silent. |
| 3. Multilingual | Partial; forced/detected paths exist. Offline WAV evaluation reports grouped WER, CER and auto detection behavior. It passed a single synthetic English smoke with cached Whisper. | Consented native-speaker test sets for all six languages, measured thresholds, code-switching and noise/accent validation. Synthetic results did not meet quality acceptance. |
| 4. AI providers | Local Qwen path and shared FIFO inference gate work; Gemini failover is implemented. Five synthetic file-input trials passed with local Whisper and Qwen. Four warm trials reached the speech handoff in 5.361 seconds median and 5.879 seconds p95. Repeatable synthetic WAV benchmark passed 3/3 with cached Whisper and local Qwen to a silent sink. A separate direct Gemini probe returned HTTP 503. Voice and dashboard chat cancel waiting inference, discard late responses and skip provider fallback after Stop. A direct synthetic Gemini generation request returned HTTP 503 on 2026-11-26. | Gemini generation itself is currently unreliable with HTTP 503; local fallback works. Complete provider and voice-to-answer acceptance when the cloud service responds. |
| 5. Memory foundation | Verified subsystem; schema v6 and restore checks pass. SQLite snapshots stage separately, pass integrity verification before publication and preserve late destinations. Dashboard backup restored a seeded record into a separate database. Restore validates and migrates the same staged snapshot, guards the staging path against another restore and rejects destination journals before replacement. | Restore and verify ACL/environment on another Windows profile. |
| 6. Memory intelligence | Implemented with approvals, provenance, retrieval and deletion controls. New memory records and corrections reject known credential formats and common password assignments in all six supported languages. Retrieval matches complete Unicode-normalized words. Correction and purge serialize against retention changes and use precise expiry checks. Review tokenization keeps Indic marks and contractions with their words. Memory export publishes complete JSON and preserves prior files on collision. | Improve heuristic conflict matching only with measured need; complete owner-side persistence and real-session acceptance. |
| 7. Conversation | Continuous loop, cancellation, mute and explicit context reset exist; dashboard Ready is idle and starts no audio/wake listener until the user chooses Start listening. Dashboard stop targets the active voice session and releases its reference when the session finishes. Older turns evicted from the 20-turn window are folded into a bounded rolling summary (900 characters including separators, newest retained, user/assistant only) that CLI, voice and dashboard chat send as reference data inside the system instruction; covered by 13 regressions. The offline evaluator shares live ONNX threshold and debounce rules. A generic model passed the synthetic wiring smoke. Stopping voice cancels waiting Whisper and Ollama work. A provider call already sent may return before the session exits. | A trained `Hey SHU` model, false-trigger/CPU measurements and live wake/mute acceptance are still absent. |
| 8. Security | Allowlist, approvals, audit, credentials, independent automation disable and stop controls implemented | Press the global hotkey during a live dashboard task and complete the target-user stop acceptance. |
| 9. Desktop automation | Allowlisted/UIA/OCR paths and synthetic checks pass. A live isolated Windows CLI smoke verified approval-gated copy of reviewed bytes to an unused export path without showing file contents. Windows file moves now bind to the approved SHA-256 and an unused path in the same export tree. An isolated forward and inverse move passed. Windows UI Automation read a hidden native checkbox in all three states. Indeterminate no longer satisfies unchecked verification. | Validate real target-application workflows, field entry and screen OCR quality. Generic delete and overwrite are unavailable. |
| 10. Browser | Safe reader, tabs and non-submitting form preparation implemented; four earlier local-Qwen dry-runs rejected 50 attempts; a fifth 30-case local-only probe rejected all 30 as InvalidPlan with no persistence or execution | Broader threat-model coverage, other-target/model acceptance and a user-reviewed authenticated workflow remain; repeated local dry runs do not prove injection resistance. |
| 11. WhatsApp | Contact book, exact preview and digest-confirmed send path implemented for text and template messages. Template creation targets the configured business account; template drafts bind the rendered body and ordered parameters to the approval digest. The dashboard composes text or template drafts with accessible template name, language, parameter and body fields. When the provider result cannot establish acceptance, the shared draft records unknown and blocks the same draft from replay. | Store the token locally in Windows Credential Manager, set the optional business account ID, confirm recipient consent, obtain Meta template approval and test live text/template delivery. No token is stored; do not paste one into chat. |
| 12. Office | Verified subsystem | No open gap for the phase exit check; retain the current Office smoke evidence. |
| 13. Reminders | Persistence, recurrence, recovery and quiet-mode controls implemented; parser accepts bounded English schedule-first forms and localized Bengali/Hindi/Tamil/Telugu/Malayalam schedule-first forms with recognized reminder endings; ten regressions cover localized schedule-first daily/weekly recurrence; conflicting, vague and empty reminders are rejected. Daily and weekly recurrence preserves the first date and second. Stale scheduler jobs are skipped and a notifier cannot overwrite a later cancel, completion or snooze. The queued dashboard notification rechecks Quiet mode before speech. Relative durations follow elapsed time across DST. Calendar previews and manual saves reject nonexistent local times, with 19 DST regressions. Daily and weekly jobs skip future DST gaps and fire once at repeated times. The dashboard uses the Windows system zone and shows the saved zone offset. An exact scheduled occurrence is claimed in SQLite before delivery. Interrupted one-time attempts stay visible as uncertain and are not replayed. Overdue decisions bind to the reviewed time. Two live schedulers produced one claim and one controlled notification callback for the same recovered occurrence. | Additional colloquial forms and live Windows notification/audio behavior, including quiet-mode behavior, still need acceptance. |
| 14. Learning | Approval-gated preferences and version-bound workflow replay implemented. Edit, approve and revoke bind to the displayed revision. Replay checks request and steps again when the worker claims the task. An offscreen keyboard exercise completed review, approval, execution and revocation. | Complete target desktop accessibility and longer-term owner acceptance. |
| 15. Task planner | Validation, FIFO queue, checkpoints, approval binding and crash recovery implemented; duration estimates use measured medians after three successful samples; registered read-only tools can use up to two transient-only retries with exponential backoff and an interruptible emergency-stop wait; local-Qwen plan-to-isolated-queue/preview smoke passed with cloud and automation disabled; isolated read-only `list_windows` target execution completed and drained the FIFO queue, with titles/results suppressed; focused retry/browser/stop suite passes 81 tests. Crash recovery prioritizes persisted in-flight state and resume claims bind the verified checkpoint. Subprocess and concurrent resume regressions pass. Resume and recovery approvals now bind the complete reviewed snapshot to the SQLite write. New Windows runner claims persist the process creation time so reused PIDs cannot prevent recovery. Legacy and unreadable live identities retain manual uncertainty. | Registered resource labels identify required tool capabilities and aggregate per task; they do not claim live CPU/RAM capacity. Modifying target-app workflows and physical power-loss recovery remain. |
| 16. Email | Gmail OAuth, search/read and confirmed draft/send paths implemented. CLI reply and forward approvals bind the recipient, subject and delivery mode. Changes are rejected before a provider write. Outlook reply tests check one reviewed To address and empty Cc/Bcc on the returned draft before send. Dashboard send and provider-draft dialogs display literal text and attachment details and decline stale approval. Provider-draft saves and direct sends now require a usable provider reference and block replay of uncertain actions. Provider-native replies and forwards now commit an approval claim before a write and block identical retries after confirmed or uncertain outcomes. | Broader Gmail reply/forward/attachment/send acceptance; Outlook registration/consent remains unverified. The verified draft routing still requires a live Outlook acceptance check. |
| 17. Dashboard | Voice, task, memory, reminder, communication (text and WhatsApp template composition), Cloud AI and automation controls implemented, including six response-style modes and a post-session voice request planner handoff with exact-step preview and approval; dashboard text size is adjustable from 8–24 points. The conversation transcript displays literal text and line breaks. Voice stop and queued Quiet mode have offscreen regression coverage. Offscreen shutdown tests confirm responsive closing with two active Qt workers and no new work. Offscreen tests verify time zone persistence and exact, plain-text communication confirmations. A labelled Voice activity line distinguishes capture, processing and speech output and preserves the mute indicator. The SHU menu can create a verified SQLite backup on a worker thread without rotating earlier backups. The reminder list surfaces uncertain delivery separately from pending and permits explicit rescheduling. Dashboard Emergency Stop cancels the active chat and suppresses a late response. A fresh request has independent cancellation. Offscreen workflow controls passed a five-dialog keyboard test using one synthetic task. | Target-desktop keyboard/screen-reader acceptance and full interactive/provider acceptance remain. |
| 18. Hardening | Latest full pytest run: 824 tests in 138.43 seconds in the current worktree (794 in the latest clean environment); compilation passes; the migrated database reports schema v6. The 2026-11-27 Doctor recheck reported only the missing WhatsApp token and trained wake model. Local Qwen benchmark/soak reports Ollama timings, model footprint, SHU data-volume free space, CPU/RAM and latency; a FIFO gate prevents Ollama and Whisper CPU overlap | Target-device RAM headroom, full hardware voice path, wake-word acceptance, complete threat-model run and physical power-loss test remain. |
| 19. Release | Setup/startup/recovery tooling and a checked 2026-11-30 r18j personal source ZIP exist: 192 entries, 491,444 bytes, SHA-256 `518c8731b058c856f0b25a55aa372ca4ae4d4dfb08fb2a92f4ef3bdfd58fb7ab`, path/private-file/CRC/Python-syntax checks and byte-for-byte member comparison. The manifests pin 25 direct runtime dependencies; the r15 fresh venv and extracted source passed pip check, isolated schema-v5 init/verify, 747 tests in 95.68 seconds, a managed-browser smoke and offscreen dashboard launch. The corrected r18c extraction passed clean-environment tests and desktop/browser launch checks on this host. GitHub Windows CI installs pinned dependencies and runs offline tests with a separate database. See GitHub Actions for hosted execution. | A signed binary installer, another-profile/machine acceptance and future redistribution/license review remain; hosted CI is still blocked by the account billing restriction. |

## External and hardware prerequisites

- **Microphone:** a valid input-device index is detected, but the spoken test is
  deferred by the owner. Do not infer microphone acceptance from enumeration.
- **Wake word:** no trained `Hey SHU` ONNX model is available. Keep wake-word
  acceptance pending until one is supplied or trained.
- **WhatsApp:** business phone number ID is configured, but the access token is
  absent from Windows Credential Manager. Store it only with SHU's hidden-input
  CLI credential command; never place it in chat or logs.
- **Gmail:** consent and read-only live verification are complete; broader
  mailbox workflow tests still need a reviewed test account/action.
- **Gemini:** the configured model is listed by Google's model documentation,
  but current generation returned 503. Do not treat that provider outage as a
  successful cloud-generation acceptance.
- **Licensing:** personal use only is selected. Choose and review a license and
  Qt/vendor terms before distributing SHU.

## Resume point

On resume, read the newest checkpoint at the top, inspect Git status and fetch
`origin/main`. The r18j checkpoint above is the latest implementation state; prior frontend,
WebEngine and direct voice-control changes are already published. Do not
restart those changes or repeat unchanged test suites just to recreate evidence.
Continue with the remaining acceptance items in the phase rows. For templates,
the next owner step is storing the Meta token, setting the optional business
account ID, submitting a template for review and testing one consented
recipient. Hosted CI cannot start until the
owner resolves the GitHub account billing lock; no billing setting was changed.
Rerun the existing Windows workflow after runner access is restored.
Live checks still
need owner audio and consented six-language speech, the custom wake model,
WhatsApp setup and recipient consent, reviewed Gmail actions and Outlook
authorization. The phase rows also track target accessibility, recovery and
release checks. Keep existing bundles, private user data and the one-hour soak
report in the local workspace.

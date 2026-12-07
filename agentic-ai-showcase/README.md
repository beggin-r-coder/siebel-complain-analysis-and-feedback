# Agentic AI — Intelligent Enterprise Enquiry Processing

An interactive, cinematic web presentation of a **proposed** architecture for automating CardOne enquiry
investigation on Oracle Siebel CRM. The backend it describes uses Java 21, Spring Boot and Spring AI.

> **Architecture Proposal · Simulated Demonstration · Synthetic Data**
>
> Everything you see is simulated in the browser. The page never connects to SBI Card, TCS, Siebel or any
> other real system. Every customer, account, transaction, document, metric and timing is synthetic and
> generated deterministically. No figure on screen is a production result or a real operational statistic.

## Running it

No installation, build step, server or network connection is needed.

| File | Use |
|---|---|
| `index.html` + `styles.css` + `app.js` | The editable source. Open `index.html` directly from disk (`file://`). |
| `presentation.html` | A single self-contained file with the CSS and JS inlined. Use it for e-mail, USB or kiosk sharing. |

- **Browsers:** current Chrome or Edge.
- **Responsive layout:**
  - **Desktop and landscape windows:** the slide canvas adapts its shape to the window (from about 4:3 to 21:9) and scales to fit, so there is no letterboxing. Tuned for 1920×1080 and 1366×768.
  - **Phones, portrait tablets and windows under 900 px wide:** each scene becomes a native-size, vertically scrolling page with single-column panels. Wide diagrams scroll sideways at a readable size.
- **Fonts:** system fonts only, so no web fonts are downloaded.

## Controls

| Key | Action |
|---|---|
| `→` / `Space` / `PageDown` | Next scene |
| `←` / `PageUp` | Previous scene |
| `Home` | First scene |
| `F` | Fullscreen |
| `N` | Presenter notes (what to say, key points, demo hints) |
| `Q` | Hidden technical Q&A (25 questions, searchable) |
| `M` | Scene menu |
| `A` | Autoplay |
| `P` | Pause / resume every animation and simulation |
| `D` | Jump to the live demo |
| `Esc` | Close an overlay / exit fullscreen |
| `Shift` + `R` | **Panic reset:** stops every simulation, clears metrics, audit records and checkpoints, and replays the current scene from a clean state (`Home` returns to scene 1) |

The bottom bar has buttons for all of these, plus restart, a progress bar and an autoplay speed selector.
The chrome dims automatically when the mouse is idle.

**Modes** (top right):

- **Present** — all 18 scenes.
- **5-min** — the compact path: Opening → Architecture → Engine → Live Demo → Security → Delivery → Stack → Closing.
- **Live Demo** — jumps straight to the command centre.

Deep links work: `index.html#scene-8` opens the live demo.

## Scenes

| # | Scene | Interactive elements |
|---|---|---|
| 1 | Opening | Animated title and objective |
| 2 | Customer Support Today | **Transform Workflow:** manual steps collapse into an automated pipeline |
| 3 | What Makes It Agentic? | Fixed rules vs a goal-directed, bounded investigation loop |
| 4 | High-Level Architecture | 18 clickable components, Flow / Security / Data views, **Trace Request** |
| 5 | Technology Stack | Initial PoC vs Enterprise Evolution toggle |
| 6 | Security Gateway | Tokenization, token vault, **unauthorized access** toggle, API response sanitization |
| 7 | Core Agentic AI Engine | Bounded loop with replanning and budget exhaustion |
| 8 | Live Investigation Demo | Scenarios A–E plus a custom enquiry; step / pause / speed; inspector tabs |
| 9 | Controlled Tool Calling | Structured proposals checked against 5 gate checks (scope, SQL, schema, valid…) |
| 10 | RAG & Enterprise Knowledge | Chunking, similarity retrieval, document metadata |
| 11 | Runtime Memory & Persistent State | State machine, checkpoints, **worker crash** and recovery |
| 12 | Response Generation & Validation | Claim-to-evidence mapping, **inject unsupported claim** (optionally forced failure → manual review) |
| 13 | Reliable Delivery & FYI SR | Transactional outbox, idempotency keys, **partial failure** recovery without a duplicate e-mail |
| 14 | Parallel Workers & Scalability | Atomic claims, **duplicate claim** attempt, **API outage** with retries and circuit breaker |
| 15 | Enterprise Observability | Metrics, trace waterfall, audit; runs a simulated batch of A–E |
| 16 | Safe Deployment Strategy | Six phases and a shadow-mode comparison |
| 17 | Design Principles | Six governing statements |
| 18 | Closing | Summary and jump points |

### Demo scenarios (scene 8)

| ID | Enquiry | Expected simulated outcome |
|---|---|---|
| A | Payment not reflected | Evidence gathered, validated response, e-mail and FYI SR |
| B | Annual fee waiver | Rule evaluated with spend exclusions, validated response |
| C | Multi-intent enquiry | One consolidated e-mail and two SRs |
| D | Insufficient evidence | Budget exhausted → routed to manual review, no e-mail |
| E | Out-of-scope account | Denied by the Action Policy Gate **before** any tool executes; security audit event |

A custom enquiry box classifies free text against the same synthetic intents. The text is shown with
`textContent` only and is never inserted as HTML.

## Code structure (`app.js`)

`app.js` is one strict-mode IIFE with no dependencies. It contains:

- **Runtime**
  - `Clock` — a single `requestAnimationFrame` clock with speed and pause.
  - `Scope` — owns every timer, listener and animation for a scene. Navigating cancels the scope, so nothing from a previous scene can still fire.
  - `Player` — replays a precomputed event timeline with start, pause, step and rate.
  - `EventBus` and `Anim` (reveals, path drawing, packets, counters, typing).
- **Simulation domain**
  - Data: `SyntheticEnterpriseStore`, `KnowledgeBaseSimulator`.
  - Security and validation: `DataProtection`, `ActionPolicyGate`, `ResponseValidator`.
  - Execution: `ToolRegistry`, `ToolExecutor`, `BudgetManager`.
  - Reasoning: `IntentClassifierSimulator`, `EvidenceEvaluator`, `BusinessRules`, `ResponseGenerator`.
  - Records and state: `AuditLogger`, `MetricsCollector`, `PersistentStateManager` (localStorage with an in-memory fallback, synthetic data only).
  - Downstream systems: `EmailDeliverySimulator`, `ServiceRequestSimulator`, `InteractionQueue`.
  - `AgentOrchestrator.plan(scenario)` produces the full deterministic event timeline for a scenario.
- **Presentation**
  - `SCENES` — 18 scene definitions with render functions and presenter notes.
  - `Presenter` — navigation, modes, overlays, autoplay and panic reset.
  - `QA` — the Q&A overlay.

`window.AgenticDemo` exposes a frozen handle to these modules for inspection in DevTools.

### Engineering constraints honoured

- No frameworks, CDNs, external fonts or network requests. Works offline from `file://`.
- No `eval` and no dynamic code. User input never reaches `innerHTML`.
- The page shows decision summaries and evidence references. It never shows invented model chain-of-thought.
- `prefers-reduced-motion` is respected: animations are replaced with instant state changes.

### Motion effects

All effects are pure CSS or canvas, stop with `P` (pause), and switch off under reduced motion.

- **Opening:** sparks orbit the agent core, the core tilts in 3D with the pointer, and a sheen runs across the title.
- **Background:** drifting aurora light, pointer depth parallax on the network, and occasional pulse ripples.
- **Scene changes:** a light band sweeps across the screen and the scene title shines.
- **Interaction:** cards and diagram nodes carry a pointer-following spotlight, buttons ripple on click, and primary buttons have a travelling beam border.
- **Diagrams:** highlighted connections flow in the direction of travel, and the current progress segment shimmers.

## Rebuilding `presentation.html`

After editing the source files, regenerate the single-file version:

```bash
node build-standalone.js
```

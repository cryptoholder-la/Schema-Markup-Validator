# Schema Markup Validator & Taylor AI Agent Factory

This project combines a **Schema.org structured data validator** with a **Taylor AI Agent Factory** and an **Investigation Room** for interactive, AI-assisted analysis — all running directly in the browser and backed by Websim’s realtime data layer.

---

## 1. Features

### Schema Markup Validator
- Validate **JSON-LD** and **HTML with embedded JSON-LD**.
- Support for common Schema.org types (`Article`, `Product`, `Event`, `Person`, `Organization`, `JobPosting`, etc.) plus custom **A2AProtocol** and **MPCProtocol** types.
- Required vs. recommended field checks (powered by `data/validation_rules.js`).
- Auto-detection of `@graph` and single-object schemas.
- **Per-item Auto-Fix**:
  - Adds sensible defaults for supported protocol types (e.g. `A2AProtocol`, `MPCProtocol`).
  - Rebuilds the `@graph` and updates the displayed JSON-LD.
  - Persists fixes via `websim.upload` without forcing downloads.
- **Auto-Fix All**:
  - Iterates over all detected items and applies default-based fixes.
  - Updates the code viewer and persists the fully auto-fixed schema.
- **Save** button:
  - Persists whatever is currently in the “Detected Structure” panel, using `websim.upload`.
  - Allows you to snapshot manually edited or auto-fixed schemas.
- Built-in **example snippets** (see `data/schema_examples.js`) to quickly load different JSON-LD patterns.

### Taylor AI Agent Factory
- Visual workbench to **construct AI agents** by:
  - Naming the agent and describing its core objective.
  - Selecting from a **Function Stack** of abilities (see `data/agent_abilities.js`).
- Each ability injects a focused **system prompt** (e.g. `schema_expert`, `code_expert`, `sql_expert`, `api_designer`, `mpc_security`, `market_analyst`, etc.).
- Uses **cached code and knowledge** from:
  - `data/cached_resources.js` (100+ JavaScript patterns, SQL snippets, docs links, CDN URLs).
  - Agents are instructed to use cached snippets before calling the LLM when possible.
- **Avatar generation** via `websim.imageGen`:
  - Auto-creates a unique agent avatar based on the agent name and description.
- **Realtime marketplace**:
  - Agents are stored in a `agent` collection (via `WebsimSocket`).
  - The **MPS Marketplace** view shows all agents, their usage stats, and ratings.
  - “Fork Agent” button clones an existing agent’s configuration into the Workbench.

### Agent Chat
- Each built agent gets a **chat interface**:
  - Conversation history is maintained in-memory.
  - For code-like queries, the agent first searches **cached snippets** via `searchSnippets()`.
  - If a relevant snippet is found, the agent responds immediately with the cached example and docs link instead of calling the LLM.
  - Otherwise, the agent calls `websim.chat.completions.create` with a merged system prompt + recent history.
- Special support for `[IMAGE: ...]` markers in agent responses:
  - When an agent returns `[IMAGE: your prompt]`, the UI automatically calls `websim.imageGen` and renders the image in the chat.

### Investigation Room
- Simulated **fingerprint investigation** workflow:
  - Agents: `device_fingerprint`, `biometric_analyst`, `trend_analyst`, `activity_logger`, `location_tracker`.
  - Each agent has a dedicated system prompt (see `data/agent_abilities.js`).
- “+ NEW OPS” button:
  - Initializes a new investigation session with a team of agents.
  - Periodic loop (`runInvestigationCycle`) simulates work, success, transient errors, and data capture.
- **Centralized Protocol Log**:
  - Structured logging panel that receives messages from each agent plus system-level events.
  - Investigation records are persisted in the `investigation_report` collection (via `WebsimSocket`).
- **LLM-assisted strategy refinement**:
  - When the investigation stalls, the system calls `websim.chat.completions.create` to get Ops AI guidance and logs the suggested pivot.

---

## 2. Tech Stack

- **Frontend**:
  - Vanilla JavaScript + modular ES modules (`main.js`, `modules/*`).
  - Tailwind CSS for layout/visuals (`index.html` inline config).
  - Additional legacy CSS in `styles.css` and `styles/variables.css` (some styles are currently overlapping / superseded by Tailwind).
- **Data & Realtime**:
  - `WebsimSocket` collections:
    - `agent` – user-created and seeded agents for the marketplace.
    - `investigation_report` – per-agent investigation logs.
- **AI & Media Integration (via `window.websim`)**:
  - `websim.chat.completions.create` – LLM calls for agents and investigation strategy refinement.
  - `websim.imageGen` – avatar and inline image generation.
  - `websim.upload` – storing JSON-LD snapshots and auto-fixed schemas.
  - `websim.getCurrentUser()` – identifies the current user to attribute agent creation.

---

## 3. Project Structure

Key files and folders:

- `index.html`  
  Main HTML shell; defines the validator UI, Agent Factory views, and Investigation Room layout.
- `main.js`  
  Entry point; wires navigation (Validator vs Agent Factory), sets up factory, validator, and investigation modules, and handles Tailwind-based tab switching.
- `modules/validator.js`  
  - Handles URL / code-snippet modes.
  - Extracts JSON-LD from HTML.
  - Validates schemas against `VALIDATION_RULES`.
  - Renders per-item results, error/warning chips, and auto-fix buttons.
  - Implements **Auto-Fix All** and **Save** button behavior with Websim persistence.
- `modules/factory.js`  
  - Implements the **Taylor AI Agent Factory**.
  - Handles agent creation, avatar generation, marketplace seeding, chat behavior, snippet-based optimization, and the “Analyze with Agent” flow from the validator.
- `modules/investigation.js`  
  - Manages the **Investigation Room** simulation, team state machine, logging, and persistence.
- `data/validation_rules.js`  
  - Schema-level validation rules for supported `@type`s.
- `data/schema_examples.js`  
  - Prebuilt JSON-LD examples and defaults for the validator’s dropdown.
- `data/cached_resources.js`  
  - Cached code snippets, SQL templates, CDN links, and documentation URLs.
- `data/agent_abilities.js`  
  - All available abilities and their system prompts used in the Agent Factory and Investigation Room.
- `agents/dev_pack.js`, `agents/biz_pack.js`, `agents/design_pack.js`  
  - Preset agents seeded into the marketplace.

---

## 4. How to Use

> This project is designed to run inside the **Websim** environment where `WebsimSocket` and `window.websim` are available globally.

1. **Open the app** in Websim.
2. **Validate structured data**:
   - Use the **Validate** tab.
   - Choose **Fetch URL** or **Code snippet**.
   - Load an example from the dropdown or paste your own schema.
   - Click **RUN TEST**.
   - Review detected items, errors, and warnings.
   - Click **Auto-Fix Schema** on an item or **Auto-Fix All** for the entire graph.
   - Click **Save** to persist the current schema code via `websim.upload`.
3. **Build an AI agent**:
   - Switch to the **Agent Factory** tab.
   - In the Workbench, set **Agent Name** and **Core Objective**.
   - Select abilities from the Function Stack.
   - Click **Build Agent**.
   - Chat with your agent in the right panel.
   - Your agent appears in the **MPS Marketplace** and is persisted via `WebsimSocket`.
4. **Analyze a schema with an agent**:
   - After running validation, click **Analyze with Agent** on any item.
   - The factory auto-creates (or reuses) a Schema Auditor agent and sends the schema into chat for analysis.
5. **Run an Investigation**:
   - Go to **Investigation Room**.
   - Click **+ NEW OPS** to start a new session.
   - Watch the team’s progress and central log.
   - Investigation data is written to the `investigation_report` collection.

---

## 5. Extending the Project

- Add new Schema.org types:
  - Update `data/validation_rules.js` with `required` and `recommended` fields.
- Add more example schemas:
  - Append entries to `data/schema_examples.js`.
- Create new abilities:
  - Define them in `data/agent_abilities.js` (id, name, systemPrompt, tags).
  - Add corresponding checkboxes in the Function Stack section of `index.html`.
- Seed more preset agents:
  - Extend the arrays in `agents/*_pack.js` and/or `PRESET_AGENTS` in `modules/factory.js`.

---

## 6. Notes

- Some legacy CSS in `styles.css` overlaps with Tailwind classes in `index.html`. The UI currently relies primarily on Tailwind + Material Icons; older styles are left for compatibility.
- Websim-specific globals (`WebsimSocket`, `websim.*`) are assumed; if you want to run this outside of Websim, you’ll need to polyfill or replace these integrations.
# Project Architecture & Internals

This document explains the internal workings of the AG-UI Project Demo, how data flows between the components, and how specific files are connected.

## 1. High-Level Concept

The application is a **Hybrid AI App** that combines:
- A **Next.js Frontend** (React) for the User Interface.
- A **LangGraph Agent** (Python) for the logic and reasoning.
- **CopilotKit** as the bridge connecting them, enabling real-time state synchronization, "Generative UI" (streaming UI components from the agent), and "Human-in-the-Loop" interactions.

## 2. Directory Structure & Key Files

### Frontend (`src/`)
- **`src/app/page.tsx`**: The main entry point for the UI. It initializes the `CopilotSidebar` and acts as the "Client" that listens to the Agent.
- **`src/lib/types.ts`**: Defines the `AgentState` TypeScript interface. This MUST match the Python state definition to ensure type safety when syncing data.

### Backend (`agent/`)
- **`agent/main.py`**: The brain of the application. It defines the `AgentState` class, the tools (functions the agent can call), and the `LangGraph` workflow.

## 3. How It Works Internally

### Connection & Imports
- **State Synchronization**:
    - In `agent/main.py`: `class AgentState(CopilotKitState)` defines `proverbs` and `research_log`.
    - In `src/app/page.tsx`: `useCoAgent<AgentState>` hooks into this state. When the python agent updates `state["proverbs"]`, the React component automatically re-renders with the new list.

- **Tools (Agent Capabilities)**:
    - **Frontend Actions** (Agent controlling UI): defined in `page.tsx` using `useFrontendTool`.
        - Example: `setThemeColor`. The agent (Python) decides to call this tool, but the code executes in the browser to update the React state (`themeColor`).
    - **Backend Tools** (Agent processing data): defined in `agent/main.py` using `@tool`.
        - Example: `get_weather`. The agent executes this in Python.

### Data Flow Example: "Get the Weather"

1.  **User Input**: User types "What's the weather in SF?" in the sidebar (`page.tsx`).
2.  **Request**: CopilotKit sends this message to the backend (`agent/main.py`).
3.  **Reasoning**: The `chat_node` in `main.py` (using OpenAI) determines it needs to call the `get_weather` tool.
4.  **Generative UI Trigger**:
    - The agent returns a tool call for `get_weather`.
    - In `src/app/page.tsx`, `useRenderToolCall` is listening for `get_weather`.
    - Instead of just showing text, it intercepts this call and renders the `<WeatherCard />` component right in the chat.
5.  **Execution**:
    - The backend `tool_node` executes the Python `get_weather` function returning a string (e.g., "70 degrees").
    - The UI updates to show this data inside the rendered card.

### Detailed File Connections

| Component | File | Connects To | How? |
| :--- | :--- | :--- | :--- |
| **Agent Logic** | `agent/main.py` | `src/app/page.tsx` | Via API (CopilotKit Runtime). It sends tool calls and receives frontend tool results. |
| **Main UI** | `src/app/page.tsx` | `src/components/...` | Imports UI components (`ProverbsCard`, `WeatherCard`) to render. |
| **State Def** | `src/lib/types.ts` | `agent/main.py` | Conceptually linked. TS definition mirrors the Python Pydantic model. |

## 4. Key Mechanics

- **Generative UI**: The `useRenderToolCall` hook in `page.tsx` allows the agent to "stream" React components. It matches the tool name defined in `agent/main.py` (e.g., `search_topic`).
- **Human In the Loop**: The `useHumanInTheLoop` hook in `page.tsx` (e.g., `go_to_moon`) creates a flow where the agent pauses and waits for the user to click a "Respond" or "Approve" button in the UI before continuing its execution in the graph.

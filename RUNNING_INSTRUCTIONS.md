# How to Run the Project

This guide explains how to set up and run the AG-UI Project Demo.

## Prerequisites

Ensure you have the following installed:
- **Node.js** (v18 or higher)
- **Python** (v3.8 or higher)
- **npm** (or pnpm/yarn)

## 1. Install Dependencies

Open your terminal in the project root directory and run:

```bash
npm install
```

> **Note:** This command installs both the frontend (Node.js) dependencies and the backend agent (Python) dependencies.

## 2. Setup Environment Variables

You need an OpenAI API Key for the agent to function.

1.  Navigate to the `agent` directory.
2.  Create or edit the `.env` file via terminal:

```bash
echo 'OPENAI_API_KEY=your-openai-api-key-here' > agent/.env
```
*(Replace `your-openai-api-key-here` with your actual key)*

## 3. Run the Application

Start the development server with a single command:

```bash
npm run dev
```

This command concurrently starts:
- The **Next.js Frontend** (UI) on `http://localhost:3000`
- The **LangGraph Agent** (Backend) on `http://localhost:8000` (or similar port)

## 4. Usage

1.  Open [http://localhost:3000](http://localhost:3000) in your browser.
2.  You will see the "Popup Assistant" sidebar.
3.  Interact with the agent using natural language (e.g., "Change the theme to red", "Get the weather in New York").

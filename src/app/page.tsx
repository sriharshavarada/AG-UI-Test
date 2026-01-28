"use client";

import { Dashboard } from "@/components/recruiting/Dashboard";
import { CandidateCard } from "@/components/recruiting/CandidateCard";
import { JobCard } from "@/components/recruiting/JobCard";
import { AgentState, CandidateStatus } from "@/lib/types";
import { MOCK_CANDIDATES, MOCK_JOBS } from "@/lib/mock-data";
import {
  useCoAgent,
  useFrontendTool,
  useRenderToolCall,
} from "@copilotkit/react-core";
import { CopilotKitCSSProperties, CopilotSidebar } from "@copilotkit/react-ui";
import { useState } from "react";
import { CheckCircle2, Mail } from "lucide-react";

export default function CopilotKitPage() {
  const [themeColor, setThemeColor] = useState("#6366f1");

  useFrontendTool({
    name: "setThemeColor",
    parameters: [
      {
        name: "themeColor",
        description: "The theme color to set.",
        required: true,
      },
    ],
    handler({ themeColor }) {
      setThemeColor(themeColor);
    },
  });

  return (
    <main
      style={
        { "--copilot-kit-primary-color": themeColor } as CopilotKitCSSProperties
      }
      className="bg-slate-900"
    >
      <CopilotSidebar
        defaultOpen={true}
        disableSystemMessage={true}
        clickOutsideToClose={false}
        labels={{
          title: "Recruiting Assistant",
          initial: "👋 Hi! I can help you manage candidates and jobs.",
        }}
        suggestions={[
          { title: "View Candidate", message: "Show me details for Alice Johnson" },
          { title: "Pipeline Check", message: "Show me all new candidates" },
          { title: "Update Status", message: "Move Bob Smith to Offer stage" },
          { title: "Email", message: "Send an email to Charlie Davis" },
        ]}
      >
        <YourMainContent themeColor={themeColor} />
      </CopilotSidebar>
    </main>
  );
}

import { INITIAL_STATE } from "@/lib/mock-db";

import { ViewState } from "@/components/recruiting/Dashboard";

function YourMainContent({ themeColor }: { themeColor: string }) {
  // Lifted View State so Agent can control it
  const [currentView, setCurrentView] = useState<ViewState>({ view: "home" });

  // 🪁 Shared State
  const { state, setState } = useCoAgent<AgentState>({
    name: "sample_agent",
    initialState: INITIAL_STATE,
  });

  // 🪁 Frontend Action: Navigation
  useFrontendTool({
    name: "navigate_to",
    description: "Navigate to a specific view in the application (home, req-list, cand-list, req-detail, cand-detail)",
    parameters: [
      { name: "view", type: "string", description: "View name: home, req-list, cand-list, req-detail, cand-detail", required: true },
      { name: "id", type: "string", description: "ID for detail views (optional)", required: false },
    ],
    handler: ({ view, id }) => {
      // Validate view
      const validViews = ["home", "req-list", "cand-list", "req-detail", "cand-detail"];
      if (!validViews.includes(view)) return "Invalid view name";

      // If Detail, validate ID logic (simple existence check or fuzzy)
      if (view === "cand-detail" && id) {
        const exists = state.candidates.some(c => c.id === id);
        if (!exists) {
          // Fuzzy fallback
          const fuzzy = state.candidates.find(c => c.name.toLowerCase().includes(id.toLowerCase()));
          if (fuzzy) {
            setCurrentView({ view: "cand-detail", id: fuzzy.id });
            return `Navigated to ${fuzzy.name}`;
          }
        }
      }

      setCurrentView({ view: view as any, id });
      return `Navigated to ${view}`;
    },
  });

  // 🪁 Frontend Action: Update Candidate Status
  useFrontendTool({
    name: "update_candidate_status",
    description: "Update the status of a candidate",
    parameters: [
      { name: "candidate_name_or_id", type: "string", description: "Name or ID of candidate", required: true },
      { name: "status", type: "string", description: "New status (New, Screening, Interview, Offer, Hired, Rejected)", required: true },
    ],
    handler: ({ candidate_name_or_id, status }) => {
      const idx = state.candidates.findIndex(
        c => c.id === candidate_name_or_id || c.name.toLowerCase().includes(candidate_name_or_id.toLowerCase())
      );

      if (idx !== -1) {
        const newCandidates = [...state.candidates];
        newCandidates[idx] = { ...newCandidates[idx], status: status as CandidateStatus };
        setState({ ...state, candidates: newCandidates });
        return `Updated ${newCandidates[idx].name} to ${status}`;
      }
      return "Candidate not found";
    },
  });

  // 🪁 Frontend Action: Create Job
  useFrontendTool({
    name: "create_job",
    description: "Create a new job requisition",
    parameters: [
      { name: "title", type: "string", required: true },
      { name: "department", type: "string", required: true },
      { name: "description", type: "string", required: true },
    ],
    handler: ({ title, department, description }) => {
      const newJob = {
        id: `j${Date.now()}`,
        title,
        department,
        statusCode: "Open" as const, // Legacy field workaround if needed, or remove if not in type
        status: "Open" as const,
        candidates_count: 0,
        description,
        location: "Remote",
        requirements: ["TBD"],
        salary_range: "Competitive",
        posted_date: new Date().toISOString(),
        hiring_manager: "Hiring Team"
      };
      setState({ ...state, jobs: [...state.jobs, newJob] });
      return `Created job: ${title}`;
    },
  });

  // 🪁 Generative UI: Show Candidate (Now just a summary, relies on side panel mostly)
  useRenderToolCall({
    name: "get_candidate",
    description: "Display candidate details",
    parameters: [{ name: "candidate_id", type: "string", required: true }],
    render: ({ args }) => {
      if (!args.candidate_id) return <div className="text-white/50 p-4">Invalid request: missing candidate ID</div>;
      const candidateId = args.candidate_id;
      const candidate = state.candidates.find(
        c => c.id === candidateId || (c.name && c.name.toLowerCase().includes(candidateId.toLowerCase()))
      );

      if (!candidate) return <div className="text-white/50 p-4">Candidate not found</div>;

      // Auto-select in main view too!
      // Warning: Side-effects in render are bad practice in React. 
      // But for this demo to sync "Chat Show" -> "Panel Show", we might rely on the agent calling 'select_candidate' explicitly.
      // If we want to force it, we need a useEffect inside this component.

      return <CandidateCard candidate={candidate} />;
    },
  });

  // 🪁 Generative UI: Email Confirmation
  useRenderToolCall({
    name: "send_email",
    description: "Send email visual confirmation",
    parameters: [
      { name: "candidate_id", type: "string", required: true },
      { name: "subject", type: "string" },
      { name: "body", type: "string" }
    ],
    render: ({ args }) => {
      const candidateId = args.candidate_id || "";
      const candidate = state.candidates.find(
        c => c.id === candidateId || (c.name && c.name.toLowerCase().includes(candidateId.toLowerCase()))
      );
      return (
        <div className="bg-green-500/10 border border-green-500/20 p-4 rounded-lg flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-green-400 mt-0.5" />
          <div>
            <h3 className="text-green-900 font-semibold mb-1">Email Sent Successfully</h3>
            <p className="text-green-800 text-sm">To: {candidate?.email || args.candidate_id}</p>
            <div className="mt-2 text-xs bg-black/20 p-2 rounded text-white/50 font-mono">
              {args.subject}
            </div>
          </div>
        </div>
      )
    }
  });

  return (
    <div
      style={{ backgroundColor: themeColor }}
      className="h-screen w-full flex flex-col bg-slate-900 overflow-hidden"
    >
      {/* Background gradient overlay for premium feel */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/20 via-slate-900 to-black z-0 pointer-events-none" />

      <div className="relative z-10 w-full h-full">
        <Dashboard
          state={state}
          setState={setState}
          currentView={currentView}
          onNavigate={setCurrentView}
        />
      </div>
    </div>
  );
}

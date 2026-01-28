"use client";

import { AgentState, Application, Candidate, Job } from "@/lib/types";
import { useState } from "react";
import { Briefcase, LayoutDashboard, Users, Home, Settings } from "lucide-react";
import { CN_GLASS_PANEL } from "@/lib/design-system";
// We will import views as we create them
import { HomeView } from "./views/HomeView";
import { RequisitionsList } from "./views/RequisitionsList";
import { CandidatesList } from "./views/CandidatesList";
import { RequisitionDetail } from "./views/RequisitionDetail";
import { CandidateDetail } from "./CandidateDetail";

// --- Router Types ---
export type ViewState =
    | { view: "home" }
    | { view: "req-list" }
    | { view: "req-detail"; id: string }
    | { view: "cand-list" }
    | { view: "cand-detail"; id: string };

export function Dashboard({
    state,
    setState,
    currentView,
    onNavigate
}: {
    state: AgentState;
    setState: (state: AgentState) => void;
    currentView: ViewState;
    onNavigate: (view: ViewState) => void;
}) {
    // --- Render View ---
    const renderContent = () => {
        switch (currentView.view) {
            case "home":
                return <HomeView state={state} onNavigate={onNavigate} />;
            case "req-list":
                return <RequisitionsList state={state} onNavigate={onNavigate} />;
            case "cand-list":
                return <CandidatesList state={state} onNavigate={onNavigate} />;
            case "req-detail":
                const job = state.jobs.find(j => j.id === currentView.id);
                if (!job) return <div className="text-white p-10">Requisition Not Found</div>;
                return (
                    <RequisitionDetail
                        job={job}
                        state={state}
                        onBack={() => onNavigate({ view: 'req-list' })}
                    />
                );
            case "cand-detail":
                const candidate = state.candidates.find(c => c.id === currentView.id);
                if (!candidate) return <div className="text-white p-10">Candidate Not Found</div>;
                return (
                    <CandidateDetail
                        candidate={candidate}
                        state={state}
                        onBack={() => onNavigate({ view: 'cand-list' })}
                        onUpdateStatus={(id, status) => { }}
                    />
                );
            default:
                return <div className="text-white p-10">Unknown View</div>;
        }
    };

    return (
        <div className="flex h-full w-full bg-slate-950 text-white relative overflow-hidden font-sans">
            {/* Background Decoration */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-900/20 rounded-full blur-[100px]" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-amber-900/10 rounded-full blur-[100px]" />

            {/* Sidebar Rail */}
            <div className="w-20 border-r border-white/5 flex flex-col items-center py-8 gap-8 z-10 bg-black/20 backdrop-blur-lg">
                <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl shadow-lg shadow-orange-900/20" />

                <div className="flex flex-col gap-6 w-full px-2">
                    <NavIcon icon={Home} label="Home" active={currentView.view === "home"} onClick={() => onNavigate({ view: "home" })} />
                    <NavIcon icon={Briefcase} label="Jobs" active={currentView.view.startsWith("req")} onClick={() => onNavigate({ view: "req-list" })} />
                    <NavIcon icon={Users} label="Candidates" active={currentView.view.startsWith("cand")} onClick={() => onNavigate({ view: "cand-list" })} />
                </div>

                <div className="mt-auto">
                    <NavIcon icon={Settings} label="Settings" active={false} onClick={() => { }} />
                </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col min-w-0 z-10">
                {/* View Container */}
                <div className="flex-1 overflow-hidden relative">
                    {renderContent()}
                </div>
            </div>
        </div>
    );
}

function NavIcon({ icon: Icon, label, active, onClick }: any) {
    return (
        <button
            onClick={onClick}
            className={`p-3 rounded-xl transition-all group relative flex justify-center ${active ? 'bg-white/10 text-white shadow-inner' : 'text-white/40 hover:bg-white/5 hover:text-white'}`}
        >
            <Icon className="w-6 h-6" />
            <span className="absolute left-14 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap border border-white/10 z-50">
                {label}
            </span>
        </button>
    )
}

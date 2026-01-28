"use client";

import { Activity, AgentState, Candidate, CandidateStatus, Interview } from "@/lib/types";
import { ArrowLeft, Check, Copy, Mail, MapPin, X, Calendar, Clock, Sparkles } from "lucide-react";
import { useState } from "react";
import { CN_GLASS_PANEL, CN_PRIMARY_BTN, CN_SECONDARY_BTN } from "@/lib/design-system";

export function CandidateDetail({
    candidate,
    state,
    onBack,
    onUpdateStatus,
}: {
    candidate: Candidate;
    state: AgentState;
    onBack: () => void;
    onUpdateStatus: (id: string, status: CandidateStatus) => void;
}) {
    const [activeTab, setActiveTab] = useState<"overview" | "resume" | "activity">("overview");

    const interviews = (state.interviews || []).filter(i => {
        // Find apps for this candidate
        const apps = (state.applications || []).filter(a => a.candidate_id === candidate.id);
        return apps.some(a => a.id === i.application_id);
    });

    const activities = (state.activities || []).filter(a => a.candidate_id === candidate.id).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

    return (
        <div className="w-full h-full flex flex-col animate-in fade-in slide-in-from-right-10 duration-300">
            {/* Header */}
            <div className="p-8 pb-0 shrink-0">
                <button onClick={onBack} className="text-white/40 hover:text-white flex items-center gap-2 mb-6 transition-colors">
                    <ArrowLeft className="w-4 h-4" /> Back to list
                </button>

                <div className="flex items-start justify-between">
                    <div className="flex items-center gap-6">
                        <img src={candidate.avatar_url} className="w-24 h-24 rounded-full border-2 border-white/10 shadow-2xl" />
                        <div>
                            <h1 className="text-4xl font-light text-white mb-2">{candidate.name}</h1>
                            <div className="flex items-center gap-4 text-white/50 text-sm">
                                <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {candidate.location}</span>
                                <span className="flex items-center gap-1"><Mail className="w-3 h-3" /> {candidate.email}</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-3">
                        <button className={CN_SECONDARY_BTN}>Reject</button>
                        <button className={CN_PRIMARY_BTN}>Send Email</button>
                    </div>
                </div>

                {/* Tab Nav */}
                <div className="flex items-center gap-8 mt-10 border-b border-white/5">
                    {["overview", "resume", "activity"].map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab as any)}
                            className={`pb-4 text-sm font-medium capitalize transition-all border-b-2 ${activeTab === tab ? 'text-amber-500 border-amber-500' : 'text-white/40 border-transparent hover:text-white'}`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto p-8 pt-6">
                {activeTab === 'overview' && (
                    <div className="grid grid-cols-3 gap-8">
                        <div className="col-span-2 space-y-8">
                            {/* AI Summary */}
                            <div className={`${CN_GLASS_PANEL} p-6 border-l-4 border-l-amber-500`}>
                                <h3 className="text-amber-500 text-sm font-semibold uppercase tracking-wider mb-2 flex items-center gap-2">
                                    <Sparkles className="w-4 h-4" /> AI Insight
                                </h3>
                                <p className="text-white/80 leading-relaxed italic">
                                    "{candidate.bio}"
                                </p>
                            </div>

                            {/* Experience & Skills */}
                            <div className="space-y-6">
                                <h3 className="text-white text-lg font-light">Professional Background</h3>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="bg-white/5 p-4 rounded-lg border border-white/5">
                                        <div className="text-white/40 text-xs uppercase mb-1">Experience</div>
                                        <div className="text-2xl text-white font-light">{candidate.experience_years} Years</div>
                                    </div>
                                    <div className="bg-white/5 p-4 rounded-lg border border-white/5">
                                        <div className="text-white/40 text-xs uppercase mb-1">Top Skill</div>
                                        <div className="text-2xl text-white font-light">{candidate.skills[0]}</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Sidebar: Interviews & Apps */}
                        <div className="space-y-6">
                            <div className={`${CN_GLASS_PANEL} p-5`}>
                                <h3 className="text-white text-sm font-medium mb-4 flex items-center gap-2">
                                    <Calendar className="w-4 h-4 text-white/40" /> Upcoming Interviews
                                </h3>
                                {interviews.length > 0 ? (
                                    <div className="space-y-3">
                                        {interviews.map(i => (
                                            <div key={i.id} className="bg-white/5 p-3 rounded border border-white/5 text-sm">
                                                <div className="text-white font-medium">{i.type}</div>
                                                <div className="text-white/40 text-xs flex items-center gap-1 mt-1">
                                                    <Clock className="w-3 h-3" /> {new Date(i.date).toLocaleDateString()}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="text-white/30 text-sm">No interviews scheduled.</div>
                                )}
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'resume' && (
                    <div className={`${CN_GLASS_PANEL} p-8 min-h-[500px]`}>
                        <h3 className="text-white/50 text-sm font-light mb-6 uppercase tracking-widest border-b border-white/5 pb-2">Resume Transcript</h3>
                        <p className="text-white/80 leading-loose whitespace-pre-wrap font-serif text-lg">
                            {candidate.resume_summary}
                            {/* Mocking long content */}
                            {"\n\n"}
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                        </p>
                    </div>
                )}

                {activeTab === 'activity' && (
                    <div className="space-y-8 max-w-2xl">
                        {activities.map((act, i) => (
                            <div key={act.id} className="flex gap-4 relative">
                                {/* Timeline Line */}
                                {i !== activities.length - 1 && <div className="absolute left-[11px] top-8 bottom-[-32px] w-px bg-white/10" />}

                                <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 z-10 ${i === 0 ? 'bg-amber-500 text-black' : 'bg-white/10 text-white/40'}`}>
                                    <div className="w-2 h-2 bg-current rounded-full" />
                                </div>
                                <div className="pb-2">
                                    <div className="text-white text-sm">{act.description}</div>
                                    <div className="text-white/30 text-xs mt-1">{new Date(act.timestamp).toLocaleString()}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

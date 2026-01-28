import { AgentState, Candidate } from "@/lib/types";
import { ViewState } from "../Dashboard";
import { useState } from "react";
import { LayoutGrid, List as ListIcon, Search, Filter } from "lucide-react";
import { CandidateCard } from "../CandidateCard";
import { CN_GLASS_PANEL, CN_SECONDARY_BTN } from "@/lib/design-system";

export function CandidatesList({ state, onNavigate }: { state: AgentState, onNavigate: (v: ViewState) => void }) {
    const [viewMode, setViewMode] = useState<"card" | "table">("card");
    const [search, setSearch] = useState("");

    const filtered = state.candidates.filter(c =>
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.skills.some(s => s.toLowerCase().includes(search.toLowerCase()))
    );

    return (
        <div className="flex flex-col h-full p-8 space-y-6 animate-in fade-in duration-300">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-light text-white">Candidates</h2>
                    <p className="text-white/50">{filtered.length} active profiles</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <Search className="w-4 h-4 absolute left-3 top-3 text-white/40" />
                        <input
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            placeholder="Search by name or skill..."
                            className="bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-white placeholder:text-white/30 focus:outline-none focus:border-amber-500/50 w-64 transition-all"
                        />
                    </div>

                    <div className="flex bg-white/5 p-1 rounded-lg border border-white/10">
                        <button
                            onClick={() => setViewMode('card')}
                            className={`p-2 rounded-md transition-all ${viewMode === 'card' ? 'bg-white/10 text-white shadow-inner' : 'text-white/40 hover:text-white'}`}
                        >
                            <LayoutGrid className="w-4 h-4" />
                        </button>
                        <button
                            onClick={() => setViewMode('table')}
                            className={`p-2 rounded-md transition-all ${viewMode === 'table' ? 'bg-white/10 text-white shadow-inner' : 'text-white/40 hover:text-white'}`}
                        >
                            <ListIcon className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto">
                {viewMode === 'card' ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-20">
                        {filtered.map(c => (
                            <div key={c.id} onClick={() => onNavigate({ view: 'cand-detail', id: c.id })}>
                                <CandidateCard candidate={c} />
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className={`${CN_GLASS_PANEL} overflow-hidden`}>
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-white/10 text-white/40 text-xs uppercase tracking-wider">
                                    <th className="p-4 font-medium">Candidate</th>
                                    <th className="p-4 font-medium">Experience</th>
                                    <th className="p-4 font-medium">Skils</th>
                                    <th className="p-4 font-medium">Status Applications</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {filtered.map(c => (
                                    <tr
                                        key={c.id}
                                        className="hover:bg-white/5 transition-colors cursor-pointer group"
                                        onClick={() => onNavigate({ view: 'cand-detail', id: c.id })}
                                    >
                                        <td className="p-4">
                                            <div className="flex items-center gap-3">
                                                <img src={c.avatar_url} className="w-8 h-8 rounded-full bg-white/10" />
                                                <div>
                                                    <div className="text-white font-medium group-hover:text-amber-400 transition-colors">{c.name}</div>
                                                    <div className="text-white/40 text-xs">{c.email}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-4 text-white/70">{c.experience_years} years</td>
                                        <td className="p-4">
                                            <div className="flex gap-1 flex-wrap">
                                                {c.skills.slice(0, 2).map(s => <span key={s} className="px-2 py-0.5 rounded text-xs bg-white/5 border border-white/10 text-white/50">{s}</span>)}
                                                {c.skills.length > 2 && <span className="px-2 py-0.5 rounded text-xs text-white/30">+{c.skills.length - 2}</span>}
                                            </div>
                                        </td>
                                        <td className="p-4 text-white/70">
                                            {c.active_applications} active apps
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}

import { AgentState, Job } from "@/lib/types";
import { ViewState } from "../Dashboard";
import { useState } from "react";
import { LayoutGrid, List as ListIcon, Search, MapPin, Users, Calendar } from "lucide-react";
import { JobCard } from "../JobCard";
import { CN_GLASS_PANEL } from "@/lib/design-system";

export function RequisitionsList({ state, onNavigate }: { state: AgentState, onNavigate: (v: ViewState) => void }) {
    const [viewMode, setViewMode] = useState<"card" | "table">("card");
    const [search, setSearch] = useState("");

    const filtered = (state.jobs || []).filter(j =>
        j.title.toLowerCase().includes(search.toLowerCase()) ||
        j.department.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="flex flex-col h-full p-8 space-y-6 animate-in fade-in duration-300">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-light text-white">Requisitions</h2>
                    <p className="text-white/50">{filtered.length} open roles</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <Search className="w-4 h-4 absolute left-3 top-3 text-white/40" />
                        <input
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            placeholder="Search jobs..."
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
                        {filtered.map(j => (
                            <div key={j.id} onClick={() => onNavigate({ view: 'req-detail', id: j.id })}>
                                <JobCard job={j} />
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className={`${CN_GLASS_PANEL} overflow-hidden`}>
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-white/10 text-white/40 text-xs uppercase tracking-wider">
                                    <th className="p-4 font-medium">Job Title</th>
                                    <th className="p-4 font-medium">Department</th>
                                    <th className="p-4 font-medium">Candidates</th>
                                    <th className="p-4 font-medium">Posted</th>
                                    <th className="p-4 font-medium">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {filtered.map(j => (
                                    <tr
                                        key={j.id}
                                        className="hover:bg-white/5 transition-colors cursor-pointer group"
                                        onClick={() => onNavigate({ view: 'req-detail', id: j.id })}
                                    >
                                        <td className="p-4">
                                            <div className="text-white font-medium group-hover:text-amber-400 transition-colors">{j.title}</div>
                                            <div className="text-white/40 text-xs flex items-center gap-1 mt-1">
                                                <MapPin className="w-3 h-3" /> {j.location}
                                            </div>
                                        </td>
                                        <td className="p-4 text-white/70">{j.department}</td>
                                        <td className="p-4">
                                            <div className="flex items-center gap-2 text-white/80">
                                                <Users className="w-4 h-4 text-white/40" />
                                                {j.candidates_count}
                                            </div>
                                        </td>
                                        <td className="p-4 text-white/50 text-sm">
                                            {new Date(j.posted_date).toLocaleDateString()}
                                        </td>
                                        <td className="p-4">
                                            <span className="px-2 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs">
                                                {j.status}
                                            </span>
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

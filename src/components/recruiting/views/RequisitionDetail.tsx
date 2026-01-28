import { AgentState, Job } from "@/lib/types";
import { ArrowLeft, MapPin, DollarSign, Calendar, Users, Briefcase } from "lucide-react";
import { CN_GLASS_PANEL, CN_PRIMARY_BTN, CN_SECONDARY_BTN } from "@/lib/design-system";

export function RequisitionDetail({
    job,
    state,
    onBack
}: {
    job: Job;
    state: AgentState;
    onBack: () => void;
}) {
    const activeCandidates = (state.candidates || []).filter(c =>
        (state.applications || []).some(a => a.job_id === job.id && a.candidate_id === c.id)
    );

    return (
        <div className="w-full h-full flex flex-col animate-in fade-in slide-in-from-right-10 duration-300">
            {/* Header */}
            <div className="p-8 pb-0 shrink-0">
                <button onClick={onBack} className="text-white/40 hover:text-white flex items-center gap-2 mb-6 transition-colors">
                    <ArrowLeft className="w-4 h-4" /> Back to list
                </button>

                <div className="flex items-start justify-between">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <h1 className="text-4xl font-light text-white">{job.title}</h1>
                            <span className={`px-3 py-1 rounded-full text-xs font-medium border ${job.status === 'Open' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : 'bg-white/5 border-white/10 text-white/40'}`}>
                                {job.status}
                            </span>
                        </div>
                        <div className="flex items-center gap-6 text-white/50 text-sm">
                            <span className="flex items-center gap-1"><Briefcase className="w-4 h-4" /> {job.department}</span>
                            <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {job.location}</span>
                            <span className="flex items-center gap-1"><DollarSign className="w-4 h-4" /> {job.salary_range}</span>
                            <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> Posted {new Date(job.posted_date).toLocaleDateString()}</span>
                        </div>
                    </div>

                    <div className="flex gap-3">
                        <button className={CN_SECONDARY_BTN}>Edit Req</button>
                        <button className={CN_PRIMARY_BTN}>Share</button>
                    </div>
                </div>
            </div>

            {/* Content Grid */}
            <div className="flex-1 overflow-y-auto p-8 pt-8">
                <div className="grid grid-cols-3 gap-8">
                    {/* Main Info */}
                    <div className="col-span-2 space-y-8">
                        <div className={`${CN_GLASS_PANEL} p-8`}>
                            <h3 className="text-white text-lg font-light mb-4 border-b border-white/5 pb-2">Description</h3>
                            <p className="text-white/70 leading-relaxed whitespace-pre-wrap">
                                {job.description}
                            </p>

                            <h3 className="text-white text-lg font-light mt-8 mb-4 border-b border-white/5 pb-2">Requirements</h3>
                            <ul className="list-disc list-inside text-white/70 space-y-2">
                                {(job.requirements || []).map((req, i) => (
                                    <li key={i}>{req}</li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Sidebar Stats */}
                    <div className="space-y-6">
                        <div className={`${CN_GLASS_PANEL} p-6`}>
                            <h3 className="text-white text-sm font-medium mb-4 flex items-center gap-2">
                                <Users className="w-4 h-4 text-amber-500" /> Pipeline Stats
                            </h3>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-white/5 p-3 rounded border border-white/5 text-center">
                                    <div className="text-3xl text-white font-light">{activeCandidates.length}</div>
                                    <div className="text-white/40 text-xs uppercase mt-1">Candidates</div>
                                </div>
                                <div className="bg-white/5 p-3 rounded border border-white/5 text-center">
                                    <div className="text-3xl text-white font-light">
                                        {activeCandidates.filter(c => c.status === 'Offer' || c.status === 'Hired').length}
                                    </div>
                                    <div className="text-white/40 text-xs uppercase mt-1">Hired/Offer</div>
                                </div>
                            </div>
                        </div>

                        <div className={`${CN_GLASS_PANEL} p-6`}>
                            <h3 className="text-white text-sm font-medium mb-4">Hiring Team</h3>
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-400 font-bold border border-indigo-500/30">
                                    {job.hiring_manager.charAt(0)}
                                </div>
                                <div>
                                    <div className="text-white text-sm">{job.hiring_manager}</div>
                                    <div className="text-white/40 text-xs">Hiring Manager</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

import { AgentState } from "@/lib/types";
import { ViewState } from "../Dashboard";
import { Briefcase, Calendar, ChevronRight, TrendingUp, Users } from "lucide-react";
import { CN_GLASS_CARD, CN_GLASS_PANEL } from "@/lib/design-system";

export function HomeView({ state, onNavigate }: { state: AgentState, onNavigate: (v: ViewState) => void }) {

    const activeCandidates = (state.candidates || []).filter(c => c.status !== 'New' && c.status !== 'Rejected' && c.status !== 'Hired').length;
    const openJobs = (state.jobs || []).filter(j => j.status === 'Open').length;
    const upcomingInterviews = (state.interviews || []).filter(i => new Date(i.date) > new Date()).length;

    return (
        <div className="p-10 space-y-10 h-full overflow-y-auto animate-in fade-in duration-500">
            {/* Header section */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-4xl font-light text-white mb-2">Welcome back, <span className="font-semibold text-amber-500">Recruiter</span></h1>
                    <p className="text-white/60 text-lg font-light">Here is what is happening in your pipeline today.</p>
                </div>
                <div className="text-right">
                    <p className="text-white/40 text-sm uppercase tracking-widest">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-6">
                <StatCard
                    label="Active Candidates"
                    value={activeCandidates}
                    icon={Users}
                    trend="+12% this week"
                    onClick={() => onNavigate({ view: 'cand-list' })}
                />
                <StatCard
                    label="Open Requisitions"
                    value={openJobs}
                    icon={Briefcase}
                    trend="3 closing soon"
                    onClick={() => onNavigate({ view: 'req-list' })}
                />
                <StatCard
                    label="Upcoming Interviews"
                    value={upcomingInterviews}
                    icon={Calendar}
                    trend="2 today"
                    onClick={() => { }} // TODO: Calendar view
                />
            </div>

            {/* Recent Activity & Shortcuts */}
            <div className="grid grid-cols-2 gap-8 h-96">
                <div className={`${CN_GLASS_PANEL} p-6 flex flex-col`}>
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-white/80 font-medium flex items-center gap-2">
                            <TrendingUp className="w-4 h-4 text-amber-500" />
                            Recent Activity
                        </h3>
                    </div>
                    <div className="space-y-4 overflow-y-auto pr-2">
                        {(state.activities || []).slice(0, 5).map(act => (
                            <div key={act.id} className="flex gap-4 items-start p-3 hover:bg-white/5 rounded-lg transition-colors border-b border-white/5 last:border-0">
                                <div className="w-2 h-2 mt-2 rounded-full bg-amber-500/50" />
                                <div>
                                    <p className="text-white/90 text-sm">{act.description}</p>
                                    <p className="text-white/30 text-xs mt-1">{new Date(act.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="space-y-4">
                    <h3 className="text-white/40 uppercase tracking-widest text-xs font-semibold mb-4">Quick Actions</h3>
                    <ActionCard
                        title="Review New Applications"
                        desc="12 candidates waiting for review"
                        onClick={() => onNavigate({ view: 'cand-list' })}
                    />
                    <ActionCard
                        title="Draft Offer Letters"
                        desc="3 candidates in Offer stage"
                        onClick={() => { }}
                    />
                    <ActionCard
                        title="Post New Job"
                        desc="Create a new requisition"
                        onClick={() => { }}
                    />
                </div>
            </div>
        </div>
    );
}

function StatCard({ label, value, icon: Icon, trend, onClick }: any) {
    return (
        <button onClick={onClick} className={`text-left p-6 ${CN_GLASS_CARD} group relative overflow-hidden`}>
            <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                <Icon className="w-24 h-24" />
            </div>
            <div className="relative z-10">
                <div className="flex items-center gap-3 mb-2 text-white/50 group-hover:text-amber-400 transition-colors">
                    <Icon className="w-5 h-5" />
                    <span className="text-sm font-medium uppercase tracking-wider">{label}</span>
                </div>
                <div className="text-5xl font-light text-white mb-2">{value}</div>
                <div className="text-sm text-emerald-400 font-medium">{trend}</div>
            </div>
        </button>
    )
}

function ActionCard({ title, desc, onClick }: any) {
    return (
        <button onClick={onClick} className={`w-full text-left p-4 ${CN_GLASS_CARD} flex items-center justify-between group`}>
            <div>
                <h4 className="text-lg text-white font-medium group-hover:text-amber-400 transition-colors">{title}</h4>
                <p className="text-white/50 text-sm">{desc}</p>
            </div>
            <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-amber-500 group-hover:text-black transition-all">
                <ChevronRight className="w-5 h-5" />
            </div>
        </button>
    )
}

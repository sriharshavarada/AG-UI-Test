"use client";

import { Candidate } from "@/lib/types";
import { Check, Mail, X } from "lucide-react";

export function CandidateCard({
    candidate,
    onEmailClick
}: {
    candidate: Candidate;
    onEmailClick?: () => void;
}) {
    const statusColors: any = {
        New: "bg-blue-100 text-blue-800 border-blue-200",
        Screening: "bg-purple-100 text-purple-800 border-purple-200",
        Interview: "bg-yellow-100 text-yellow-800 border-yellow-200",
        Offer: "bg-green-100 text-green-900 border-green-200",
        Hired: "bg-emerald-100 text-emerald-800 border-emerald-200",
        Rejected: "bg-red-100 text-red-800 border-red-200",
    };

    return (
        <div className="w-full max-w-sm p-6 rounded-xl bg-white border border-slate-200 shadow-xl text-slate-900">
            <div className="flex items-start justify-between">
                <div className="flex gap-4">
                    <img
                        src={candidate.avatar_url}
                        alt={candidate.name}
                        className="w-16 h-16 rounded-full border-2 border-slate-100 bg-slate-50"
                    />
                    <div>
                        <h3 className="text-xl font-bold">{candidate.name}</h3>
                        <p className="text-slate-500 text-sm">{candidate.bio.substring(0, 30)}...</p>
                    </div>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium border ${statusColors[candidate.status || 'New']}`}>
                    {candidate.status || 'New'}
                </span>
            </div>

            <div className="mt-6 space-y-4">
                <div>
                    <h4 className="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-1">Experience</h4>
                    <p className="text-sm font-medium">{candidate.experience_years} years</p>
                </div>

                <div>
                    <h4 className="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-1">Resume Summary</h4>
                    <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-100">
                        {candidate.resume_summary}
                    </p>
                </div>
            </div>

            <div className="mt-6 flex gap-2">
                <button
                    onClick={onEmailClick}
                    className="flex-1 flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-4 rounded-lg transition-colors text-sm font-medium shadow-sm"
                >
                    <Mail className="w-4 h-4" />
                    Email
                </button>
                {/* Placeholder buttons for future interaction */}
                {candidate.status !== "Hired" && candidate.status !== "Rejected" && (
                    <div className="flex gap-2">
                        <button className="p-2 bg-slate-50 hover:bg-green-50 text-slate-400 hover:text-green-600 border border-slate-200 rounded-lg transition-colors" title="Quick Approve">
                            <Check className="w-4 h-4" />
                        </button>
                        <button className="p-2 bg-slate-50 hover:bg-red-50 text-slate-400 hover:text-red-600 border border-slate-200 rounded-lg transition-colors" title="Quick Reject">
                            <X className="w-4 h-4" />
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

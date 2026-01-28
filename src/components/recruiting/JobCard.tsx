"use client";

import { Job } from "@/lib/types";
import { Users, Briefcase } from "lucide-react";

export function JobCard({ job }: { job: Job }) {
    return (
        <div className="w-full max-w-sm p-6 rounded-xl bg-white border border-slate-200 shadow-xl text-slate-900">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <Briefcase className="w-4 h-4 text-indigo-500" />
                        <span className="text-xs font-medium text-indigo-600 uppercase tracking-widest">{job.department}</span>
                    </div>
                    <h3 className="text-xl font-bold">{job.title}</h3>
                </div>
                <span className={`px-2 py-1 rounded-md text-xs font-medium 
            ${job.status === 'Open' ? 'bg-green-100 text-green-700 border border-green-200' :
                        job.status === 'Closed' ? 'bg-slate-100 text-slate-700 border border-slate-200' :
                            'bg-yellow-100 text-yellow-700 border border-yellow-200'}`}>
                    {job.status}
                </span>
            </div>

            <p className="text-slate-600 text-sm mb-6 line-clamp-3">
                {job.description}
            </p>

            <div className="flex items-center justify-between border-t border-slate-100 pt-4">
                <div className="flex items-center gap-2 text-slate-500 text-sm">
                    <Users className="w-4 h-4" />
                    <span>{job.candidates_count} Candidates</span>
                </div>
                <button className="text-xs font-medium text-indigo-600 hover:text-indigo-800 bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-md transition-colors">
                    View Details
                </button>
            </div>
        </div>
    );
}

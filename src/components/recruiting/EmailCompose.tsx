"use client";

import { Candidate } from "@/lib/types";
import { ArrowLeft, Check, Send, X } from "lucide-react";
import { useState } from "react";

export function EmailCompose({
    candidate,
    onBack,
    onSend,
}: {
    candidate: Candidate;
    onBack: () => void;
    onSend: (subject: string, body: string) => void;
}) {
    const [subject, setSubject] = useState("");
    const [body, setBody] = useState("");
    const [template, setTemplate] = useState<"invite" | "offer" | "reject" | null>(null);

    const applyTemplate = (type: "invite" | "offer" | "reject") => {
        setTemplate(type);
        if (type === "invite") {
            setSubject(`Interview Invitation: ${candidate.role_applied}`);
            setBody(`Hi ${candidate.name},\n\nWe were impressed by your profile and would like to invite you for an interview regarding the ${candidate.role_applied} position.\n\nPlease let us know your availability.\n\nBest,\nRecruiting Team`);
        } else if (type === "offer") {
            setSubject(`Offer Letter: ${candidate.role_applied}`);
            setBody(`Hi ${candidate.name},\n\nWe are thrilled to offer you the position of ${candidate.role_applied}!\n\nPlease find the details attached.\n\nBest,\nRecruiting Team`);
        } else if (type === "reject") {
            setSubject(`Update regarding your application`);
            setBody(`Hi ${candidate.name},\n\nThank you for your interest. Unfortunately, we have decided to move forward with other candidates.\n\nBest,\nRecruiting Team`);
        }
    };

    return (
        <div className="w-full h-full flex flex-col bg-slate-900/50 backdrop-blur-xl animate-in fade-in slide-in-from-bottom-10 duration-300">
            {/* Header */}
            <div className="p-6 border-b border-white/10 flex items-center gap-4 bg-black/20">
                <button
                    onClick={onBack}
                    className="p-2 hover:bg-white/10 rounded-full transition-colors text-white/60 hover:text-white"
                >
                    <ArrowLeft className="w-5 h-5" />
                </button>
                <div>
                    <h2 className="text-xl font-bold text-white">Compose Email</h2>
                    <p className="text-sm text-white/50">To: {candidate.name} ({candidate.email})</p>
                </div>
            </div>

            <div className="flex-1 p-8 overflow-y-auto">
                <div className="max-w-3xl mx-auto space-y-6">

                    {/* Templates */}
                    <div className="flex gap-3 overflow-x-auto pb-2">
                        <button onClick={() => applyTemplate("invite")} className={`px-4 py-2 rounded-lg border text-sm font-medium transition-colors whitespace-nowrap ${template === 'invite' ? 'bg-indigo-500 border-indigo-500 text-white' : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10'}`}>
                            Template: Interview Invite
                        </button>
                        <button onClick={() => applyTemplate("offer")} className={`px-4 py-2 rounded-lg border text-sm font-medium transition-colors whitespace-nowrap ${template === 'offer' ? 'bg-emerald-500 border-emerald-500 text-white' : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10'}`}>
                            Template: Offer
                        </button>
                        <button onClick={() => applyTemplate("reject")} className={`px-4 py-2 rounded-lg border text-sm font-medium transition-colors whitespace-nowrap ${template === 'reject' ? 'bg-red-500 border-red-500 text-white' : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10'}`}>
                            Template: Rejection
                        </button>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <label className="block text-xs uppercase tracking-wider text-white/40 font-semibold mb-2">Subject</label>
                            <input
                                type="text"
                                value={subject}
                                onChange={(e) => setSubject(e.target.value)}
                                className="w-full bg-black/20 border border-white/10 rounded-lg p-3 text-white placeholder:text-white/20 focus:outline-none focus:border-indigo-500 transition-colors"
                                placeholder="Email subject..."
                            />
                        </div>
                        <div>
                            <label className="block text-xs uppercase tracking-wider text-white/40 font-semibold mb-2">Message</label>
                            <textarea
                                value={body}
                                onChange={(e) => setBody(e.target.value)}
                                rows={10}
                                className="w-full bg-black/20 border border-white/10 rounded-lg p-3 text-white placeholder:text-white/20 focus:outline-none focus:border-indigo-500 transition-colors resize-none"
                                placeholder="Type your message here..."
                            />
                        </div>
                    </div>

                    <div className="flex justify-end pt-4">
                        <button
                            onClick={() => onSend(subject, body)}
                            disabled={!subject || !body}
                            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg font-medium shadow-lg shadow-indigo-900/20 transition-all"
                        >
                            <Send className="w-4 h-4" />
                            Send Email
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
}

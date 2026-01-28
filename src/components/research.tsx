import React from "react";

export function ResearchCard({ topic, themeColor }: { topic: string; themeColor: string }) {
    return (
        <div
            className="p-6 rounded-2xl shadow-2xl backdrop-blur-md bg-white/20 border border-white/30 text-white max-w-md w-full animate-in fade-in zoom-in duration-500"
            style={{ borderLeft: `4px solid ${themeColor}` }}
        >
            <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-white/20 rounded-lg">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <circle cx="11" cy="11" r="8" />
                        <path d="m21 21-4.3-4.3" />
                    </svg>
                </div>
                <h3 className="text-xl font-bold">Researching Topic</h3>
            </div>
            <div className="space-y-3">
                <p className="text-white/80">
                    Looking up information about: <span className="text-white font-semibold">"{topic}"</span>
                </p>
                <div className="flex items-center gap-2 text-sm text-white/60 italic">
                    <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
                    Fetching live data...
                </div>
            </div>
        </div>
    );
}

export function ResearchLogCard({ log, themeColor }: { log: string[]; themeColor: string }) {
    return (
        <div className="mt-8 p-6 rounded-2xl shadow-2xl backdrop-blur-md bg-white/10 border border-white/20 text-white max-w-lg w-full">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" />
                    <path d="M8 7h6" />
                    <path d="M8 11h8" />
                </svg>
                Research Log
            </h3>
            <div className="space-y-4 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                {!log || log.length === 0 ? (
                    <p className="text-white/40 italic text-center py-4">No research entries yet.</p>
                ) : (
                    log.map((entry, i) => (
                        <div
                            key={i}
                            className="p-3 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                        >
                            <p className="text-sm leading-relaxed">{entry}</p>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

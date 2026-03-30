"use client";

import { memo, useEffect, useState } from "react";
import { formatDuration } from "@/lib/quiz-utils";
import type { LeaderboardEntry } from "@/types/quiz";

type LeaderboardPanelProps = {
    initialEntries?: LeaderboardEntry[];
    compact?: boolean;
};

function LeaderboardPanelComponent({ initialEntries = [] }: LeaderboardPanelProps) {
    const [entries, setEntries] = useState<LeaderboardEntry[]>(initialEntries);
    const [error, setError] = useState("");

    useEffect(() => {
        if (initialEntries.length > 0) {
            return;
        }

        let isMounted = true;

        const fetchLeaderboard = async () => {
            try {
                const response = await fetch("/api/leaderboard", { cache: "no-store" });

                if (!response.ok) {
                    throw new Error("Could not load leaderboard.");
                }

                const data = (await response.json()) as { leaderboard: LeaderboardEntry[] };

                if (isMounted) {
                    setEntries(data.leaderboard);
                }
            } catch (fetchError) {
                if (isMounted) {
                    setError(fetchError instanceof Error ? fetchError.message : "Could not load leaderboard.");
                }
            }
        };

        void fetchLeaderboard();

        return () => {
            isMounted = false;
        };
    }, [initialEntries]);

    return (
        <section className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-5 shadow-[0_20px_60px_rgba(2,6,23,0.25)]">
            <div className="mb-4 flex items-center justify-between">
                <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-200">Leaderboard</p>
                    <h2 className="mt-2 text-xl font-semibold text-white">Leaderboard</h2>
                </div>
                <div className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-400">
                    Live
                </div>
            </div>

            {error ? (
                <p className="text-sm text-rose-200">{error}</p>
            ) : entries.length === 0 ? (
                <p className="text-sm text-slate-400">No scores yet. Be the first entry.</p>
            ) : (
                <div className="space-y-3">
                    {entries.map((entry) => (
                        <div
                            key={`${entry.userName}-${entry.submittedAt}-${entry.rank}`}
                            className="rounded-2xl border border-white/10 bg-slate-950/40 px-4 py-3"
                        >
                            <div className="flex items-center justify-between gap-4">
                                <div className="flex min-w-0 items-center gap-3">
                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-sm font-medium text-white">
                                        #{entry.rank}
                                    </div>
                                    <div className="min-w-0">
                                        <p className="truncate text-base font-medium text-white">{entry.userName}</p>
                                        <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
                                            Retry {entry.retryCount + 1}
                                        </p>
                                    </div>
                                </div>

                                <div className="text-right">
                                    <p className="text-base font-medium text-emerald-200">
                                        {entry.score}/{entry.totalQuestions}
                                    </p>
                                    <p className="text-sm text-slate-400">
                                        {entry.percentage}% - {formatDuration(entry.totalTimeSeconds)}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
}

const LeaderboardPanel = memo(LeaderboardPanelComponent);
export default LeaderboardPanel;

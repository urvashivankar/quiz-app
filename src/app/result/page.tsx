import Link from "next/link";
import LeaderboardPanel from "@/components/LeaderboardPanel";
import { getAttemptById, getLeaderboard, getUserAnalytics } from "@/lib/quiz-store";
import { formatDuration, getPerformanceLabel } from "@/lib/quiz-utils";

type ResultPageProps = {
    searchParams: Promise<{
        attemptId?: string;
    }>;
};

export default async function ResultPage({ searchParams }: ResultPageProps) {
    const params = await searchParams;
    const attempt = params.attemptId ? getAttemptById(params.attemptId) : null;

    if (!attempt) {
        return (
            <main className="flex min-h-screen items-center justify-center px-6 py-12 text-slate-100">
                <div className="app-frame w-full max-w-2xl rounded-[2rem] p-8 text-center">
                    <h1 className="text-3xl font-semibold text-white">Result not found</h1>
                    <div className="mt-8 flex justify-center gap-4">
                        <Link
                            href="/"
                            className="rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-4 text-base font-medium text-white"
                        >
                            Back Home
                        </Link>
                    </div>
                </div>
            </main>
        );
    }

    const analytics = getUserAnalytics(attempt.userId);
    const leaderboard = getLeaderboard(6);
    const feedback = getPerformanceLabel(attempt.percentage);

    return (
        <main className="relative min-h-screen overflow-hidden px-6 py-12 text-slate-100">
            <div className="absolute -left-16 top-16 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl" />
            <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-emerald-300/10 blur-3xl" />

            <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[1fr_0.95fr]">
                <section className="app-frame rounded-[2rem] p-6 sm:p-8">
                    <p className="eyebrow rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em]">
                        Result
                    </p>
                    <h1 className="mt-5 text-3xl font-semibold text-white">
                        {attempt.score}/{attempt.totalQuestions}
                    </h1>
                    <p className="mt-3 text-sm text-slate-400">
                        {attempt.percentage}% - {feedback}
                    </p>

                    <div className="mt-8 grid gap-4 sm:grid-cols-3">
                        <div className="stat-tile rounded-2xl p-5">
                            <p className="text-xs uppercase tracking-[0.22em] text-slate-500">Time</p>
                            <p className="mt-3 text-xl font-semibold text-white">{formatDuration(attempt.totalTimeSeconds)}</p>
                        </div>
                        <div className="stat-tile rounded-2xl p-5">
                            <p className="text-xs uppercase tracking-[0.22em] text-slate-500">Retry</p>
                            <p className="mt-3 text-xl font-semibold text-white">{attempt.retryCount + 1}</p>
                        </div>
                        <div className="stat-tile rounded-2xl p-5">
                            <p className="text-xs uppercase tracking-[0.22em] text-slate-500">User</p>
                            <p className="mt-3 text-xl font-semibold text-white">{attempt.userName}</p>
                        </div>
                    </div>

                    {analytics ? (
                        <div className="mt-8 grid gap-4 sm:grid-cols-3">
                            <div className="stat-tile rounded-2xl p-5">
                                <p className="text-xs uppercase tracking-[0.22em] text-slate-500">Attempts</p>
                                <p className="mt-3 text-xl font-semibold text-white">{analytics.attempts}</p>
                            </div>
                            <div className="stat-tile rounded-2xl p-5">
                                <p className="text-xs uppercase tracking-[0.22em] text-slate-500">Best</p>
                                <p className="mt-3 text-xl font-semibold text-white">{analytics.bestPercentage}%</p>
                            </div>
                            <div className="stat-tile rounded-2xl p-5">
                                <p className="text-xs uppercase tracking-[0.22em] text-slate-500">Average</p>
                                <p className="mt-3 text-xl font-semibold text-white">{analytics.averagePercentage}%</p>
                            </div>
                        </div>
                    ) : null}

                    <div className="mt-8 flex flex-wrap gap-4">
                        <Link
                            href="/quiz"
                            className="shine-button rounded-2xl bg-gradient-to-r from-emerald-300 via-cyan-300 to-amber-200 px-7 py-4 text-base font-medium text-slate-950 transition hover:-translate-y-0.5"
                        >
                            Retry
                        </Link>
                        <Link
                            href="/"
                            className="rounded-2xl border border-white/15 bg-white/[0.03] px-7 py-4 text-base font-medium text-white transition hover:bg-white/[0.06]"
                        >
                            Home
                        </Link>
                    </div>
                </section>

                <LeaderboardPanel initialEntries={leaderboard} />
            </div>
        </main>
    );
}

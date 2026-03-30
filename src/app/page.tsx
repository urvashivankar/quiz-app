"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import LeaderboardPanel from "@/components/LeaderboardPanel";

const USER_STORAGE_KEY = "quiz-app-user";

export default function HomePage() {
    const router = useRouter();
    const [name, setName] = useState("");

    useEffect(() => {
        const storedUser = window.localStorage.getItem(USER_STORAGE_KEY);

        if (!storedUser) {
            return;
        }

        const parsedUser = JSON.parse(storedUser) as { name: string };
        setName(parsedUser.name);
    }, []);

    const startQuiz = () => {
        const trimmedName = name.trim();

        if (!trimmedName) {
            return;
        }

        const existingUser = window.localStorage.getItem(USER_STORAGE_KEY);
        const userId = existingUser ? (JSON.parse(existingUser) as { id: string }).id : crypto.randomUUID();

        window.localStorage.setItem(
            USER_STORAGE_KEY,
            JSON.stringify({
                id: userId,
                name: trimmedName,
            })
        );

        router.push("/quiz");
    };

    return (
        <main className="relative min-h-screen overflow-hidden px-6 py-12 text-slate-100">
            <div className="absolute inset-x-0 top-10 mx-auto h-56 w-[80vw] max-w-5xl rounded-full bg-emerald-300/10 blur-3xl" />
            <div className="absolute -left-20 top-1/3 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl" />
            <div className="absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-amber-300/10 blur-3xl" />

            <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[0.95fr_1.05fr]">
                <section className="app-frame rounded-[2rem] p-6 sm:p-8">
                    <p className="eyebrow rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em]">
                        Next.js Quiz App
                    </p>
                    <h1 className="mt-5 max-w-3xl text-3xl font-semibold text-white">
                        Engineered for Speed. Designed for Focus.
                    </h1>
                    <p className="mt-4 max-w-2xl text-sm text-slate-400">
                        Track your performance, challenge your speed, and improve with every attempt.
                    </p>

                    <div className="mt-8 space-y-4">
                        <input
                            value={name}
                            onChange={(event) => setName(event.target.value)}
                            onKeyDown={(event) => {
                                if (event.key === "Enter") {
                                    startQuiz();
                                }
                            }}
                            placeholder="Your name"
                            className="w-full rounded-2xl border border-white/10 bg-white/[0.05] px-5 py-4 text-base font-medium text-white outline-none transition placeholder:text-slate-500 focus:border-emerald-300/35"
                        />

                        <button
                            type="button"
                            onClick={startQuiz}
                            disabled={!name.trim()}
                            className="shine-button w-full rounded-2xl bg-gradient-to-r from-emerald-300 via-cyan-300 to-amber-200 px-6 py-4 text-base font-medium text-slate-950 transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            Start Challenge
                        </button>
                    </div>

                    <p className="mt-4 text-sm text-slate-400">
                        10-second rounds - Instant feedback - Performance tracking
                    </p>
                </section>

                <LeaderboardPanel />
            </div>
        </main>
    );
}

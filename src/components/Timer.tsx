"use client";

import { memo, useEffect, useRef, useState } from "react";

type TimerProps = {
    durationSeconds: number;
    onExpire: () => void;
    isPaused?: boolean;
    questionNumber: number;
    totalQuestions: number;
};

function TimerComponent({ durationSeconds, onExpire, isPaused = false, questionNumber, totalQuestions }: TimerProps) {
    const [timeLeft, setTimeLeft] = useState(durationSeconds);
    const hasExpiredRef = useRef(false);

    useEffect(() => {
        setTimeLeft(durationSeconds);
        hasExpiredRef.current = false;
    }, [durationSeconds]);

    useEffect(() => {
        if (isPaused) {
            return;
        }

        if (timeLeft <= 0 && !hasExpiredRef.current) {
            hasExpiredRef.current = true;
            onExpire();
            return;
        }

        const intervalId = window.setInterval(() => {
            setTimeLeft((previousTime) => Math.max(0, previousTime - 1));
        }, 1000);

        return () => {
            window.clearInterval(intervalId);
        };
    }, [isPaused, onExpire, timeLeft]);

    const progress = (timeLeft / durationSeconds) * 100;
    const isUrgent = timeLeft <= 3;
    return (
        <div className="space-y-3">
            <div className="flex items-center justify-between">
                <span className="text-sm text-slate-400">
                    Question {questionNumber} / {totalQuestions}
                </span>
                <span className={`text-lg font-semibold ${isUrgent ? "text-rose-400" : "text-emerald-300"}`}>
                    ⏱ {timeLeft}s
                </span>
            </div>

            <div className="h-1 overflow-hidden rounded-full bg-white/10">
                <div
                    className={`h-1 rounded-full transition-all duration-1000 ${
                        isUrgent ? "bg-rose-400" : "bg-emerald-300"
                    }`}
                    style={{ width: `${progress}%` }}
                />
            </div>
        </div>
    );
}

const Timer = memo(TimerComponent);
export default Timer;

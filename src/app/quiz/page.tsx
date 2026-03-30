"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import ProgressBar from "@/components/ProgressBar";
import QuestionCard from "@/components/QuestionCard";
import Timer from "@/components/Timer";
import { QUESTION_DURATION_SECONDS } from "@/lib/quiz-utils";
import type { PublicQuizQuestion, QuizAnswerSummary, QuizSubmissionPayload } from "@/types/quiz";

const USER_STORAGE_KEY = "quiz-app-user";
const REVEAL_DURATION_MS = 1300;

export default function QuizPage() {
    const router = useRouter();
    const [questions, setQuestions] = useState<PublicQuizQuestion[]>([]);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [submissionError, setSubmissionError] = useState("");
    const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
    const [correctAnswer, setCorrectAnswer] = useState<string | null>(null);
    const [isLocked, setIsLocked] = useState(false);
    const [timedOut, setTimedOut] = useState(false);
    const [questionDurationSeconds, setQuestionDurationSeconds] = useState(QUESTION_DURATION_SECONDS);
    const [user, setUser] = useState<{ id: string; name: string } | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const scoreRef = useRef(0);
    const answersRef = useRef<QuizAnswerSummary[]>([]);
    const quizStartedAtRef = useRef<number>(Date.now());
    const questionStartedAtRef = useRef<number>(Date.now());
    const revealTimeoutRef = useRef<number | null>(null);

    useEffect(() => {
        const storedUser = window.localStorage.getItem(USER_STORAGE_KEY);

        if (!storedUser) {
            router.replace("/");
            return;
        }

        const parsedUser = JSON.parse(storedUser) as { id: string; name: string };
        setUser(parsedUser);
        quizStartedAtRef.current = Date.now();
        questionStartedAtRef.current = Date.now();
    }, [router]);

    const resetQuestionState = useCallback(() => {
        setSelectedAnswer(null);
        setCorrectAnswer(null);
        setIsLocked(false);
        setTimedOut(false);
        questionStartedAtRef.current = Date.now();
    }, []);

    const submitQuiz = useCallback(
        async (finalScore: number, finalAnswers: QuizAnswerSummary[]) => {
            if (!user) {
                return;
            }

            try {
                setIsSubmitting(true);
                setSubmissionError("");

                const totalTimeSeconds = Math.max(1, Math.round((Date.now() - quizStartedAtRef.current) / 1000));
                const payload: QuizSubmissionPayload = {
                    userId: user.id,
                    userName: user.name,
                    score: finalScore,
                    totalQuestions: questions.length,
                    percentage: Math.round((finalScore / questions.length) * 100),
                    totalTimeSeconds,
                    answers: finalAnswers,
                };

                const response = await fetch("/api/results", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(payload),
                });

                if (!response.ok) {
                    throw new Error("Could not save your quiz result.");
                }

                const data = (await response.json()) as { attempt: { id: string } };
                router.push(`/result?attemptId=${data.attempt.id}`);
            } catch (submitError) {
                setSubmissionError(
                    submitError instanceof Error ? submitError.message : "Could not save your quiz result."
                );
                setIsSubmitting(false);
            }
        },
        [questions.length, router, user]
    );

    const goToNextStep = useCallback(
        (nextScore: number, nextAnswers: QuizAnswerSummary[]) => {
            const isLastQuestion = currentQuestionIndex >= questions.length - 1;

            if (isLastQuestion) {
                void submitQuiz(nextScore, nextAnswers);
                return;
            }

            setCurrentQuestionIndex((previousIndex) => previousIndex + 1);
            resetQuestionState();
        },
        [currentQuestionIndex, questions.length, resetQuestionState, submitQuiz]
    );

    const lockAnswer = useCallback(
        (nextSelectedAnswer: string | null, didTimeout: boolean) => {
            const currentQuestion = questions[currentQuestionIndex];

            if (!currentQuestion || isLocked || isSubmitting) {
                return;
            }

            const timeSpentSeconds = Math.max(1, Math.round((Date.now() - questionStartedAtRef.current) / 1000));
            const isCorrect = nextSelectedAnswer === currentQuestion.correctAnswer;
            const answerSummary: QuizAnswerSummary = {
                questionId: currentQuestion.id,
                question: currentQuestion.question,
                selectedAnswer: nextSelectedAnswer,
                correctAnswer: currentQuestion.correctAnswer,
                isCorrect,
                timedOut: didTimeout,
                timeSpentSeconds,
                explanation: currentQuestion.explanation,
            };

            const nextAnswers = [...answersRef.current, answerSummary];
            answersRef.current = nextAnswers;

            const nextScore = isCorrect ? scoreRef.current + 1 : scoreRef.current;
            scoreRef.current = nextScore;

            setSelectedAnswer(nextSelectedAnswer);
            setCorrectAnswer(currentQuestion.correctAnswer);
            setTimedOut(didTimeout);
            setIsLocked(true);
            setScore(nextScore);

            revealTimeoutRef.current = window.setTimeout(() => {
                goToNextStep(nextScore, nextAnswers);
            }, REVEAL_DURATION_MS);
        },
        [currentQuestionIndex, goToNextStep, isLocked, isSubmitting, questions]
    );

    useEffect(() => {
        let isMounted = true;

        const fetchQuestions = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await fetch("/api/questions", { cache: "no-store" });

                if (!response.ok) {
                    throw new Error("Failed to fetch questions.");
                }

                const data = (await response.json()) as {
                    questions?: PublicQuizQuestion[];
                    questionDurationSeconds?: number;
                };

                if (!data.questions || data.questions.length === 0) {
                    throw new Error("No questions were returned by the server.");
                }

                if (isMounted) {
                    setQuestions(data.questions);
                    setQuestionDurationSeconds(data.questionDurationSeconds ?? QUESTION_DURATION_SECONDS);
                }
            } catch (fetchError) {
                if (isMounted) {
                    setError(
                        fetchError instanceof Error ? fetchError.message : "Something went wrong while loading the quiz."
                    );
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        void fetchQuestions();

        return () => {
            isMounted = false;
        };
    }, []);

    useEffect(() => {
        return () => {
            if (revealTimeoutRef.current) {
                window.clearTimeout(revealTimeoutRef.current);
            }
        };
    }, []);

    const currentQuestion = questions[currentQuestionIndex];
    const totalQuestions = questions.length;
    const completionPercentage = totalQuestions === 0 ? 0 : (currentQuestionIndex / totalQuestions) * 100;

    const progressLabel = useMemo(() => {
        if (totalQuestions === 0) {
            return "Question 0 of 0";
        }

        return `Question ${currentQuestionIndex + 1} of ${totalQuestions}`;
    }, [currentQuestionIndex, totalQuestions]);

    const answeredCount = answersRef.current.length;

    if (loading) {
        return (
            <main className="flex min-h-screen items-center justify-center px-6 py-12 text-slate-100">
                <div className="app-frame w-full max-w-3xl rounded-[2rem] p-8 text-center">
                    <div className="mx-auto mb-5 h-14 w-14 animate-spin rounded-full border-[5px] border-emerald-300/15 border-t-emerald-300" />
                    <p className="eyebrow mx-auto mb-4 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em]">
                        Preparing your challenge
                    </p>
                    <h1 className="text-3xl font-semibold text-white">Loading quiz data...</h1>
                    <p className="mx-auto mt-4 max-w-xl text-sm text-slate-400">
                        Fetching questions from the API route and building the timed quiz experience.
                    </p>
                </div>
            </main>
        );
    }

    if (error) {
        return (
            <main className="flex min-h-screen items-center justify-center px-6 py-12 text-slate-100">
                <div className="app-frame w-full max-w-3xl rounded-[2rem] border-rose-300/20 p-8 text-center">
                    <p className="mb-4 inline-flex rounded-full border border-rose-300/20 bg-rose-300/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-rose-200">
                        Recovery state
                    </p>
                    <h1 className="text-3xl font-semibold text-white">Unable to load the quiz</h1>
                    <p className="mx-auto mt-4 max-w-xl text-sm text-slate-400">{error}</p>
                    <button
                        type="button"
                        onClick={() => window.location.reload()}
                        className="shine-button mt-8 rounded-2xl bg-gradient-to-r from-rose-300 to-amber-200 px-6 py-4 text-sm font-bold uppercase tracking-[0.16em] text-slate-950 transition hover:-translate-y-0.5"
                    >
                        Try Again
                    </button>
                </div>
            </main>
        );
    }

    if (!currentQuestion) {
        return (
            <main className="flex min-h-screen items-center justify-center px-6 py-12 text-slate-100">
                <div className="app-frame w-full max-w-3xl rounded-[2rem] p-8 text-center">
                    <h1 className="text-3xl font-semibold text-white">No questions available</h1>
                    <p className="mx-auto mt-4 max-w-xl text-sm text-slate-400">
                        The quiz is ready, but there is no question data to render right now.
                    </p>
                </div>
            </main>
        );
    }

    return (
        <main className="relative min-h-screen overflow-hidden px-6 py-8 text-slate-100 sm:py-10">
            <div className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl" />
            <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-emerald-300/10 blur-3xl" />
            <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-amber-200/10 blur-3xl" />

            <div className="mx-auto flex w-full max-w-5xl flex-col gap-6">
                <div className="app-frame rounded-[2rem] p-6">
                    <Timer
                        key={currentQuestion.id}
                        durationSeconds={questionDurationSeconds}
                        isPaused={isLocked || isSubmitting}
                        questionNumber={currentQuestionIndex + 1}
                        totalQuestions={totalQuestions}
                        onExpire={() => lockAnswer(null, true)}
                    />

                    <div className="mt-4">
                        <ProgressBar value={completionPercentage} />
                    </div>
                </div>

                <div className="grid gap-6 lg:grid-cols-[1.15fr_0.45fr]">
                    <QuestionCard
                        question={currentQuestion}
                        questionNumber={currentQuestionIndex + 1}
                        totalQuestions={totalQuestions}
                        selectedAnswer={selectedAnswer}
                        correctAnswer={correctAnswer}
                        isLocked={isLocked}
                        timedOut={timedOut}
                        onAnswer={(option) => lockAnswer(option, false)}
                    />

                    <div className="space-y-6">
                        <section className="app-frame rounded-[2rem] p-5">
                            <div className="space-y-3">
                                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-4">
                                    <span className="text-sm text-slate-400">Score</span>
                                    <span className="text-xl font-semibold text-white">{score}</span>
                                </div>
                                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-4">
                                    <span className="text-sm text-slate-400">Answered</span>
                                    <span className="text-xl font-semibold text-white">{answeredCount}</span>
                                </div>
                            </div>

                            {submissionError ? (
                                <div className="mt-4 rounded-2xl border border-rose-300/20 bg-rose-300/10 px-4 py-3 text-sm text-rose-100">
                                    {submissionError}
                                </div>
                            ) : null}
                        </section>
                    </div>
                </div>
            </div>
        </main>
    );
}

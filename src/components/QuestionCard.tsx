import { memo } from "react";
import type { PublicQuizQuestion } from "@/types/quiz";

type QuestionCardProps = {
    question: PublicQuizQuestion;
    questionNumber: number;
    totalQuestions: number;
    selectedAnswer: string | null;
    correctAnswer: string | null;
    isLocked: boolean;
    timedOut: boolean;
    onAnswer: (selectedOption: string) => void;
};

function QuestionCardComponent({
    question,
    questionNumber,
    totalQuestions,
    selectedAnswer,
    correctAnswer,
    isLocked,
    timedOut,
    onAnswer,
}: QuestionCardProps) {
    const getOptionClassName = (option: string) => {
        if (!isLocked) {
            return "border-white/10 bg-[linear-gradient(180deg,rgba(15,23,42,0.85),rgba(7,17,31,0.94))] hover:-translate-y-0.5 hover:border-emerald-300/40 hover:shadow-[0_14px_40px_rgba(2,6,23,0.35)]";
        }

        if (option === correctAnswer) {
            return "border-emerald-300/45 bg-emerald-300/10 text-emerald-50";
        }

        if (option === selectedAnswer && option !== correctAnswer) {
            return "border-rose-300/40 bg-rose-300/10 text-rose-50";
        }

        return "border-white/10 bg-white/[0.03] opacity-70";
    };

    return (
        <section className="app-frame rounded-[2rem] p-6">
            <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div className="max-w-2xl">
                    <h2 className="text-lg font-medium leading-8 text-white">{question.question}</h2>
                    <div className="mt-3 flex flex-wrap gap-2">
                        <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-slate-500">
                            {question.category}
                        </span>
                        <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-slate-500">
                            {question.difficulty}
                        </span>
                    </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-slate-400">
                    {isLocked
                        ? timedOut
                            ? "Time expired. The correct answer is highlighted."
                            : "Answer recorded. The correct option is highlighted."
                        : "Pick the best answer before the timer runs out."}
                </div>
            </div>

            <div className="grid gap-4">
                {question.options.map((option, index) => (
                    <button
                        key={option}
                        type="button"
                        onClick={() => onAnswer(option)}
                        disabled={isLocked}
                        className={`group relative overflow-hidden rounded-[1.25rem] border px-5 py-4 text-left transition duration-300 ${getOptionClassName(
                            option
                        )} ${isLocked ? "cursor-not-allowed" : ""}`}
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-emerald-300/0 via-emerald-300/5 to-amber-200/0 opacity-0 transition group-hover:opacity-100" />
                        <div className="relative flex items-center gap-4">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-xs font-medium text-slate-400 group-hover:border-emerald-300/40 group-hover:text-emerald-100">
                                {String.fromCharCode(65 + index)}
                            </div>
                            <div className="min-w-0">
                                <p className="text-base font-medium text-white">{option}</p>
                                <p className="mt-1 text-sm text-slate-400">
                                    {isLocked && option === correctAnswer
                                        ? question.explanation
                                        : "Tap to lock your answer and continue."}
                                </p>
                            </div>
                        </div>
                    </button>
                ))}
            </div>
        </section>
    );
}

const QuestionCard = memo(QuestionCardComponent);
export default QuestionCard;

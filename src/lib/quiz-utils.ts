import type { LeaderboardEntry, QuizAttempt, QuizQuestion, PublicQuizQuestion, UserAnalytics } from "@/types/quiz";

export const QUESTION_DURATION_SECONDS = 12;

export function getPublicQuestion(question: QuizQuestion): PublicQuizQuestion {
    return {
        id: question.id,
        question: question.question,
        options: question.options,
        correctAnswer: question.correctAnswer,
        category: question.category,
        difficulty: question.difficulty,
        explanation: question.explanation,
    };
}

export function getPerformanceLabel(percentage: number) {
    if (percentage >= 90) return "Excellent";
    if (percentage >= 75) return "Great";
    if (percentage >= 55) return "Good";
    if (percentage >= 35) return "Fair";
    return "Needs Practice";
}

export function formatDuration(totalSeconds: number) {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;

    if (minutes === 0) {
        return `${seconds}s`;
    }

    return `${minutes}m ${seconds.toString().padStart(2, "0")}s`;
}

function getAverage(values: number[]) {
    if (values.length === 0) return 0;
    return Math.round(values.reduce((sum, value) => sum + value, 0) / values.length);
}

export function buildLeaderboardEntries(attempts: QuizAttempt[], limit = 8): LeaderboardEntry[] {
    return [...attempts]
        .sort((left, right) => {
            if (right.percentage !== left.percentage) return right.percentage - left.percentage;
            if (left.totalTimeSeconds !== right.totalTimeSeconds) return left.totalTimeSeconds - right.totalTimeSeconds;
            return new Date(right.submittedAt).getTime() - new Date(left.submittedAt).getTime();
        })
        .slice(0, limit)
        .map((attempt, index) => ({
            rank: index + 1,
            userName: attempt.userName,
            score: attempt.score,
            totalQuestions: attempt.totalQuestions,
            percentage: attempt.percentage,
            totalTimeSeconds: attempt.totalTimeSeconds,
            submittedAt: attempt.submittedAt,
            retryCount: attempt.retryCount,
        }));
}

export function buildUserAnalytics(attempts: QuizAttempt[], userId: string, userName: string): UserAnalytics {
    const percentages = attempts.map((attempt) => attempt.percentage);
    const totalQuizTimeSeconds = attempts.reduce((sum, attempt) => sum + attempt.totalTimeSeconds, 0);
    const bestAttempt = [...attempts].sort((left, right) => right.percentage - left.percentage)[0];
    const latestAttempt = [...attempts].sort(
        (left, right) => new Date(right.submittedAt).getTime() - new Date(left.submittedAt).getTime()
    )[0];

    return {
        userId,
        userName,
        attempts: attempts.length,
        bestScore: bestAttempt?.score ?? 0,
        bestPercentage: bestAttempt?.percentage ?? 0,
        averagePercentage: getAverage(percentages),
        latestPercentage: latestAttempt?.percentage ?? 0,
        latestScore: latestAttempt?.score ?? 0,
        totalQuizTimeSeconds,
        retryCount: Math.max(0, attempts.length - 1),
    };
}

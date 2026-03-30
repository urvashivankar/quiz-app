import { questions } from "@/data/questions";
import { getPublicQuestion, buildLeaderboardEntries, buildUserAnalytics } from "@/lib/quiz-utils";
import type { LeaderboardEntry, PublicQuizQuestion, QuizAttempt, QuizSubmissionPayload, UserAnalytics } from "@/types/quiz";

type QuizStore = {
    attempts: QuizAttempt[];
};

declare global {
    var __quizAppStore: QuizStore | undefined;
}

const seededAttempts: QuizAttempt[] = [
    {
        id: "seed-1",
        userId: "user-ava",
        userName: "Ava",
        score: 5,
        totalQuestions: 5,
        percentage: 100,
        totalTimeSeconds: 28,
        retryCount: 0,
        submittedAt: new Date(Date.now() - 1000 * 60 * 90).toISOString(),
        answers: [],
    },
    {
        id: "seed-2",
        userId: "user-liam",
        userName: "Liam",
        score: 4,
        totalQuestions: 5,
        percentage: 80,
        totalTimeSeconds: 34,
        retryCount: 1,
        submittedAt: new Date(Date.now() - 1000 * 60 * 55).toISOString(),
        answers: [],
    },
    {
        id: "seed-3",
        userId: "user-noah",
        userName: "Noah",
        score: 4,
        totalQuestions: 5,
        percentage: 80,
        totalTimeSeconds: 39,
        retryCount: 0,
        submittedAt: new Date(Date.now() - 1000 * 60 * 22).toISOString(),
        answers: [],
    },
];

function getStore() {
    if (!globalThis.__quizAppStore) {
        globalThis.__quizAppStore = {
            attempts: seededAttempts,
        };
    }

    return globalThis.__quizAppStore;
}

export function getQuestions(): PublicQuizQuestion[] {
    return questions.map(getPublicQuestion);
}

export function saveAttempt(payload: QuizSubmissionPayload) {
    const store = getStore();
    const userAttempts = store.attempts.filter((attempt) => attempt.userId === payload.userId);

    const attempt: QuizAttempt = {
        ...payload,
        id: crypto.randomUUID(),
        retryCount: userAttempts.length,
        submittedAt: new Date().toISOString(),
    };

    store.attempts.unshift(attempt);
    return attempt;
}

export function getAttemptById(attemptId: string) {
    return getStore().attempts.find((attempt) => attempt.id === attemptId) ?? null;
}

export function getLeaderboard(limit = 8): LeaderboardEntry[] {
    return buildLeaderboardEntries(getStore().attempts, limit);
}

export function getUserAnalytics(userId: string): UserAnalytics | null {
    const attempts = getStore().attempts.filter((attempt) => attempt.userId === userId);

    if (attempts.length === 0) {
        return null;
    }

    return buildUserAnalytics(attempts, userId, attempts[0].userName);
}

export interface QuizQuestion {
    id: number;
    question: string;
    options: string[];
    correctAnswer: string;
    category: string;
    difficulty: "Easy" | "Medium" | "Hard";
    explanation: string;
}

export interface PublicQuizQuestion {
    id: number;
    question: string;
    options: string[];
    correctAnswer: string;
    category: string;
    difficulty: "Easy" | "Medium" | "Hard";
    explanation: string;
}

export interface QuizAnswerSummary {
    questionId: number;
    question: string;
    selectedAnswer: string | null;
    correctAnswer: string;
    isCorrect: boolean;
    timedOut: boolean;
    timeSpentSeconds: number;
    explanation: string;
}

export interface QuizSubmissionPayload {
    userId: string;
    userName: string;
    score: number;
    totalQuestions: number;
    percentage: number;
    totalTimeSeconds: number;
    answers: QuizAnswerSummary[];
}

export interface QuizAttempt extends QuizSubmissionPayload {
    id: string;
    submittedAt: string;
    retryCount: number;
}

export interface LeaderboardEntry {
    rank: number;
    userName: string;
    score: number;
    totalQuestions: number;
    percentage: number;
    totalTimeSeconds: number;
    submittedAt: string;
    retryCount: number;
}

export interface UserAnalytics {
    userId: string;
    userName: string;
    attempts: number;
    bestScore: number;
    bestPercentage: number;
    averagePercentage: number;
    latestPercentage: number;
    latestScore: number;
    totalQuizTimeSeconds: number;
    retryCount: number;
}

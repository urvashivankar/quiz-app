import { NextResponse } from "next/server";
import { saveAttempt, getUserAnalytics } from "@/lib/quiz-store";
import { getPerformanceLabel } from "@/lib/quiz-utils";
import type { QuizSubmissionPayload } from "@/types/quiz";

function isValidSubmission(payload: QuizSubmissionPayload) {
    return (
        payload.userId &&
        payload.userName &&
        payload.totalQuestions > 0 &&
        payload.score >= 0 &&
        payload.percentage >= 0 &&
        payload.answers.length > 0
    );
}

export async function POST(request: Request) {
    try {
        const payload = (await request.json()) as QuizSubmissionPayload;

        if (!isValidSubmission(payload)) {
            return NextResponse.json({ message: "Invalid submission payload." }, { status: 400 });
        }

        const attempt = saveAttempt(payload);
        const analytics = getUserAnalytics(payload.userId);

        return NextResponse.json({
            attempt,
            analytics,
            feedback: getPerformanceLabel(payload.percentage),
        });
    } catch {
        return NextResponse.json({ message: "Unable to save quiz results." }, { status: 500 });
    }
}

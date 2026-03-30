import { NextResponse } from "next/server";
import { getQuestions } from "@/lib/quiz-store";
import { QUESTION_DURATION_SECONDS } from "@/lib/quiz-utils";

export async function GET() {
    try {
        return NextResponse.json({
            questions: getQuestions(),
            questionDurationSeconds: QUESTION_DURATION_SECONDS,
        });
    } catch {
        return NextResponse.json({ message: "Failed to load questions." }, { status: 500 });
    }
}

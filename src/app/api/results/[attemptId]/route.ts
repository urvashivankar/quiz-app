import { NextResponse } from "next/server";
import { getAttemptById, getUserAnalytics } from "@/lib/quiz-store";
import { getPerformanceLabel } from "@/lib/quiz-utils";

type RouteContext = {
    params: Promise<{
        attemptId: string;
    }>;
};

export async function GET(_request: Request, { params }: RouteContext) {
    const { attemptId } = await params;
    const attempt = getAttemptById(attemptId);

    if (!attempt) {
        return NextResponse.json({ message: "Attempt not found." }, { status: 404 });
    }

    return NextResponse.json({
        attempt,
        analytics: getUserAnalytics(attempt.userId),
        feedback: getPerformanceLabel(attempt.percentage),
    });
}

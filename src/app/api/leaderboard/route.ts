import { NextResponse } from "next/server";
import { getLeaderboard } from "@/lib/quiz-store";

export async function GET() {
    try {
        return NextResponse.json({
            leaderboard: getLeaderboard(),
        });
    } catch {
        return NextResponse.json({ message: "Unable to load leaderboard." }, { status: 500 });
    }
}

import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Submission from "@/models/Submission";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await dbConnect();

    const submissions = await Submission.find({})
      .sort({ created_at: -1 })
      .limit(50)
      .select("name age urgency symptoms ai_summary created_at")
      .lean();

    const formatted = submissions.map((s: Record<string, unknown>) => {
      let parsedAI = null;
      if (s.ai_summary && typeof s.ai_summary === "string") {
        try {
          parsedAI = JSON.parse(s.ai_summary as string);
        } catch {
          parsedAI = { summary: s.ai_summary };
        }
      }
      return {
        ...s,
        _id: String(s._id),
        ai_response: parsedAI,
      };
    });

    return NextResponse.json({ success: true, submissions: formatted });
  } catch (error) {
    console.error("Submissions fetch error:", error);
    return NextResponse.json(
      { error: "Failed to fetch submissions" },
      { status: 500 }
    );
  }
}

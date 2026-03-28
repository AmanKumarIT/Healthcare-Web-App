import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Submission from "@/models/Submission";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  try {
    await dbConnect();

    const body = await request.json();
    const { name, age, contact, symptoms, urgency } = body;

    const errors: string[] = [];

    if (!name || name.trim().length === 0)
      errors.push("Name is required");
    if (!age || isNaN(Number(age)) || Number(age) < 1 || Number(age) > 120)
      errors.push("A valid age between 1 and 120 is required");
    if (!contact || contact.trim().length === 0)
      errors.push("Contact information is required");
    if (!symptoms || symptoms.trim().length < 10)
      errors.push("Please describe your symptoms in at least 10 characters");
    if (!urgency || !["low", "medium", "high", "emergency"].includes(urgency))
      errors.push("A valid urgency level is required");

    if (errors.length > 0) {
      return NextResponse.json({ error: errors.join(". ") }, { status: 400 });
    }

    let aiSummaryText = "";
    let aiResponse = null;

    try {
      const baseUrl =
        process.env.NEXT_PUBLIC_BASE_URL ||
        (process.env.VERCEL_URL
          ? `https://${process.env.VERCEL_URL}`
          : "http://localhost:3000");

      const aiRes = await fetch(`${baseUrl}/api/ai-summary`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ symptoms, urgency }),
      });

      if (aiRes.ok) {
        aiResponse = await aiRes.json();
        aiSummaryText = JSON.stringify(aiResponse);
      }
    } catch (aiError) {
      console.error("AI summary fetch failed:", aiError);
    }

    const submission = await Submission.create({
      name: name.trim(),
      age: Number(age),
      contact: contact.trim(),
      symptoms: symptoms.trim(),
      urgency,
      ai_summary: aiSummaryText,
      created_at: new Date(),
    });

    return NextResponse.json({
      success: true,
      id: submission._id.toString(),
      ai_response: aiResponse,
      message: "Your information has been submitted successfully.",
    });
  } catch (error) {
    console.error("Submit API error:", error);
    return NextResponse.json(
      { error: "An error occurred while processing your submission. Please try again." },
      { status: 500 }
    );
  }
}

import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  try {
    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    const body = await request.json();
    const { symptoms, urgency } = body;

    if (!symptoms || symptoms.trim().length === 0) {
      return NextResponse.json(
        { error: "Symptoms are required for AI analysis" },
        { status: 400 }
      );
    }

    const prompt = `You are a medical assistant for an NGO healthcare support system. A patient has reported the following information:

Reported Urgency Level: ${urgency || "not specified"}
Symptoms: ${symptoms}

Please respond in the following JSON format exactly:
{
  "summary": "A clear 2-3 sentence summary of the symptoms",
  "urgency_suggestion": "low" | "medium" | "high" | "emergency",
  "advice": [
    "Precaution or advice point 1",
    "Precaution or advice point 2",
    "Precaution or advice point 3",
    "Precaution or advice point 4"
  ],
  "disclaimer": "A brief medical disclaimer"
}

Urgency levels:
- low: Minor symptoms, no immediate danger
- medium: Concerning symptoms, seek care within 24-48 hours
- high: Serious symptoms, seek care today
- emergency: Life-threatening, call emergency services immediately

Summarize the symptoms, suggest urgency (low/medium/high/emergency), and give basic precautions. Keep advice practical and accessible for patients in low-resource settings.`;

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content:
            "You are a helpful medical assistant for an NGO healthcare support app. Always respond with valid JSON only. Never add markdown code fences or extra text.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.3,
      max_tokens: 500,
    });

    const rawContent = completion.choices[0]?.message?.content || "";

    let aiResponse;
    try {
      aiResponse = JSON.parse(rawContent);
    } catch {
      aiResponse = {
        summary: rawContent,
        urgency_suggestion: urgency || "medium",
        advice: [
          "Please consult a healthcare professional",
          "Monitor your symptoms closely",
          "Stay hydrated and rest",
          "Seek emergency care if symptoms worsen",
        ],
        disclaimer:
          "This is AI-generated advice. Please consult a qualified doctor for proper diagnosis.",
      };
    }

    return NextResponse.json({ success: true, ...aiResponse });
  } catch (error) {
    console.error("OpenAI API error:", error);
    return NextResponse.json(
      { error: "Failed to generate AI response. Please try again." },
      { status: 500 }
    );
  }
}

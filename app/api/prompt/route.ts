import { HiteshSirPrompt, PiyushSirPrompt } from "@/lib/utils/persona.prompt";
import { result } from "@/lib/services/ai.service";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const userQuestion = body.userQuestion || body.question || body.prompt;
    const persona = body.persona || body.teacher || body.role;

    if (!userQuestion) {
      return NextResponse.json(
        { error: "Missing required parameter: userQuestion, question, or prompt" },
        { status: 400 }
      );
    }

    if (!persona) {
      return NextResponse.json(
        { error: "Missing required parameter: persona, teacher, or role" },
        { status: 400 }
      );
    }

    let teacherPrompt = "";
    const personaLower = persona.toLowerCase();
    if (personaLower === "hitesh" || personaLower === "hiteshsir") {
      teacherPrompt = HiteshSirPrompt;
    } else if (personaLower === "piyush" || personaLower === "piyushsir") {
      teacherPrompt = PiyushSirPrompt;
    } else {
      return NextResponse.json(
        { error: "Invalid persona. Valid options are 'hitesh' or 'piyush'" },
        { status: 400 }
      );
    }

    const responseText = await result(userQuestion, teacherPrompt);

    return NextResponse.json({
      success: true,
      persona: personaLower,
      response: responseText,
    });
  } catch (error: any) {
    console.error("Error in /api/prompt:", error);
    return NextResponse.json(
      { error: error.message || "An internal server error occurred" },
      { status: 500 }
    );
  }
}

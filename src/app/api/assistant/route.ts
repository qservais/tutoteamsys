import { NextResponse } from "next/server";
import { z } from "zod";

import { mockAiProvider } from "@/lib/ai/provider";

const RequestSchema = z.object({ question: z.string().trim().min(1).max(500) });

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = RequestSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Question invalide." }, { status: 400 });
  }

  const answer = await mockAiProvider.answer(parsed.data.question);
  return NextResponse.json(answer);
}

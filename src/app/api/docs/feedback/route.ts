import { NextResponse } from "next/server";
import { z } from "zod";
import { withDb } from "@/db";
import { docFeedback } from "@/db/schema";

const feedbackSchema = z.object({
  slug: z.string().trim().min(1).max(120),
  helpful: z.boolean(),
  comment: z.string().trim().max(1000).optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = feedbackSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid feedback payload" },
        { status: 400 }
      );
    }

    const [saved] = await withDb((db) => db
      .insert(docFeedback)
      .values({
        slug: parsed.data.slug,
        helpful: parsed.data.helpful,
        comment: parsed.data.comment || null,
      })
      .returning({ id: docFeedback.id }));

    return NextResponse.json({ success: true, id: saved.id }, { status: 201 });
  } catch (error) {
    console.error("Failed to save docs feedback:", error);
    return NextResponse.json(
      { error: "Failed to save feedback" },
      { status: 500 }
    );
  }
}

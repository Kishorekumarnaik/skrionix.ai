import { NextResponse } from "next/server";
import { z } from "zod";
import { withDb } from "@/db";
import { newsletterSubscribers } from "@/db/schema";

const newsletterSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address").max(160),
  source: z.string().trim().max(60).optional().default("footer"),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = newsletterSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    await withDb((db) => db
      .insert(newsletterSubscribers)
      .values({
        email: parsed.data.email.toLowerCase(),
        source: parsed.data.source,
      })
      .onConflictDoNothing({ target: newsletterSubscribers.email }));

    return NextResponse.json(
      { success: true, message: "Subscribed to Skrionix product updates." },
      { status: 201 }
    );
  } catch (error) {
    console.error("Newsletter subscription error:", error);
    return NextResponse.json(
      { error: "Unable to subscribe right now." },
      { status: 500 }
    );
  }
}

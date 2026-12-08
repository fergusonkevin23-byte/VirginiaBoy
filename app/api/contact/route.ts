import { NextResponse } from "next/server";
import { formResultPage, isValidEmail, readField, readSubmission } from "@/lib/forms";

function validate(fields: Record<string, string>): string | null {
  const name = readField(fields.name ?? null, 100);
  const email = readField(fields.email ?? null, 254);
  const message = readField(fields.message ?? null, 2000);
  if (name.length < 1) return "Enter your name.";
  if (!isValidEmail(email)) return "Enter a valid email address.";
  if (message.length < 1) return "Enter a message.";
  return null;
}

const success =
  "Thanks. This inbox is not connected, so the message was checked and then discarded. It was not emailed or stored.";

export function GET() {
  return NextResponse.json({ error: "Method not allowed." }, { status: 405 });
}

export async function POST(request: Request) {
  const submission = await readSubmission(request);
  if (!submission) {
    return NextResponse.json(
      { ok: false, message: "The form could not be read." },
      { status: 400 },
    );
  }

  const error = validate(submission.fields);
  if (submission.json) {
    return NextResponse.json(
      error ? { ok: false, message: error } : { ok: true, message: success },
      { status: error ? 400 : 200 },
    );
  }

  return formResultPage({
    title: error ? "Check the form" : "Message received",
    message: error ?? success,
    status: error ? 400 : 200,
  });
}

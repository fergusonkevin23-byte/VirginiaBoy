import { NextResponse } from "next/server";
import { formResultPage, isValidEmail, readSubmission } from "@/lib/forms";

const success =
  "Thanks. The newsletter provider is not connected yet, so this address was not stored or forwarded.";
const invalid = "Enter a valid email address.";

export function GET() {
  return NextResponse.json({ error: "Method not allowed." }, { status: 405 });
}

export async function POST(request: Request) {
  const submission = await readSubmission(request);
  const email = submission?.fields.email ?? "";
  const ok = isValidEmail(email);

  if (submission?.json) {
    return NextResponse.json(
      ok ? { ok: true, message: success } : { ok: false, message: invalid },
      { status: ok ? 200 : 400 },
    );
  }

  return formResultPage({
    title: ok ? "Signup received" : "Check the email",
    message: ok ? success : invalid,
    status: ok ? 200 : 400,
  });
}

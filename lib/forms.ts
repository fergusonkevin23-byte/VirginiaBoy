const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(value: string): boolean {
  const email = value.trim();
  return email.length <= 254 && EMAIL_PATTERN.test(email);
}

export function readField(value: FormDataEntryValue | null, max: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

export function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function formResultPage(options: {
  title: string;
  message: string;
  status: number;
}): Response {
  const title = escapeHtml(options.title);
  const message = escapeHtml(options.message);
  const html = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${title} · VirginiaBoy</title>
    <style>
      body { margin: 0; font-family: Georgia, serif; background: #f6f5f2; color: #1a1917; }
      main { max-width: 36rem; margin: 0 auto; padding: 4rem 1.25rem; }
      a { color: inherit; }
    </style>
  </head>
  <body>
    <main>
      <h1>${title}</h1>
      <p>${message}</p>
      <p><a href="/">Back to VirginiaBoy</a></p>
    </main>
  </body>
</html>`;
  return new Response(html, {
    status: options.status,
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}

export async function readSubmission(
  request: Request,
): Promise<{ json: boolean; fields: Record<string, string> } | null> {
  const contentType = request.headers.get("content-type") ?? "";
  try {
    if (contentType.includes("application/json")) {
      const body = (await request.json()) as unknown;
      if (!body || typeof body !== "object") return null;
      const fields: Record<string, string> = {};
      for (const [key, value] of Object.entries(body)) {
        if (typeof value === "string") fields[key] = value;
      }
      return { json: true, fields };
    }
    const form = await request.formData();
    const fields: Record<string, string> = {};
    for (const [key, value] of form.entries()) {
      if (typeof value === "string") fields[key] = value;
    }
    return { json: false, fields };
  } catch {
    return null;
  }
}

"use client";

import { useState } from "react";

export function NewsletterForm() {
  const [message, setMessage] = useState("");
  const [invalid, setInvalid] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const email = String(new FormData(form).get("email") ?? "");
    setMessage("");
    setInvalid(false);
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ email }),
      });
      const data = (await response.json()) as { ok?: boolean; message?: string };
      if (!response.ok || !data.ok) {
        setInvalid(true);
        setMessage(data.message || "Enter a valid email address.");
        return;
      }
      setMessage(
        data.message ||
          "Thanks. The signup provider is not connected, so this address was not stored.",
      );
      form.reset();
    } catch {
      setInvalid(true);
      setMessage("The signup could not be sent. Try again.");
    }
  }

  return (
    <form
      action="/api/newsletter"
      method="post"
      onSubmit={onSubmit}
      className="space-y-3"
    >
      <label htmlFor="newsletter-email" className="block text-sm">
        Email address
        <input
          id="newsletter-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={254}
          className="mt-1 block h-11 w-full border border-border bg-background px-3"
        />
      </label>
      <button
        type="submit"
        className="inline-flex h-11 items-center bg-accent px-4 text-sm text-accent-foreground"
      >
        Sign up
      </button>
      <p className="text-sm text-muted">
        Placeholder. The email provider is not chosen yet, and addresses are not
        stored.
      </p>
      {message ? (
        <p role={invalid ? "alert" : "status"} className={invalid ? "text-sm text-danger" : "text-sm"}>
          {message}
        </p>
      ) : null}
    </form>
  );
}

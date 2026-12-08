"use client";

import { useState } from "react";

export function ContactForm() {
  const [message, setMessage] = useState("");
  const [invalid, setInvalid] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    setMessage("");
    setInvalid(false);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: String(fields.get("name") ?? ""),
          email: String(fields.get("email") ?? ""),
          message: String(fields.get("message") ?? ""),
        }),
      });
      const data = (await response.json()) as { ok?: boolean; message?: string };
      if (!response.ok || !data.ok) {
        setInvalid(true);
        setMessage(data.message || "Check the form and try again.");
        return;
      }
      setMessage(
        data.message ||
          "Thanks. This inbox is not connected, so the message was not delivered.",
      );
      form.reset();
    } catch {
      setInvalid(true);
      setMessage("The message could not be sent. Try again.");
    }
  }

  return (
    <form action="/api/contact" method="post" onSubmit={onSubmit} className="space-y-4">
      <label htmlFor="contact-name" className="block text-sm">
        Name
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          maxLength={100}
          className="mt-1 block h-11 w-full border border-border bg-background px-3"
        />
      </label>
      <label htmlFor="contact-email" className="block text-sm">
        Email
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={254}
          className="mt-1 block h-11 w-full border border-border bg-background px-3"
        />
      </label>
      <label htmlFor="contact-message" className="block text-sm">
        Message
        <textarea
          id="contact-message"
          name="message"
          required
          maxLength={2000}
          rows={6}
          className="mt-1 block w-full border border-border bg-background px-3 py-2"
        />
      </label>
      <button
        type="submit"
        className="inline-flex h-11 items-center bg-accent px-4 text-sm text-accent-foreground"
      >
        Send
      </button>
      <p className="text-sm text-muted">
        Placeholder. Messages are validated and then discarded. Nothing is
        emailed or stored.
      </p>
      {message ? (
        <p role={invalid ? "alert" : "status"} className={invalid ? "text-sm text-danger" : "text-sm"}>
          {message}
        </p>
      ) : null}
    </form>
  );
}

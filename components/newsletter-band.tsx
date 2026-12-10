"use client";

import { useId, useState } from "react";

export function NewsletterBand() {
  const inputId = useId();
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
      setMessage("Thanks. This address was not stored.");
      form.reset();
    } catch {
      setInvalid(true);
      setMessage("The signup could not be sent. Try again.");
    }
  }

  return (
    <section className="newsletter-band" aria-labelledby={`${inputId}-title`}>
      <div>
        <h2 id={`${inputId}-title`}>Subscribe to our newsletter</h2>
        <p>
          Sign up for new pieces and restocks. Placeholder: the email provider is
          not connected, and addresses are not stored.
        </p>
      </div>
      <form className="newsletter-form" action="/api/newsletter" method="post" onSubmit={onSubmit}>
        <label className="sr-only" htmlFor={inputId}>
          Email address
        </label>
        <input
          id={inputId}
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={254}
          placeholder="Enter your email"
        />
        <button type="submit">Subscribe</button>
      </form>
      {message ? (
        <p className="newsletter-status" role={invalid ? "alert" : "status"}>
          {message}
        </p>
      ) : null}
    </section>
  );
}

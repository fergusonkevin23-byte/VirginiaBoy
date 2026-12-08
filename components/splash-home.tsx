"use client";

import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { instagramHandle, instagramUrl } from "@/lib/site";

const DISMISS_KEY = "vb-newsletter-dismissed";
const dismissListeners = new Set<() => void>();

function subscribeDismissed(listener: () => void) {
  dismissListeners.add(listener);
  return () => {
    dismissListeners.delete(listener);
  };
}

function isNewsletterDismissed() {
  return window.localStorage.getItem(DISMISS_KEY) === "1";
}

function dismissNewsletter() {
  window.localStorage.setItem(DISMISS_KEY, "1");
  dismissListeners.forEach((listener) => listener());
}

function InstagramIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function NewsletterBar() {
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
    <form
      className="splash-bar"
      action="/api/newsletter"
      method="post"
      onSubmit={onSubmit}
      aria-label="Newsletter"
    >
      <span>{message || "Subscribe to our newsletter"}</span>
      <input
        name="email"
        type="email"
        required
        maxLength={254}
        autoComplete="email"
        placeholder="Email address"
        aria-label="Email address"
        aria-invalid={invalid || undefined}
      />
      <button type="submit">Submit</button>
      <p className="sr-only" role={invalid ? "alert" : "status"}>
        {message}
      </p>
    </form>
  );
}

export function SplashHome({ header }: { header: ReactNode }) {
  const imageRef = useRef<HTMLImageElement>(null);
  const rootRef = useRef<HTMLElement>(null);
  const dismissed = useSyncExternalStore(
    subscribeDismissed,
    isNewsletterDismissed,
    () => false,
  );

  useLayoutEffect(() => {
    const image = imageRef.current;
    const root = rootRef.current;
    if (!image || !root) return;
    const measure = () => {
      root.style.setProperty("--hw", `${image.getBoundingClientRect().width / 2}px`);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(image);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <main
      id="main"
      tabIndex={-1}
      ref={rootRef}
      className="splash"
      data-bar={dismissed ? "closed" : "open"}
    >
      {header}
      <h1 className="splash-title">Virginia Boy</h1>
      <div className="splash-pic">
        <Image
          ref={imageRef}
          src="/images/hero-original.png"
          alt="Virginia Boy trucker cap, from behind"
          width={1290}
          height={1319}
          priority
          className="splash-hero"
          sizes="(max-width: 600px) 92vw, 640px"
        />
      </div>
      <div className="splash-caption">
        <div className="splash-caption-inner">
          <Link href="/shop" className="splash-enter">
            Enter
          </Link>
          <a
            className="splash-ig"
            href={instagramUrl}
            rel="noopener noreferrer"
          >
            <InstagramIcon />
            {instagramHandle}
          </a>
        </div>
      </div>
      {dismissed ? null : (
        <div className="splash-bar-wrap">
          <NewsletterBar />
          <button type="button" className="splash-bar-close" aria-label="Close" onClick={dismissNewsletter}>
            ×
          </button>
        </div>
      )}
    </main>
  );
}

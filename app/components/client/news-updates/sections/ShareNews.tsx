"use client";

import { useState } from "react";

export default function ShareNews({ title }: { title: string }) {
  const [message, setMessage] = useState("");

  async function share() {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setMessage("Link copied");
    } catch {
      setMessage("Copy the link from your address bar");
    }
  }

  return (
    <div className="relative">
      <button
        type="button"
        aria-label="Share news"
        onClick={share}
        onBlur={() => setMessage("")}
        className="grid size-[47px] cursor-pointer place-items-center rounded-full border border-border-color text-primary transition-colors hover:border-primary hover:bg-primary hover:text-white"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
          <circle cx="5" cy="12" r="3" />
          <circle cx="18" cy="5" r="3" />
          <circle cx="18" cy="19" r="3" />
          <path d="M7.6 10.6 15.4 6.4M7.6 13.4l7.8 4.2" />
        </svg>
      </button>
      <span role="status" className="absolute top-full right-0 mt-1 w-max max-w-[75vw] text-right text-sm">{message}</span>
    </div>
  );
}

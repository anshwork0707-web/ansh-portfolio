"use client";

import { useEffect, useRef, useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [message, setMessage] = useState("");
  const timeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timeout.current), []);
  async function copy() {
    clearTimeout(timeout.current);
    try {
      await navigator.clipboard.writeText(email);
      setMessage("Email copied.");
    } catch {
      setMessage("Copy unavailable. Select the email address above, or open your email app.");
    }
    timeout.current = setTimeout(() => setMessage(""), 4000);
  }
  return <div className="email-copy"><button className="text-link" type="button" onClick={copy} aria-label="Copy email address">Copy email address <span aria-hidden="true">↗</span></button><span role="status">{message}</span></div>;
}

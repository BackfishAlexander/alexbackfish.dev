"use client";

import { useState, useEffect, useCallback } from "react";
import { useAdmin } from "./AdminProvider";

export default function AdminGate() {
  const { isAdmin, login } = useAdmin();
  const [open, setOpen] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Listen for Q pressed 3 times within 800ms
  useEffect(() => {
    if (isAdmin) return;
    const times: number[] = [];
    const handler = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key.toLowerCase() !== "q") {
        times.length = 0;
        return;
      }
      times.push(Date.now());
      while (times.length > 0 && Date.now() - times[0] > 800) times.shift();
      if (times.length >= 3) {
        times.length = 0;
        setOpen(true);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [isAdmin]);

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setError("");
      setSubmitting(true);
      const result = await login(password);
      setSubmitting(false);
      if (result.success) {
        setOpen(false);
        setPassword("");
      } else {
        setError(result.error ?? "login failed");
      }
    },
    [login, password],
  );

  const handleClose = useCallback(() => {
    setOpen(false);
    setPassword("");
    setError("");
  }, []);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80"
      onClick={handleClose}
    >
      <div
        className="terminal-box w-full max-w-[400px]"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="mb-4 text-[#87ff87]">admin authentication</p>
        <form onSubmit={handleSubmit}>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="password"
            autoFocus
            className="w-full"
          />
          {error && <p className="mt-2 text-[#ff87af]">{error}</p>}
          <div className="mt-4 flex gap-3">
            <button type="submit" disabled={submitting}>
              {submitting ? "verifying..." : "authenticate"}
            </button>
            <button type="button" onClick={handleClose}>
              cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

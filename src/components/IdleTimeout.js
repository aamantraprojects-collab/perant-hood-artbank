"use client";

// Signs the user out after a period without mouse, keyboard, scroll or touch activity
// (50 minutes unless the server sets SESSION_IDLE_MINUTES). There is no warning: the sign-in
// page explains why the user was signed out. While the user is active this tells the server
// about once a minute, so a long form being typed does not count as idle. All tabs share one
// activity clock through localStorage.
import { useEffect, useRef } from "react";
import { useSession } from "./SessionProvider";
import { LAST_ACTIVITY_KEY, apiRequest, clearStoredSession, lastServerContactAt, rememberSignOutReason, sessionIdleMinutes } from "@/lib/api";

const REPORT_EVERY_MS = 60 * 1000;
const ACTIVITY_EVENTS = ["pointerdown", "pointermove", "keydown", "wheel", "scroll", "touchstart"];

function readLastActivity() {
  const value = Number(localStorage.getItem(LAST_ACTIVITY_KEY));
  return Number.isFinite(value) && value > 0 ? value : Date.now();
}

export function IdleTimeout() {
  const { signOut } = useSession();
  const lastStored = useRef(0);
  const reporting = useRef(false);
  const signingOut = useRef(false);

  useEffect(() => {
    if (!localStorage.getItem(LAST_ACTIVITY_KEY)) localStorage.setItem(LAST_ACTIVITY_KEY, String(Date.now()));
    const limitMs = sessionIdleMinutes() * 60 * 1000;

    const onActivity = () => {
      const now = Date.now();
      // Write the shared clock at most every few seconds; pointermove fires very often.
      if (now - lastStored.current > 5000) {
        lastStored.current = now;
        localStorage.setItem(LAST_ACTIVITY_KEY, String(now));
      }
      if (!reporting.current && now - lastServerContactAt() >= REPORT_EVERY_MS) {
        reporting.current = true;
        apiRequest("/auth/activity", { method: "POST", body: {} }).catch(() => {}).finally(() => { reporting.current = false; });
      }
    };

    const check = async () => {
      if (signingOut.current || Date.now() - readLastActivity() < limitMs) return;
      signingOut.current = true;
      rememberSignOutReason("idle");
      try { await signOut("idle"); }
      catch {
        // The server may already have ended the session; sign out on this device anyway.
        clearStoredSession();
        window.location.replace("/login");
      }
    };

    ACTIVITY_EVENTS.forEach(name => window.addEventListener(name, onActivity, { passive: true, capture: true }));
    document.addEventListener("visibilitychange", check);
    const timer = setInterval(check, 5000);
    return () => {
      ACTIVITY_EVENTS.forEach(name => window.removeEventListener(name, onActivity, { capture: true }));
      document.removeEventListener("visibilitychange", check);
      clearInterval(timer);
    };
  }, [signOut]);

  return null;
}

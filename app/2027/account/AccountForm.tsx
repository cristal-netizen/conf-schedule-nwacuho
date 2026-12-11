"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, useSyncExternalStore } from "react";
import type { FormEvent } from "react";
import {
  accountConfigured, accountPath, authCall, authToSession, confirmationUrl,
  readAttendeeSession, subscribeToAttendeeSession, writeAttendeeSession,
} from "../attendeeAuth";

const destinations = new Map([
  ["agenda", "/2027#schedule"],
  ["community", "/2027/community"],
  ["networking", "/2027/community/connect"],
]);
const primary = "inline-flex min-h-11 items-center justify-center rounded-xl bg-[#1F443E] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#315B52] disabled:opacity-50";
const textLink = "text-sm font-semibold text-[#1F443E] underline underline-offset-4";
const input = "mt-1 w-full rounded-lg border border-[#B7C9BF] bg-white px-3 py-2.5 text-base";

function sessionEmail() {
  const session = readAttendeeSession();
  return session && session.expires_at > Date.now() / 1000 ? session.user.email : "";
}

export default function AccountForm() {
  const params = useSearchParams();
  const create = params.get("mode") === "create";
  const from = params.get("from");
  const destination = destinations.get(from ?? "") ?? "/2027#schedule";
  const signedIn = useSyncExternalStore(subscribeToAttendeeSession, sessionEmail, () => "");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState<"submit" | "resend" | null>(null);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [awaitingEmail, setAwaitingEmail] = useState(false);

  const switchParams = new URLSearchParams();
  if (!create) switchParams.set("mode", "create");
  if (from && destinations.has(from)) switchParams.set("from", from);
  const switchUrl = switchParams.size ? accountPath + "?" + switchParams.toString() : accountPath;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || awaitingEmail) return;
    setBusy("submit");
    setError("");
    setNotice("");
    try {
      const path = create ? "signup?redirect_to=" + encodeURIComponent(confirmationUrl) : "token?grant_type=password";
      const result = await authCall(path, { email: email.trim(), password });
      const session = authToSession(result);
      if (session) {
        writeAttendeeSession(session);
        window.location.assign(destination);
      } else if (create) {
        setAwaitingEmail(true);
        setPassword("");
        setNotice("Check your inbox for a confirmation link. If you already have an app account, sign in with your existing password.");
      } else {
        setError("We couldn’t finish signing you in. Try again.");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn’t connect. Try again.");
    } finally {
      setBusy(null);
    }
  }

  async function resend() {
    if (busy) return;
    setBusy("resend");
    setError("");
    setNotice("");
    try {
      await authCall("resend?redirect_to=" + encodeURIComponent(confirmationUrl), { email: email.trim(), type: "signup" });
      setNotice("If this address is awaiting confirmation, a new email has been sent. Open the newest link.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn’t resend the email. Try again.");
    } finally {
      setBusy(null);
    }
  }

  return (
    <section className="rounded-2xl border border-[#D9E5DE] bg-white p-6 shadow-sm sm:p-8">
      <h1 className="font-serif text-3xl font-semibold text-[#1F443E]">
        {signedIn ? "Your app account" : create ? "Create your app account" : "Sign in to the app"}
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-slate-600">
        Your app account syncs My Agenda across devices and lets you join Community. Conference registration is separate.
      </p>
      {signedIn ? (
        <div className="mt-5 space-y-4">
          <p className="break-all text-sm">Signed in as <strong>{signedIn}</strong></p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href={destination} className={primary}>Continue to the app</Link>
            <button type="button" className={textLink} onClick={() => {
              try {
                writeAttendeeSession(null);
                setPassword("");
                setError("");
                setNotice("You’re signed out.");
              } catch {
                setError("This browser couldn’t clear your app sign-in.");
              }
            }}>Sign out</button>
          </div>
        </div>
      ) : (
        <>
          {!accountConfigured && <p role="status" className="mt-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-950">App accounts are temporarily unavailable. You can still browse as a guest.</p>}
          <form onSubmit={submit} className="mt-5 space-y-4">
            <label className="block text-sm font-medium text-slate-700">
              Email address
              <input name="email" type="email" autoComplete="username" required value={email}
                onChange={event => { setEmail(event.target.value); setAwaitingEmail(false); setNotice(""); setError(""); }} className={input} />
            </label>
            {!awaitingEmail && (
              <div>
                <label className="block text-sm font-medium text-slate-700">
                  Password
                  <input name="password" type={showPassword ? "text" : "password"} autoComplete={create ? "new-password" : "current-password"}
                    minLength={create ? 6 : undefined} required value={password} onChange={event => setPassword(event.target.value)} className={input} />
                </label>
                <button type="button" className="mt-1 min-h-8 text-xs font-semibold text-[#1F443E] underline" onClick={() => setShowPassword(!showPassword)}>{showPassword ? "Hide password" : "Show password"}</button>
              </div>
            )}
            {!awaitingEmail && <button type="submit" disabled={Boolean(busy) || !accountConfigured} className={primary}>
              {busy === "submit" ? "Please wait…" : create ? "Create app account" : "Sign in"}
            </button>}
          </form>
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href={switchUrl} className={textLink} aria-disabled={Boolean(busy)} onClick={event => {
              if (busy) { event.preventDefault(); return; }
              setPassword(""); setShowPassword(false); setAwaitingEmail(false); setNotice(""); setError("");
            }}>{create ? "Already have an app account? Sign in" : "Create an app account"}</Link>
            <button type="button" disabled={!email.trim() || Boolean(busy) || !accountConfigured} onClick={() => void resend()} className={textLink + " disabled:opacity-50"}>
              {busy === "resend" ? "Sending…" : "Resend confirmation email"}
            </button>
          </div>
        </>
      )}
      {notice && <p role="status" className="mt-4 rounded-lg bg-[#EDF3F0] p-3 text-sm text-[#1F443E]">{notice}</p>}
      {error && <p role="alert" className="mt-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-950">{error}</p>}
      {!signedIn && <Link href="/2027" className={textLink + " mt-6 inline-block"}>Continue as a guest</Link>}
    </section>
  );
}

const AUTH_KEY = "nwacuho-2027-attendee-auth-v1";
const SESSION_CHANGED = "nwacuho-2027-attendee-session-changed";
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const publicKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

export const confirmationUrl = "https://nwacuho.app/2027/auth/confirmed";
export const accountPath = "/2027/account";
export const accountConfigured = Boolean(url && publicKey);

export type AttendeeSession = {
  access_token: string;
  refresh_token: string;
  expires_at: number;
  user: { id: string; email: string };
};

export function parseSession(value: unknown): AttendeeSession | null {
  if (!value || typeof value !== "object") return null;
  const session = value as Record<string, unknown>;
  const user = session.user as Record<string, unknown> | undefined;
  if (typeof session.access_token !== "string" || typeof session.refresh_token !== "string" ||
      typeof session.expires_at !== "number" || !Number.isFinite(session.expires_at) ||
      typeof user?.id !== "string" || typeof user.email !== "string") return null;
  return {
    access_token: session.access_token,
    refresh_token: session.refresh_token,
    expires_at: session.expires_at,
    user: { id: user.id, email: user.email },
  };
}

export function authToSession(result: Record<string, unknown>) {
  return parseSession({
    ...result,
    expires_at: Math.floor(Date.now() / 1000) + Number(result.expires_in ?? 3600),
  });
}

export function readAttendeeSession() {
  try {
    return parseSession(JSON.parse(localStorage.getItem(AUTH_KEY) ?? "null"));
  } catch {
    return null;
  }
}

export function writeAttendeeSession(session: AttendeeSession | null) {
  if (session) localStorage.setItem(AUTH_KEY, JSON.stringify(session));
  else localStorage.removeItem(AUTH_KEY);
  window.dispatchEvent(new Event(SESSION_CHANGED));
}

export function subscribeToAttendeeSession(onChange: () => void) {
  function onStorage(event: StorageEvent) {
    if (event.key === AUTH_KEY || event.key === null) onChange();
  }
  window.addEventListener("storage", onStorage);
  window.addEventListener(SESSION_CHANGED, onChange);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(SESSION_CHANGED, onChange);
  };
}

export async function authCall(path: string, body: unknown) {
  if (!url || !publicKey) throw new Error("App accounts are temporarily unavailable.");
  const response = await fetch(url + "/auth/v1/" + path, {
    method: "POST",
    headers: { apikey: publicKey, "Content-Type": "application/json" },
    body: JSON.stringify(body),
    cache: "no-store",
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    if (data.error_code === "invalid_credentials") {
      throw new Error("That email and password don’t match. Check them and try again.");
    }
    if (data.error_code === "email_not_confirmed") {
      throw new Error("Confirm your email before signing in. You can resend the confirmation email below.");
    }
    throw new Error(data.error_description || data.msg || data.message || data.error || "This request couldn’t be completed. Try again.");
  }
  return data;
}

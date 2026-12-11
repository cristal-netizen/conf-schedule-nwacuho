import type { Metadata } from "next";
import { Suspense } from "react";
import AccountForm from "./AccountForm";

export const metadata: Metadata = {
  title: "App account | NWACUHO 2027",
  description: "Create an app account or sign in to sync My Agenda and participate in Community.",
};

export default function AccountPage() {
  return (
    <div className="mx-auto max-w-lg px-5 py-10 sm:py-16">
      <Suspense fallback={<p role="status" className="rounded-2xl bg-white p-6 text-sm text-slate-600">Loading app account…</p>}>
        <AccountForm />
      </Suspense>
    </div>
  );
}

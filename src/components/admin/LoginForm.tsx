"use client";

import { useActionState } from "react";
import { LockKeyhole } from "lucide-react";
import { login, type LoginState } from "@/app/admin/actions";

const field =
  "mt-2 block w-full rounded-lg border border-line bg-white px-4 py-3 text-[15px] text-ink outline-none transition-colors focus:border-navy focus:ring-2 focus:ring-navy/15";

export default function LoginForm() {
  const [state, action, pending] = useActionState<LoginState, FormData>(login, {});
  return (
    <form action={action} className="rounded-2xl border border-line bg-white p-8 shadow-[0_12px_32px_-14px_rgba(11,21,51,.18)]">
      {state.error && (
        <p role="alert" className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-[14.5px] text-red-800">{state.error}</p>
      )}
      <label className="block text-[14px] font-semibold text-ink">
        Email
        <input name="email" type="email" required autoComplete="username" className={field} />
      </label>
      <label className="mt-5 block text-[14px] font-semibold text-ink">
        Password
        <input name="password" type="password" required autoComplete="current-password" className={field} />
      </label>
      <button type="submit" disabled={pending} className="mt-7 inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-navy font-semibold text-white transition-colors hover:bg-navy-700 disabled:opacity-70">
        <LockKeyhole className="size-4" aria-hidden /> {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}

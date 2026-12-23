"use client";
import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";

type Mode = "register" | "login";
export default function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter();
  const params = useSearchParams();
  const [role, setRole] = useState(params.get("role") || "student");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError(""); setMessage("");
    const form = new FormData(event.currentTarget);
    const payload = Object.fromEntries(form.entries());
    if (mode === "register") payload.role = role;
    try {
      const response = await fetch(`/api/auth/${mode}`, {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Something went wrong.");
      setMessage(mode === "register" ? "Account created. Opening your dashboard…" : "Signed in. Opening your dashboard…");
      router.push("/dashboard");
      router.refresh();
    } catch (e) { setError(e instanceof Error ? e.message : "Please try again."); }
    finally { setBusy(false); }
  }
  return <main className="auth-shell">
    <Link href="/" className="brand auth-brand">✦ AI Smart Learning Hub</Link>
    <section className="auth-card">
      <div className="eyebrow">Your learning journey starts here</div>
      <h1>{mode === "register" ? "Create your account" : "Welcome back"}</h1>
      <p className="muted">{mode === "register" ? "Join students, families and educators across India." : "Sign in to continue to your learning space."}</p>
      <form onSubmit={submit} className="auth-form">
        {mode === "register" && <>
          <label>Full name<input name="fullName" autoComplete="name" required minLength={2} maxLength={150} placeholder="Your full name" /></label>
          <label>I am joining as
            <select value={role} onChange={e => setRole(e.target.value)}>
              <option value="student">Student</option><option value="teacher">Teacher</option><option value="parent">Parent / Guardian</option>
            </select>
          </label>
          {role === "student" && <label>Class<select name="classLevel" defaultValue=""><option value="">Choose class (optional)</option>{Array.from({length:10},(_,i)=><option key={i+1} value={`Class ${i+1}`}>Class {i+1}</option>)}</select></label>}
          {role !== "parent" && <label>City<input name="city" placeholder="City (optional)" /></label>}
          <label>Phone number <span className="muted inline-note">(optional)</span><input name="phone" autoComplete="tel" placeholder="Mobile number" /></label>
        </>}
        <label>Email address<input name="email" type="email" required autoComplete="email" placeholder="you@example.com" /></label>
        <label>Password<input name="password" type="password" required minLength={mode === "register" ? 8 : 1} autoComplete={mode === "register" ? "new-password" : "current-password"} placeholder={mode === "register" ? "At least 8 characters" : "Your password"} /></label>
        {error && <p className="form-error" role="alert">{error}</p>}
        {message && <p className="form-success" role="status">{message}</p>}
        <button className="primary-btn" disabled={busy}>{busy ? "Please wait…" : mode === "register" ? "Create free account" : "Sign in"}</button>
      </form>
      {mode === "register" && role === "student" && <p className="free-note">Student registration is always free. No registration fee.</p>}
      {mode === "register" && role === "teacher" && <p className="free-note">Teacher profiles are reviewed before approval. Membership plans are shown after verification.</p>}
      <p className="auth-switch">{mode === "register" ? "Already have an account?" : "New to the Hub?"} <Link href={mode === "register" ? "/login" : "/register"}>{mode === "register" ? "Sign in" : "Create account"}</Link></p>
      <Link href="/" className="back-link">← Back to home</Link>
    </section>
  </main>;
}

"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const router = useRouter();

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    const values = Object.fromEntries(new FormData(event.currentTarget));
    try {
      const response = await fetch(`/api/auth/${mode}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
      const data = await response.json();
      if (!response.ok) {
        setError(data.error ?? "Something went wrong.");
        return;
      }
      router.push("/progress");
    } catch {
      setError("The server could not be reached. Check that the database and development server are running.");
    } finally {
      setBusy(false);
    }
  }

  return <main className="inner-page login-page"><header className="inner-header"><Link className="brand" href="/"><span className="brand-mark">CQ</span><span>CipherQuest</span></Link><Link className="text-link" href="/">Back home <span aria-hidden="true">&#8592;</span></Link></header><div className="login-box"><p className="section-kicker">{mode === "login" ? "Welcome back, explorer" : "Start your explorer log"}</p><h1>{mode === "login" ? <>Pick up<br /><em>where you left off.</em></> : <>Create your<br /><em>quest profile.</em></>}</h1><p>{mode === "login" ? "Sign in to save completed challenges and see your progress." : "Create an account so your completed challenges stay connected to you."}</p><form className="account-form" onSubmit={submit}><label>Email<input name="email" type="email" autoComplete="email" required /></label>{mode === "register" && <><label>Display name<input name="displayName" type="text" autoComplete="name" required /></label><label>Grade or level<input name="gradeBand" type="text" placeholder="Grade 4" required /></label></>}<label>Password<input name="password" type="password" autoComplete={mode === "login" ? "current-password" : "new-password"} minLength={8} required /></label>{error && <p className="form-error" role="alert">{error}</p>}<button className="button button-dark" disabled={busy} type="submit">{busy ? "Working..." : mode === "login" ? "Sign in" : "Create account"}<span aria-hidden="true">&#8594;</span></button></form><button className="form-switch" onClick={() => { setMode(mode === "login" ? "register" : "login"); setError(""); }} type="button">{mode === "login" ? "Need an account? Create one" : "Already have an account? Sign in"}</button></div></main>;
}
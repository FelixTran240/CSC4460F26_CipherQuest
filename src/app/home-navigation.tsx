"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Student = {
  displayName: string;
};

type AccountState =
  | { status: "loading" | "signed-out" | "unavailable" }
  | { status: "signed-in"; student: Student };

export default function HomeNavigation() {
  const [account, setAccount] = useState<AccountState>({ status: "loading" });
  const [signOutError, setSignOutError] = useState("");

  useEffect(() => {
    let active = true;

    fetch("/api/auth/session", { cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) throw new Error(`Session check failed (${response.status})`);
        const data = (await response.json()) as { student: Student | null };
        if (!active) return;
        setAccount(data.student ? { status: "signed-in", student: data.student } : { status: "signed-out" });
      })
      .catch((error: unknown) => {
        console.error("Unable to check the current session", error);
        if (active) setAccount({ status: "unavailable" });
      });

    return () => {
      active = false;
    };
  }, []);

  async function signOut() {
    setSignOutError("");
    try {
      const response = await fetch("/api/auth/session", { method: "DELETE" });
      if (!response.ok) throw new Error(`Sign out failed (${response.status})`);
      setAccount({ status: "signed-out" });
    } catch (error) {
      console.error("Unable to sign out", error);
      setSignOutError("Could not sign out. Please try again.");
    }
  }

  return (
    <>
      <nav className="site-nav" aria-label="Main navigation">
        <Link className="brand" href="/">
          <span className="brand-mark">CQ</span>
          <span>CipherQuest</span>
        </Link>
        <div className="nav-links">
          <Link href="/courses">Learning path</Link>
          <Link href="/course-alignments">Course alignment</Link>
          <Link href="/progress">My progress</Link>
          <Link href="/about">About</Link>
        </div>
        <div className="nav-account" aria-live="polite">
          {account.status === "loading" && <span className="nav-cta">Checking account…</span>}
          {account.status === "signed-out" && (
            <Link className="nav-cta" href="/login">Sign in <span aria-hidden="true">-&gt;</span></Link>
          )}
          {account.status === "unavailable" && (
            <>
              <span className="nav-account-message">Account status unavailable.</span>
              <Link className="nav-cta" href="/login">Sign in <span aria-hidden="true">-&gt;</span></Link>
            </>
          )}
          {account.status === "signed-in" && (
            <>
              <span className="nav-student">Hi, {account.student.displayName}</span>
              <button className="nav-signout" onClick={signOut} type="button">Sign out</button>
            </>
          )}
        </div>
      </nav>
      {signOutError && <p className="nav-feedback" role="alert">{signOutError}</p>}
    </>
  );
}

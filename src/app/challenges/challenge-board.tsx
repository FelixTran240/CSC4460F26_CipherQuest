"use client";

import Link from "next/link";
import { challengeData } from "@/lib/challenge-data";

const colors = ["mint", "peach", "blue", "lavender"] as const;

export default function ChallengeBoard() {
  return <div className="challenge-board">{challengeData.map((challenge, index) => <article className="challenge-item" key={challenge.slug}><span className={`quest-icon ${colors[index]}`}>{String(index + 1).padStart(2, "0")}</span><div><h2>{challenge.title}</h2><p>{challenge.category} · {challenge.difficulty}</p></div><strong>{challenge.points} pts</strong><Link className="challenge-arrow" href={challenge.coursePath} aria-label={`Open ${challenge.title} course`}>&#8594;</Link></article>)}</div>;
}
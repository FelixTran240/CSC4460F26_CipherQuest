import Link from "next/link";

import ChallengeBoard from "./challenge-board";

export default function ChallengesPage() {
  return <main className="inner-page"><header className="inner-header"><Link className="brand" href="/"><span className="brand-mark">CQ</span><span>CipherQuest</span></Link><div className="progress-header-actions"><Link className="text-link" href="/progress">My progress</Link><Link className="text-link" href="/">Back home <span aria-hidden="true">&#8592;</span></Link></div></header><div className="inner-content"><p className="section-kicker">The quest board</p><h1>Choose your<br /><em>next mystery.</em></h1><p className="inner-lede">Each challenge teaches one useful idea. Sign in before completing a task so it can be saved to your explorer log.</p><ChallengeBoard /></div></main>;
}
import type { ReactNode } from "react";

type ActivityFrameProps = {
  title: string;
  status: string;
  children: ReactNode;
};

export default function ActivityFrame({ title, status, children }: ActivityFrameProps) {
  return <div className="activity-card">
    <div className="activity-heading">
      <div><span className="activity-kicker">Interactive activity</span><strong>{title}</strong></div>
      <span className="activity-status">{status}</span>
    </div>
    {children}
  </div>;
}

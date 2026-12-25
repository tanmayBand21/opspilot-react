import type { ReactNode } from "react";

interface StatCardProps {
  label: string;
  value: string;
  change: string;
  note: string;
  icon: ReactNode;
  tone: "violet" | "green" | "amber" | "blue";
}

export default function StatCard({ label, value, change, note, icon, tone }: StatCardProps) {
  return (
    <article className="stat-card">
      <div className="stat-top">
        <span className={`stat-icon ${tone}`}>{icon}</span>
        <span className="stat-change">{change}</span>
      </div>
      <p className="stat-label">{label}</p>
      <div className="stat-value">{value}</div>
      <p className="stat-note">{note}</p>
    </article>
  );
}
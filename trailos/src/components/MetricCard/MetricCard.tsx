import type { ReactNode } from "react";

type MetricCardProps = {
  label: string;
  value: string | number;
  unit?: string;
  icon: ReactNode;
  warning?: boolean;
};

export default function MetricCard({
  label,
  value,
  unit,
  icon,
  warning = false,
}: MetricCardProps) {
  return (
    <article className={`metric-card ${warning ? "warning" : ""}`}>
      <div className="metric-card-icon">{icon}</div>

      <div className="metric-card-content">
        <span className="metric-card-label">{label}</span>

        <div className="metric-card-value">
          <strong>{value}</strong>
          {unit && <span>{unit}</span>}
        </div>
      </div>
    </article>
  );
}
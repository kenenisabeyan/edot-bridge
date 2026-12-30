import React from "react";

export interface PageMetric {
  label: string;
  value: string;
  sublabel?: string;
  accent?: "default" | "cyan" | "amber";
}

interface PageHeaderProps {
  kicker: string;
  kickerIcon?: React.ReactNode;
  title: string;
  subtitle: string;
  actions?: React.ReactNode;
  metrics?: PageMetric[];
}

export function PageHeader({
  kicker,
  kickerIcon,
  title,
  subtitle,
  actions,
  metrics,
}: PageHeaderProps) {
  return (
    <header className="mb-8 border-b border-[#3B4D7A]/25 pb-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="min-w-0 space-y-3">
          <div className="sb-kicker">
            {kickerIcon || <span className="h-1.5 w-1.5 rounded-full bg-[#0EA5E9]" />}
            <span>{kicker}</span>
          </div>
          <h1 className="sb-page-title">{title}</h1>
          <p className="sb-lead">{subtitle}</p>
        </div>

        {actions && <div className="flex flex-wrap items-center gap-3 shrink-0">{actions}</div>}
      </div>

      {metrics && metrics.length > 0 && (
        <div className="mt-8 grid grid-cols-1 divide-y divide-[#3B4D7A]/25 rounded-xl border border-[#3B4D7A]/28 bg-[#12182B] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {metrics.map((metric) => {
            const valueColor =
              metric.accent === "amber"
                ? "text-[#F59E0B]"
                : metric.accent === "cyan"
                  ? "text-[#0EA5E9]"
                  : "text-white";
            return (
              <div key={metric.label} className="px-5 py-3.5">
                <div className="text-[11px] font-medium uppercase tracking-wider text-[#F1F4F9]/55">
                  {metric.label}
                </div>
                <div className={`mt-1 text-lg font-bold tracking-tight tabular-nums ${valueColor}`}>
                  {metric.value}
                </div>
                {metric.sublabel && (
                  <div className="mt-0.5 text-xs text-[#F1F4F9]/60">{metric.sublabel}</div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </header>
  );
}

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
    <header className="sb-page-glow relative mb-8 rounded-2xl border border-[#3B4D7A]/34 bg-[#141A30]/80 p-6 shadow-[inset_0_1px_0_rgba(241,244,249,0.08)] sm:p-8">
      <div className="bg-tech-grid pointer-events-none absolute inset-0 rounded-2xl opacity-35 [mask-image:radial-gradient(ellipse_80%_75%_at_50%_0%,#000_25%,transparent_100%)]" />
      <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="min-w-0 space-y-3">
          <div className="sb-kicker">
            {kickerIcon || <span className="h-1.5 w-1.5 rounded-full bg-[#0EA5E9]" />}
            <span>{kicker}</span>
          </div>
          <h1 className="sb-page-title">{title}</h1>
          <p className="sb-lead">{subtitle}</p>
        </div>

        {actions && <div className="flex shrink-0 flex-wrap items-center gap-3">{actions}</div>}
      </div>

      {metrics && metrics.length > 0 && (
        <div className="relative z-10 mt-7 grid grid-cols-1 divide-y divide-[#3B4D7A]/30 overflow-hidden rounded-xl border border-[#3B4D7A]/38 bg-[#0E1325]/92 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {metrics.map((metric) => {
            const valueColor =
              metric.accent === "amber"
                ? "text-[#F59E0B]"
                : metric.accent === "cyan"
                  ? "text-[#0EA5E9]"
                  : "text-white";
            const barColor =
              metric.accent === "amber"
                ? "bg-[#F59E0B]"
                : metric.accent === "cyan"
                  ? "bg-[#0EA5E9]"
                  : "bg-[#3B4D7A]";

            return (
              <div key={metric.label} className="relative px-5 py-3.5">
                <span className={`absolute top-3.5 bottom-3.5 left-0 w-0.5 rounded-r ${barColor}`} />
                <div className="text-[11px] font-semibold uppercase tracking-[0.11em] text-[#F1F4F9]/55">
                  {metric.label}
                </div>
                <div className={`mt-1 text-lg font-bold tracking-tight tabular-nums ${valueColor}`}>
                  {metric.value}
                </div>
                {metric.sublabel && (
                  <div className="mt-0.5 text-xs text-[#F1F4F9]/62">{metric.sublabel}</div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </header>
  );
}

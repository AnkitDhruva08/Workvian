import type { ReactNode } from "react";

export function PageShell({ children }: { children: ReactNode }) {
  return <div className="space-y-6 p-6 md:p-8">{children}</div>;
}

export function SectionCard({
  title,
  action,
  children,
}: {
  title?: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="overflow-hidden rounded-2xl border border-border bg-surface">
      {title && (
        <header className="flex items-center justify-between border-b border-border px-6 py-4">
          <h3 className="text-sm font-bold">{title}</h3>
          {action}
        </header>
      )}
      {children}
    </section>
  );
}

export function StatCard({
  label,
  value,
  delta,
  tone = "default",
}: {
  label: string;
  value: string;
  delta?: string;
  tone?: "default" | "primary";
}) {
  return (
    <div
      className={
        tone === "primary"
          ? "rounded-2xl bg-primary p-5 text-primary"
          : "rounded-2xl border border-border bg-surface p-5"
      }
    >
      <div
        className={
          tone === "primary"
            ? "font-mono text-[10px] uppercase tracking-widest text-primary/70"
            : "font-mono text-[10px] uppercase tracking-widest text-muted-foreground"
        }
      >
        {label}
      </div>
      <div className="mt-2 text-2xl font-extrabold tracking-tight">{value}</div>
      {delta && (
        <div
          className={
            tone === "primary"
              ? "mt-1 text-[10px] font-bold text-primary/80"
              : "mt-1 text-[10px] font-bold text-secondary"
          }
        >
          {delta}
        </div>
      )}
    </div>
  );
}
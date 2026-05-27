import { Bell, Search, Sparkles } from "lucide-react";

export function AppTopbar({
  title,
  subtitle,
  onToggleAi,
}: {
  title: string;
  subtitle?: string;
  onToggleAi?: () => void;
}) {
  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-border bg-surface px-6">
      <div>
        <h1 className="text-base font-bold leading-tight">{title}</h1>
        {subtitle && (
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            {subtitle}
          </p>
        )}
      </div>
      <div className="flex items-center gap-3">
        <div className="relative hidden md:block">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
          <input
            placeholder="Search…"
            className="w-64 rounded-lg border border-border bg-background py-1.5 pl-9 pr-12 text-xs outline-none focus:ring-2 focus:ring-primary/30"
          />
          <span className="absolute right-2 top-1/2 -translate-y-1/2 rounded border border-border px-1.5 py-0.5 font-mono text-[9px] text-muted-foreground">
            ⌘K
          </span>
        </div>
        <button className="grid size-9 place-items-center rounded-lg border border-border text-muted-foreground hover:text-foreground">
          <Bell className="size-4" />
        </button>
        <button
          onClick={onToggleAi}
          className="grid size-9 place-items-center rounded-lg border border-border text-primary hover:bg-primary/5"
        >
          <Sparkles className="size-4" />
        </button>
        <div className="grid size-9 place-items-center rounded-full bg-primary/15 text-xs font-bold text-primary">
          AC
        </div>
      </div>
    </header>
  );
}
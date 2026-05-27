export function AiPanel() {
  const suggestions = [
    "Who is absent today?",
    "Show delayed tasks",
    "Apply leave for tomorrow",
    "Top performers this week",
  ];
  return (
    <aside className="hidden w-80 shrink-0 flex-col border-l border-border bg-surface-strong p-6 xl:flex">
      <div className="mb-6 flex items-center gap-2">
        <span className="size-2 animate-pulse rounded-full bg-secondary" />
        <h4 className="text-sm font-bold tracking-tight">AI Assistant</h4>
      </div>
      <div className="flex-1 space-y-3 overflow-y-auto">
        <div className="rounded-lg border border-border bg-background p-3 text-xs leading-relaxed text-muted-foreground">
          Good morning, Alex. 3 employees are absent, 2 leave requests need
          your review, and Project Atlas is 1 day behind schedule.
        </div>
        <div className="rounded-lg border border-primary/20 bg-primary/10 p-3 text-xs font-medium leading-relaxed text-primary">
          Want me to draft a reply for the leave requests?
        </div>
      </div>
      <div className="mt-4 space-y-2">
        <div className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground">
          Suggested
        </div>
        <div className="flex flex-wrap gap-1.5">
          {suggestions.map((s) => (
            <button
              key={s}
              className="rounded-full border border-border bg-background px-2.5 py-1 text-[11px] text-muted-foreground hover:border-primary/40 hover:text-foreground"
            >
              {s}
            </button>
          ))}
        </div>
        <div className="relative pt-2">
          <input
            placeholder="Ask Workvian…"
            className="w-full rounded-xl border border-border bg-background px-4 py-3 text-xs outline-none focus:ring-2 focus:ring-primary/30"
          />
          <div className="absolute right-3 top-1/2 mt-1 -translate-y-1/2 font-mono text-[10px] text-muted-foreground">
            ↵
          </div>
        </div>
      </div>
    </aside>
  );
}
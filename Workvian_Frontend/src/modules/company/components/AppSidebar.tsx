import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Shield,
  Building2,
  UserCog,
  Users,
  Clock,
  CalendarCheck,
  KanbanSquare,
  CalendarDays,
  MessageSquare,
  Bell,
  Sparkles,
  CreditCard,
  Settings,
  ChevronDown,
} from "lucide-react";
import { useRole, type Role } from "@/lib/role";

type Item = {
  to: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  roles?: Role[];
};

const groups: { label: string; items: Item[] }[] = [
  {
    label: "Overview",
    items: [
      { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    ],
  },
  {
    label: "Administration",
    items: [
      { to: "/super-admin", label: "Super Admin", icon: Shield, roles: ["admin"] },
      { to: "/company", label: "Company", icon: Building2, roles: ["admin", "hr"] },
      { to: "/hr", label: "HR", icon: UserCog, roles: ["admin", "hr"] },
    ],
  },
  {
    label: "People",
    items: [
      { to: "/employees", label: "Employees", icon: Users, roles: ["admin", "hr"] },
      { to: "/attendance", label: "Attendance", icon: Clock },
      { to: "/leave", label: "Leave", icon: CalendarCheck },
    ],
  },
  {
    label: "Work",
    items: [
      { to: "/projects", label: "Projects", icon: KanbanSquare },
      { to: "/events", label: "Events", icon: CalendarDays },
      { to: "/messaging", label: "Messaging", icon: MessageSquare },
      { to: "/notifications", label: "Notifications", icon: Bell },
      { to: "/ai-assistant", label: "AI Assistant", icon: Sparkles },
    ],
  },
  {
    label: "Account",
    items: [
      { to: "/billing", label: "Billing", icon: CreditCard, roles: ["admin"] },
      { to: "/settings", label: "Settings", icon: Settings },
    ],
  },
];

export function AppSidebar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { role, setRole } = useRole();

  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-sidebar-border bg-sidebar md:flex">
      <div className="flex h-16 items-center border-b border-sidebar-border px-6">
        <span className="font-mono text-[11px] font-bold tracking-widest text-muted-foreground">
          WORKVIAN
        </span>
      </div>

      <div className="border-b border-sidebar-border px-4 py-3">
        <label className="mb-1 block font-mono text-[9px] uppercase tracking-widest text-muted-foreground">
          Viewing as
        </label>
        <div className="relative">
          <select
            value={role}
            onChange={(e) => setRole(e.target.value as Role)}
            className="w-full appearance-none rounded-lg border border-sidebar-border bg-surface px-3 py-2 pr-8 text-xs font-semibold text-foreground outline-none focus:ring-2 focus:ring-primary/30"
          >
            <option value="admin">Admin</option>
            <option value="hr">HR</option>
            <option value="employee">Employee</option>
          </select>
          <ChevronDown className="pointer-events-none absolute right-2 top-1/2 size-3 -translate-y-1/2 text-muted-foreground" />
        </div>
      </div>

      <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-4">
        {groups.map((g) => {
          const visible = g.items.filter(
            (i) => !i.roles || i.roles.includes(role),
          );
          if (visible.length === 0) return null;
          return (
            <div key={g.label}>
              <div className="mb-1 px-3 font-mono text-[9px] uppercase tracking-widest text-muted-foreground">
                {g.label}
              </div>
              <div className="space-y-0.5">
                {visible.map((item) => {
                  const active = pathname === item.to;
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      className={
                        active
                          ? "flex items-center gap-3 rounded-lg bg-primary/10 px-3 py-2 text-sm font-semibold text-primary"
                          : "flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-sidebar-accent hover:text-foreground"
                      }
                    >
                      <Icon className="size-4" />
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}
      </nav>

      <div className="border-t border-sidebar-border p-3">
        <div className="flex items-center gap-3 rounded-lg border border-sidebar-border bg-surface p-2">
          <div className="grid size-8 place-items-center rounded-full bg-primary/15 text-xs font-bold text-primary">
            AC
          </div>
          <div className="min-w-0">
            <div className="truncate text-xs font-semibold">Alex Carter</div>
            <div className="truncate text-[10px] text-muted-foreground capitalize">
              {role} · Pro plan
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
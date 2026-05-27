import { useState } from "react";
import {
  ArrowUpRight,
  LayoutDashboard,
  ShieldAlert,
  Building2,
  UserCheck,
  Users,
  CalendarCheck,
  CalendarOff,
  FolderKanban,
  CalendarDays,
  MessageSquare,
  Bell,
  Sparkles,
  CreditCard,
  Settings,
  ChevronDown,
  Search,
  TrendingUp,
  TrendingDown,
  Clock,
  CheckCircle2,
  AlertCircle,
  XCircle,
  MoreHorizontal,
  Bot,
  Send,
  X,
  MapPin,
  Briefcase,
  Star,
  Activity,
  DollarSign,
  Target,
  Zap,
  ChevronRight,
} from "lucide-react";

import { AppTopbar } from "@/modules/company/components/AppTopbar";
import {
  PageShell,
  SectionCard,
  StatCard,
} from "@/modules/company/components/PageShell";

// ─── Types ────────────────────────────────────────────────────────────────────

type Role = "admin" | "hr" | "employee";
type View =
  | "dashboard"
  | "admin"
  | "company"
  | "hr"
  | "employees"
  | "attendance"
  | "leave"
  | "projects"
  | "events"
  | "messaging"
  | "notifications"
  | "ai"
  | "billing"
  | "settings";

interface Employee {
  name: string;
  role: string;
  dept: string;
  status: "ON DUTY" | "REMOTE" | "MEETING" | "LEAVE" | "OFFLINE";
  avatar: string;
  avatarBg: string;
  location: string;
  joined: string;
  salary: string;
}

interface LeaveRequest {
  name: string;
  type: string;
  from: string;
  to: string;
  status: "Pending" | "Approved" | "Rejected";
  avatar: string;
  avatarBg: string;
}

interface Project {
  name: string;
  team: string;
  progress: number;
  status: "On Track" | "At Risk" | "Delayed";
  tasks: number;
  completed: number;
  due: string;
}

interface Notification {
  icon: React.ElementType;
  iconBg: string;
  iconColor: string;
  title: string;
  desc: string;
  time: string;
  unread: boolean;
}

interface ChatMessage {
  role: "assistant" | "user";
  text: string;
}

// ─── Demo Data ────────────────────────────────────────────────────────────────

const EMPLOYEES: Employee[] = [
  { name: "Sarah Jenkins", role: "Lead Developer", dept: "Engineering", status: "ON DUTY", avatar: "SJ", avatarBg: "bg-indigo-100 text-indigo-700", location: "San Francisco", joined: "Jan 2022", salary: "$120,000" },
  { name: "Marcus Thorne", role: "Fleet Manager", dept: "Operations", status: "REMOTE", avatar: "MT", avatarBg: "bg-orange-100 text-orange-700", location: "Austin, TX", joined: "Mar 2021", salary: "$95,000" },
  { name: "Elena Rossi", role: "Art Director", dept: "Creative", status: "MEETING", avatar: "ER", avatarBg: "bg-pink-100 text-pink-700", location: "New York", joined: "Jun 2023", salary: "$105,000" },
  { name: "James Wu", role: "Sales Lead", dept: "Sales", status: "ON DUTY", avatar: "JW", avatarBg: "bg-emerald-100 text-emerald-700", location: "Chicago", joined: "Sep 2022", salary: "$88,000" },
  { name: "Priya Mehta", role: "HR Specialist", dept: "HR", status: "LEAVE", avatar: "PM", avatarBg: "bg-purple-100 text-purple-700", location: "Remote", joined: "Feb 2023", salary: "$78,000" },
  { name: "Tom Baker", role: "DevOps Engineer", dept: "Engineering", status: "REMOTE", avatar: "TB", avatarBg: "bg-cyan-100 text-cyan-700", location: "Seattle", joined: "Nov 2021", salary: "$115,000" },
  { name: "Anita Cruz", role: "Finance Analyst", dept: "Finance", status: "ON DUTY", avatar: "AC", avatarBg: "bg-yellow-100 text-yellow-700", location: "Miami", joined: "Apr 2022", salary: "$90,000" },
  { name: "Leo Nguyen", role: "Product Manager", dept: "Product", status: "MEETING", avatar: "LN", avatarBg: "bg-red-100 text-red-700", location: "Boston", joined: "Jul 2020", salary: "$130,000" },
];

const LEAVE_REQUESTS: LeaveRequest[] = [
  { name: "Sarah Jenkins", type: "Annual Leave", from: "Jun 3", to: "Jun 7", status: "Pending", avatar: "SJ", avatarBg: "bg-indigo-100 text-indigo-700" },
  { name: "Marcus Thorne", type: "Sick Leave", from: "May 29", to: "May 30", status: "Approved", avatar: "MT", avatarBg: "bg-orange-100 text-orange-700" },
  { name: "Priya Mehta", type: "Maternity Leave", from: "Jun 1", to: "Aug 31", status: "Approved", avatar: "PM", avatarBg: "bg-purple-100 text-purple-700" },
  { name: "Leo Nguyen", type: "Conference Leave", from: "Jun 10", to: "Jun 12", status: "Pending", avatar: "LN", avatarBg: "bg-red-100 text-red-700" },
  { name: "Anita Cruz", type: "Casual Leave", from: "Jun 5", to: "Jun 5", status: "Rejected", avatar: "AC", avatarBg: "bg-yellow-100 text-yellow-700" },
];

const PROJECTS: Project[] = [
  { name: "Platform Redesign", team: "Engineering", progress: 72, status: "On Track", tasks: 24, completed: 17, due: "Jun 30" },
  { name: "Q2 Marketing Push", team: "Creative", progress: 45, status: "At Risk", tasks: 18, completed: 8, due: "Jun 15" },
  { name: "CRM Integration", team: "Sales + Engineering", progress: 88, status: "On Track", tasks: 32, completed: 28, due: "May 31" },
  { name: "Payroll Migration", team: "Finance + HR", progress: 30, status: "Delayed", tasks: 20, completed: 6, due: "Jun 10" },
  { name: "Mobile App v2", team: "Product + Engineering", progress: 60, status: "On Track", tasks: 40, completed: 24, due: "Jul 15" },
];

const NOTIFICATIONS: Notification[] = [
  { icon: CalendarOff, iconBg: "bg-amber-50", iconColor: "text-amber-600", title: "4 leave requests pending", desc: "Awaiting your approval", time: "2m ago", unread: true },
  { icon: Users, iconBg: "bg-indigo-50", iconColor: "text-indigo-600", title: "New employee onboarded", desc: "James Wu joined Sales team", time: "1h ago", unread: true },
  { icon: AlertCircle, iconBg: "bg-red-50", iconColor: "text-red-600", title: "Payroll batch overdue", desc: "Review required before Jun 1", time: "3h ago", unread: true },
  { icon: CheckCircle2, iconBg: "bg-emerald-50", iconColor: "text-emerald-600", title: "CRM Integration 88% done", desc: "On track to complete", time: "5h ago", unread: false },
  { icon: Sparkles, iconBg: "bg-purple-50", iconColor: "text-purple-600", title: "AI efficiency report ready", desc: "22% improvement this month", time: "1d ago", unread: false },
  { icon: DollarSign, iconBg: "bg-green-50", iconColor: "text-green-600", title: "Q2 payroll processed", desc: "$284,000 disbursed", time: "2d ago", unread: false },
];

const DUMMY_AI: Record<string, string> = {
  absent: "Today 3 employees are absent: Priya Mehta (Maternity Leave), Sarah Johnson (Sick), and Mike Chen (Annual). 942 of 1,284 are active.",
  leave: "You have 4 pending leave requests: Sarah Jenkins (Jun 3–7), Leo Nguyen (Jun 10–12), and 2 others. Want me to bulk-approve them?",
  project: "5 active projects. CRM Integration is 88% done and on track. Q2 Marketing Push is at risk — only 45% complete with a Jun 15 deadline.",
  efficiency: "Team efficiency is up 22% this month, driven by Engineering (+31%) and Sales (+18%). Operations is down 4% — possible bottleneck in fleet routing.",
  payroll: "Next payroll batch is due Jun 1. Total disbursement estimate: $284,000. Priya Mehta's maternity adjustment is pending approval.",
  headcount: "Total workforce: 1,284 employees across 8 departments. Engineering is largest at 42%, followed by Operations at 28%.",
  default: "I can help you track attendance, leave requests, projects, payroll, and team performance. What would you like to know?",
};

function getAiReply(text: string): string {
  const l = text.toLowerCase();
  if (l.includes("absent") || l.includes("today") || l.includes("active")) return DUMMY_AI.absent;
  if (l.includes("leave") || l.includes("request") || l.includes("approve")) return DUMMY_AI.leave;
  if (l.includes("project") || l.includes("task") || l.includes("delayed")) return DUMMY_AI.project;
  if (l.includes("efficien") || l.includes("performance") || l.includes("productivity")) return DUMMY_AI.efficiency;
  if (l.includes("payroll") || l.includes("salary") || l.includes("pay")) return DUMMY_AI.payroll;
  if (l.includes("headcount") || l.includes("employee") || l.includes("team") || l.includes("staff")) return DUMMY_AI.headcount;
  return DUMMY_AI.default;
}

// ─── Status Badge ─────────────────────────────────────────────────────────────

const StatusBadge = ({ status }: { status: Employee["status"] }) => {
  const map: Record<Employee["status"], string> = {
    "ON DUTY": "bg-emerald-100 text-emerald-700",
    REMOTE: "bg-blue-100 text-blue-700",
    MEETING: "bg-violet-100 text-violet-700",
    LEAVE: "bg-amber-100 text-amber-700",
    OFFLINE: "bg-gray-100 text-gray-600",
  };
  return (
    <span className={`px-2.5 py-1 text-[10px] font-black rounded-full tracking-wider ${map[status]}`}>
      {status}
    </span>
  );
};

const LeaveStatusBadge = ({ status }: { status: LeaveRequest["status"] }) => {
  const map: Record<LeaveRequest["status"], string> = {
    Pending: "bg-amber-100 text-amber-700",
    Approved: "bg-emerald-100 text-emerald-700",
    Rejected: "bg-red-100 text-red-700",
  };
  const icons: Record<LeaveRequest["status"], React.ElementType> = {
    Pending: Clock,
    Approved: CheckCircle2,
    Rejected: XCircle,
  };
  const Icon = icons[status];
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-black rounded-full ${map[status]}`}>
      <Icon className="w-3 h-3" />{status}
    </span>
  );
};

// ─── Section Views ─────────────────────────────────────────────────────────────

const EmployeesView = () => (
  <div className="space-y-5">
    <div className="flex items-center justify-between">
      <div>
        <h2 className="text-xl font-black text-slate-800">Employees</h2>
        <p className="text-xs text-slate-400 font-semibold mt-0.5">1,284 total · 942 active today</p>
      </div>
      <button className="px-4 py-2 bg-indigo-600 text-white text-sm font-bold rounded-xl hover:bg-indigo-700 transition-colors shadow-sm">
        + Add Employee
      </button>
    </div>
    <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm">
      <div className="grid grid-cols-6 px-5 py-3 text-[10px] font-black text-slate-400 tracking-widest border-b border-slate-100 bg-slate-50">
        <span className="col-span-2">EMPLOYEE</span><span>DEPARTMENT</span><span>ROLE</span><span>STATUS</span><span>LOCATION</span>
      </div>
      {EMPLOYEES.map((e: Employee, i: number) => (
        <div key={i} className="grid grid-cols-6 px-5 py-3.5 border-b border-slate-50 last:border-0 hover:bg-slate-50/50 transition-colors items-center">
          <div className="col-span-2 flex items-center gap-3">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black ${e.avatarBg}`}>{e.avatar}</div>
            <div>
              <p className="text-sm font-bold text-slate-800">{e.name}</p>
              <p className="text-xs text-slate-400">Since {e.joined}</p>
            </div>
          </div>
          <span className="text-sm text-slate-600 font-medium">{e.dept}</span>
          <span className="text-sm text-slate-600 font-medium">{e.role}</span>
          <StatusBadge status={e.status} />
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <MapPin className="w-3 h-3" />{e.location}
          </div>
        </div>
      ))}
    </div>
  </div>
);

const AttendanceView = () => {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const present = [1048, 1102, 986, 1187, 1142, 412, 198];
  const absent = [236, 182, 298, 97, 142, 872, 1086];
  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-black text-slate-800">Attendance</h2>
        <p className="text-xs text-slate-400 font-semibold mt-0.5">Weekly overview · May 20–26</p>
      </div>
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Present Today", val: "942", icon: CheckCircle2, color: "text-emerald-600", bg: "bg-emerald-50" },
          { label: "Late Arrivals", val: "34", icon: Clock, color: "text-amber-600", bg: "bg-amber-50" },
          { label: "Absent", val: "308", icon: XCircle, color: "text-red-500", bg: "bg-red-50" },
          { label: "On Leave", val: "34", icon: CalendarOff, color: "text-indigo-600", bg: "bg-indigo-50" },
        ].map((s, i) => (
          <div key={i} className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm flex items-start gap-4">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${s.bg}`}>
              <s.icon className={`w-5 h-5 ${s.color}`} />
            </div>
            <div>
              <p className="text-2xl font-black text-slate-800">{s.val}</p>
              <p className="text-xs text-slate-400 font-semibold mt-0.5">{s.label}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
        <h3 className="text-sm font-black text-slate-700 mb-5">Daily Attendance · This Week</h3>
        <div className="flex items-end gap-4 h-48">
          {days.map((day: string, i: number) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-2">
              <div className="w-full flex flex-col gap-1 items-center" style={{ height: "160px", justifyContent: "flex-end" }}>
                <div className="w-full bg-indigo-600 rounded-t-lg hover:bg-indigo-700 transition-colors" style={{ height: `${(present[i] / 1284) * 140}px` }} title={`Present: ${present[i]}`} />
                <div className="w-full bg-red-100 rounded-b-sm" style={{ height: `${(absent[i] / 1284) * 30}px` }} title={`Absent: ${absent[i]}`} />
              </div>
              <span className="text-[10px] font-black text-slate-400">{day}</span>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-5 mt-4 pt-4 border-t border-slate-100">
          <div className="flex items-center gap-2"><div className="w-3 h-3 bg-indigo-600 rounded" /><span className="text-xs text-slate-500 font-semibold">Present</span></div>
          <div className="flex items-center gap-2"><div className="w-3 h-3 bg-red-100 rounded" /><span className="text-xs text-slate-500 font-semibold">Absent</span></div>
        </div>
      </div>
    </div>
  );
};

const LeaveView = () => {
  const [requests, setRequests] = useState<LeaveRequest[]>(LEAVE_REQUESTS);
  const approve = (i: number) => setRequests(r => r.map((x, j) => j === i ? { ...x, status: "Approved" } : x));
  const reject = (i: number) => setRequests(r => r.map((x, j) => j === i ? { ...x, status: "Rejected" } : x));
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-black text-slate-800">Leave Management</h2>
          <p className="text-xs text-slate-400 font-semibold mt-0.5">{requests.filter(r => r.status === "Pending").length} pending approvals</p>
        </div>
      </div>
      <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm">
        <div className="grid grid-cols-6 px-5 py-3 text-[10px] font-black text-slate-400 tracking-widest border-b border-slate-100 bg-slate-50">
          <span className="col-span-2">EMPLOYEE</span><span>TYPE</span><span>DURATION</span><span>STATUS</span><span>ACTIONS</span>
        </div>
        {requests.map((r: LeaveRequest, i: number) => (
          <div key={i} className="grid grid-cols-6 px-5 py-4 border-b border-slate-50 last:border-0 hover:bg-slate-50/50 items-center">
            <div className="col-span-2 flex items-center gap-3">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black ${r.avatarBg}`}>{r.avatar}</div>
              <span className="text-sm font-bold text-slate-800">{r.name}</span>
            </div>
            <span className="text-sm text-slate-600 font-medium">{r.type}</span>
            <span className="text-xs text-slate-500 font-semibold">{r.from} → {r.to}</span>
            <LeaveStatusBadge status={r.status} />
            <div className="flex gap-2">
              {r.status === "Pending" && (
                <>
                  <button onClick={() => approve(i)} className="px-3 py-1.5 bg-emerald-600 text-white text-xs font-bold rounded-lg hover:bg-emerald-700 transition-colors">Approve</button>
                  <button onClick={() => reject(i)} className="px-3 py-1.5 bg-red-100 text-red-600 text-xs font-bold rounded-lg hover:bg-red-200 transition-colors">Reject</button>
                </>
              )}
              {r.status !== "Pending" && <span className="text-xs text-slate-400 font-semibold">Resolved</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const ProjectsView = () => (
  <div className="space-y-5">
    <div className="flex items-center justify-between">
      <div>
        <h2 className="text-xl font-black text-slate-800">Projects</h2>
        <p className="text-xs text-slate-400 font-semibold mt-0.5">5 active · 2 at risk</p>
      </div>
      <button className="px-4 py-2 bg-indigo-600 text-white text-sm font-bold rounded-xl hover:bg-indigo-700 transition-colors shadow-sm">+ New Project</button>
    </div>
    <div className="space-y-4">
      {PROJECTS.map((p: Project, i: number) => {
        const statusMap: Record<Project["status"], string> = {
          "On Track": "bg-emerald-100 text-emerald-700",
          "At Risk": "bg-amber-100 text-amber-700",
          "Delayed": "bg-red-100 text-red-700",
        };
        return (
          <div key={i} className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-black text-slate-800 text-base">{p.name}</h3>
                <p className="text-xs text-slate-400 font-semibold mt-0.5 flex items-center gap-1.5">
                  <Users className="w-3 h-3" />{p.team} · Due {p.due}
                </p>
              </div>
              <span className={`px-3 py-1 text-xs font-black rounded-full ${statusMap[p.status]}`}>{p.status}</span>
            </div>
            <div className="flex items-center gap-3 mb-3">
              <div className="flex-1 h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div className={`h-full rounded-full transition-all ${p.status === "Delayed" ? "bg-red-400" : p.status === "At Risk" ? "bg-amber-400" : "bg-indigo-600"}`} style={{ width: `${p.progress}%` }} />
              </div>
              <span className="text-sm font-black text-slate-700 w-10 text-right">{p.progress}%</span>
            </div>
            <div className="flex items-center gap-4 text-xs text-slate-500 font-semibold">
              <span className="flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />{p.completed}/{p.tasks} tasks</span>
              <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-slate-400" />{p.tasks - p.completed} remaining</span>
            </div>
          </div>
        );
      })}
    </div>
  </div>
);

const NotificationsView = () => (
  <div className="space-y-5">
    <div>
      <h2 className="text-xl font-black text-slate-800">Notifications</h2>
      <p className="text-xs text-slate-400 font-semibold mt-0.5">{NOTIFICATIONS.filter(n => n.unread).length} unread</p>
    </div>
    <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm divide-y divide-slate-50">
      {NOTIFICATIONS.map((n: Notification, i: number) => (
        <div key={i} className={`flex items-start gap-4 px-6 py-4 hover:bg-slate-50 transition-colors ${n.unread ? "bg-indigo-50/30" : ""}`}>
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${n.iconBg}`}>
            <n.icon className={`w-5 h-5 ${n.iconColor}`} />
          </div>
          <div className="flex-1">
            <div className="flex items-start justify-between">
              <p className="text-sm font-bold text-slate-800">{n.title}</p>
              {n.unread && <span className="w-2 h-2 bg-indigo-600 rounded-full mt-1.5 flex-shrink-0 ml-2" />}
            </div>
            <p className="text-xs text-slate-500 mt-0.5">{n.desc}</p>
            <p className="text-xs text-slate-400 mt-1 font-semibold">{n.time}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const AIAssistantView = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", text: "Hi! I'm your Workvian AI. Ask me about attendance, leave requests, projects, payroll, or team performance." }
  ]);
  const [input, setInput] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const send = async (): Promise<void> => {
    const text = input.trim();
    if (!text || loading) return;
    setInput("");
    const next: ChatMessage[] = [...messages, { role: "user", text }];
    setMessages(next);
    setLoading(true);
    await new Promise<void>(r => setTimeout(r, 700));
    setMessages([...next, { role: "assistant", text: getAiReply(text) }]);
    setLoading(false);
  };

  const QUICK = ["Who is absent today?", "Pending leave requests?", "Project status?", "Team efficiency?"];

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-black text-slate-800">AI Assistant</h2>
        <p className="text-xs text-slate-400 font-semibold mt-0.5">Workforce intelligence on tap</p>
      </div>
      <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm flex flex-col" style={{ height: "540px" }}>
        <div className="bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-4 flex items-center gap-3">
          <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center"><Bot className="w-4 h-4 text-white" /></div>
          <div><p className="text-white font-bold text-sm">Workvian AI</p><div className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" /><span className="text-indigo-200 text-xs">Live · powered by Claude</span></div></div>
        </div>
        <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-slate-50">
          {messages.map((m: ChatMessage, i: number) => (
            <div key={i} className={`flex gap-2 ${m.role === "user" ? "justify-end" : "justify-start"}`}>
              {m.role === "assistant" && <div className="w-7 h-7 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0 mt-1"><Bot className="w-4 h-4 text-indigo-600" /></div>}
              <div className={`max-w-sm px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${m.role === "user" ? "bg-indigo-600 text-white rounded-tr-none" : "bg-white text-slate-800 border border-slate-200 rounded-tl-none shadow-sm"}`}>
                {m.text}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex gap-2"><div className="w-7 h-7 rounded-full bg-indigo-100 flex items-center justify-center"><Bot className="w-4 h-4 text-indigo-600" /></div>
              <div className="bg-white border border-slate-200 rounded-2xl rounded-tl-none px-4 py-3 shadow-sm"><div className="flex gap-1">
                {[0, 0.15, 0.3].map((d, i) => <span key={i} className="w-2 h-2 bg-indigo-300 rounded-full animate-bounce" style={{ animationDelay: `${d}s` }} />)}
              </div></div>
            </div>
          )}
        </div>
        {messages.length === 1 && (
          <div className="px-5 py-3 bg-white border-t border-slate-100 flex gap-2 flex-wrap">
            {QUICK.map((q: string, i: number) => (
              <button key={i} onClick={() => setInput(q)} className="px-3 py-1.5 bg-indigo-50 text-indigo-700 text-xs font-bold rounded-full hover:bg-indigo-100 transition-colors">{q}</button>
            ))}
          </div>
        )}
        <div className="px-4 py-3 bg-white border-t border-slate-100 flex items-center gap-3">
          <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => { if (e.key === "Enter") void send(); }} placeholder="Ask anything about your workforce..." className="flex-1 text-sm text-slate-800 placeholder-slate-400 outline-none bg-transparent" />
          <button onClick={() => void send()} disabled={!input.trim() || loading} className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center hover:bg-indigo-700 disabled:opacity-40 transition-colors">
            <Send className="w-4 h-4 text-white" />
          </button>
        </div>
      </div>
    </div>
  );
};

const SettingsView = () => (
  <div className="space-y-5">
    <h2 className="text-xl font-black text-slate-800">Settings</h2>
    {[
      { section: "Company", fields: [{ label: "Company Name", val: "Workvian Corp", type: "text" }, { label: "Industry", val: "Technology", type: "text" }, { label: "Timezone", val: "UTC-8 (PST)", type: "text" }] },
      { section: "Notifications", fields: [{ label: "Email alerts for leave", val: "Enabled", type: "toggle" }, { label: "Slack integration", val: "Connected", type: "toggle" }, { label: "Daily digest", val: "Enabled", type: "toggle" }] },
    ].map((s, i) => (
      <div key={i} className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
        <h3 className="font-black text-slate-700 text-sm mb-5 tracking-wide">{s.section}</h3>
        <div className="space-y-4">
          {s.fields.map((f, j) => (
            <div key={j} className="flex items-center justify-between py-3 border-b border-slate-50 last:border-0">
              <span className="text-sm font-semibold text-slate-600">{f.label}</span>
              {f.type === "toggle" ? (
                <div className={`w-11 h-6 rounded-full flex items-center px-1 cursor-pointer ${f.val === "Enabled" || f.val === "Connected" ? "bg-indigo-600" : "bg-slate-200"}`}>
                  <div className={`w-4 h-4 bg-white rounded-full shadow transition-transform ${f.val === "Enabled" || f.val === "Connected" ? "translate-x-5" : ""}`} />
                </div>
              ) : (
                <input defaultValue={f.val} className="text-sm font-semibold text-slate-800 bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 outline-none focus:border-indigo-500 w-48 text-right" />
              )}
            </div>
          ))}
        </div>
      </div>
    ))}
    <button className="px-5 py-2.5 bg-indigo-600 text-white font-bold text-sm rounded-xl hover:bg-indigo-700 transition-colors shadow-sm">Save Changes</button>
  </div>
);

const BillingView = () => (
  <div className="space-y-5">
    <h2 className="text-xl font-black text-slate-800">Billing</h2>
    <div className="bg-gradient-to-br from-indigo-600 to-violet-600 rounded-2xl p-7 text-white">
      <div className="flex items-start justify-between mb-6">
        <div><p className="text-indigo-200 text-xs font-bold tracking-widest mb-1">CURRENT PLAN</p><p className="text-2xl font-black">Pro · $79/mo</p></div>
        <span className="px-3 py-1 bg-white/20 rounded-full text-xs font-bold">ACTIVE</span>
      </div>
      <div className="grid grid-cols-3 gap-4">
        {[{ l: "Employees", v: "1,284 / 250 ⚠" }, { l: "Next billing", v: "Jun 1, 2026" }, { l: "Seats used", v: "1,284" }].map((s, i) => (
          <div key={i}><p className="text-indigo-200 text-xs mb-1">{s.l}</p><p className="font-bold text-sm">{s.v}</p></div>
        ))}
      </div>
    </div>
    <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 flex items-start gap-3">
      <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
      <div><p className="text-sm font-bold text-amber-800">You've exceeded your plan limit</p><p className="text-xs text-amber-700 mt-0.5">You have 1,284 employees but the Pro plan supports 250. Upgrade to Enterprise for unlimited seats.</p></div>
      <button className="ml-auto px-4 py-2 bg-amber-600 text-white text-xs font-bold rounded-xl hover:bg-amber-700 transition-colors whitespace-nowrap">Upgrade Now</button>
    </div>
    <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm">
      <div className="px-6 py-4 border-b border-slate-100"><h3 className="font-black text-slate-700 text-sm">Invoice History</h3></div>
      {[{ date: "May 1, 2026", amt: "$79.00", status: "Paid" }, { date: "Apr 1, 2026", amt: "$79.00", status: "Paid" }, { date: "Mar 1, 2026", amt: "$79.00", status: "Paid" }].map((inv, i) => (
        <div key={i} className="flex items-center justify-between px-6 py-3.5 border-b border-slate-50 last:border-0">
          <span className="text-sm font-semibold text-slate-700">{inv.date}</span>
          <span className="text-sm font-bold text-slate-800">{inv.amt}</span>
          <span className="px-2.5 py-1 bg-emerald-100 text-emerald-700 text-xs font-black rounded-full">{inv.status}</span>
          <button className="text-xs text-indigo-600 font-bold hover:underline">Download</button>
        </div>
      ))}
    </div>
  </div>
);

// ─── Main Dashboard ───────────────────────────────────────────────────────────

const CompanyDashboard = () => {
  const [role, setRole] = useState<Role>("admin");
  const [view, setView] = useState<View>("dashboard");

  const subtitle =
    role === "admin" ? "FULL SYSTEM OVERVIEW" :
    role === "hr" ? "HR OPERATIONS" :
    "YOUR PERSONAL WORKSPACE";

  const unreadCount = NOTIFICATIONS.filter(n => n.unread).length;

  const navItem = (v: View, label: string, Icon: React.ElementType) => (
    <div
      onClick={() => setView(v)}
      className={`px-3 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-3 cursor-pointer transition-all ${view === v
        ? "bg-indigo-50 text-indigo-600 font-bold"
        : "text-slate-600 hover:bg-slate-50 hover:text-indigo-600"
      }`}
    >
      <Icon className={`size-4 ${view === v ? "text-indigo-500" : "text-slate-400"}`} />
      {label}
    </div>
  );

  return (
     <div className="flex h-screen bg-slate-50 font-sans antialiased text-slate-800">

      {/* ── Sidebar ── */}
      <aside className="w-64 border-r border-slate-100 bg-white flex flex-col flex-shrink-0">
        <div className="h-14 flex items-center px-6 border-b border-slate-100 gap-2.5">
          <div className="w-7 h-7 bg-indigo-600 rounded-lg flex items-center justify-center">
            <Sparkles className="w-3.5 h-3.5 text-white" />
          </div>
          <span className="font-extrabold text-sm tracking-widest text-indigo-600 uppercase">Workvian</span>
        </div>

        {/* Role Selector */}
        <div className="px-4 py-4 border-b border-slate-100">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Viewing As</p>
          <div className="relative">
            <select
              value={role}
              onChange={e => setRole(e.target.value as Role)}
              className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm font-semibold shadow-sm appearance-none cursor-pointer focus:outline-none focus:border-indigo-500 text-slate-700"
            >
              <option value="admin">Admin</option>
              <option value="hr">HR Manager</option>
              <option value="employee">Employee</option>
            </select>
            <ChevronDown className="size-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {/* Nav */}
        <div className="flex-1 overflow-y-auto p-3 space-y-5">
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-3 mb-1.5">Overview</p>
            {navItem("dashboard", "Dashboard", LayoutDashboard)}
          </div>
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-3 mb-1.5">Administration</p>
            {navItem("admin", "Admin", ShieldAlert)}
            {navItem("company", "Company", Building2)}
            {navItem("hr", "HR", UserCheck)}
          </div>
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-3 mb-1.5">People</p>
            {navItem("employees", "Employees", Users)}
            {navItem("attendance", "Attendance", CalendarCheck)}
            {navItem("leave", "Leave", CalendarOff)}
          </div>
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-3 mb-1.5">Work</p>
            {navItem("projects", "Projects", FolderKanban)}
            {navItem("events", "Events", CalendarDays)}
            {navItem("messaging", "Messaging", MessageSquare)}
            <div onClick={() => setView("notifications")} className={`px-3 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-3 cursor-pointer transition-all ${view === "notifications" ? "bg-indigo-50 text-indigo-600 font-bold" : "text-slate-600 hover:bg-slate-50 hover:text-indigo-600"}`}>
              <Bell className={`size-4 ${view === "notifications" ? "text-indigo-500" : "text-slate-400"}`} />
              Notifications
              {unreadCount > 0 && <span className="ml-auto bg-indigo-600 text-white text-[10px] font-black px-1.5 py-0.5 rounded-full">{unreadCount}</span>}
            </div>
            <div onClick={() => setView("ai")} className={`px-3 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-3 cursor-pointer transition-all ${view === "ai" ? "bg-indigo-50 text-indigo-600 font-bold" : "text-indigo-600 bg-indigo-50/30 hover:bg-indigo-50"}`}>
              <Sparkles className="size-4 text-indigo-500" />AI Assistant
            </div>
          </div>
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-3 mb-1.5">Account</p>
            {navItem("billing", "Billing", CreditCard)}
            {navItem("settings", "Settings", Settings)}
          </div>
        </div>

        {/* Profile */}
        <div className="border-t border-slate-100 p-4 flex items-center gap-3 bg-slate-50/50">
          <div className="h-9 w-9 rounded-full bg-indigo-600 text-white flex items-center justify-center text-sm font-black shadow-sm">AC</div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-black text-slate-700 leading-tight truncate">Alex Carter</p>
            <p className="text-[11px] font-semibold text-slate-400 capitalize">{role}</p>
          </div>
          <MoreHorizontal className="w-4 h-4 text-slate-400 cursor-pointer hover:text-slate-600 flex-shrink-0" />
        </div>
      </aside>

      {/* ── Main Content ── */}
      <div className="flex-1 flex flex-col overflow-hidden">

        {/* Header */}
        <header className="h-14 border-b border-slate-100 bg-white flex items-center justify-between px-8 shrink-0">
          <div>
            <h1 className="text-xl font-extrabold tracking-tight text-indigo-500 capitalize">{view === "dashboard" ? "Dashboard" : view.charAt(0).toUpperCase() + view.slice(1)}</h1>
            <p className="text-[9px] font-black text-indigo-400 tracking-wider mt-0.5">{subtitle}</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative w-64">
              <Search className="size-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input type="text" placeholder="Search anything..." className="w-full bg-slate-50 border border-slate-100 rounded-xl pl-9 pr-12 py-1.5 text-sm font-medium focus:outline-none focus:border-indigo-500" />
              <span className="text-[10px] font-black text-slate-400 bg-white border border-slate-200 px-1.5 py-0.5 rounded absolute right-2 top-1/2 -translate-y-1/2 shadow-sm">⌘K</span>
            </div>
            <button onClick={() => setView("notifications")} className="p-2 text-slate-500 hover:bg-slate-50 border border-slate-100 rounded-xl relative">
              <Bell className="size-4" />
              {unreadCount > 0 && <span className="absolute top-1.5 right-1.5 size-2 bg-indigo-600 rounded-full border border-white" />}
            </button>
            <button onClick={() => setView("ai")} className="p-2 text-indigo-600 bg-indigo-50 hover:bg-indigo-100 border border-indigo-100/50 rounded-xl">
              <Sparkles className="size-4" />
            </button>
            <div className="h-8 w-8 rounded-full bg-indigo-600 text-white text-xs font-black flex items-center justify-center shadow-sm ml-1">AC</div>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-auto">
            <PageShell>
                
          <div className="max-w-10xl mx-auto px-8 py-6 space-y-6">

            {/* ── Dashboard Overview ── */}
            {view === "dashboard" && (
              <>
                {/* Stat Cards */}
                <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
                  {[
                    { label: "TOTAL WORKFORCE", value: "1,284", delta: "+12% MoM", icon: Users, tone: "default" },
                    { label: "ACTIVE TODAY", value: "942", delta: "+3% DoD", icon: Activity, tone: "default" },
                    { label: "LEAVE REQUESTS", value: "18", delta: "4 pending", icon: CalendarOff, tone: "warning" },
                    { label: "AI EFFICIENCY", value: "+22%", delta: "Powered by Workvian AI", icon: Sparkles, tone: "primary" },
                  ].map((s, i) => (
                    <div key={i} className={`rounded-2xl p-5 flex flex-col gap-3 border shadow-sm ${s.tone === "primary" ? "bg-indigo-600 border-indigo-500 text-white" : s.tone === "warning" ? "bg-amber-50 border-amber-100" : "bg-white border-slate-100"}`}>
                      <div className="flex items-center justify-between">
                        <p className={`text-[10px] font-black tracking-widest ${s.tone === "primary" ? "text-indigo-200" : "text-slate-400"}`}>{s.label}</p>
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${s.tone === "primary" ? "bg-white/20" : "bg-slate-50"}`}>
                          <s.icon className={`w-4 h-4 ${s.tone === "primary" ? "text-white" : s.tone === "warning" ? "text-amber-500" : "text-indigo-500"}`} />
                        </div>
                      </div>
                      <p className={`text-3xl font-black tracking-tight ${s.tone === "primary" ? "text-white" : "text-slate-800"}`}>{s.value}</p>
                      <p className={`text-xs font-semibold flex items-center gap-1 ${s.tone === "primary" ? "text-indigo-200" : "text-emerald-600"}`}>
                        {s.tone !== "primary" && <TrendingUp className="w-3 h-3" />}{s.delta}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Quick Nav */}
                <div className="grid grid-cols-4 gap-4">
                  {[
                    { label: "Employees", icon: Users, v: "employees" as View, count: "1,284" },
                    { label: "Leave", icon: CalendarOff, v: "leave" as View, count: "18 pending" },
                    { label: "Projects", icon: FolderKanban, v: "projects" as View, count: "5 active" },
                    { label: "AI Assistant", icon: Sparkles, v: "ai" as View, count: "Ask anything" },
                  ].map((item, i) => (
                    <button key={i} onClick={() => setView(item.v)} className="bg-white border border-slate-100 rounded-2xl p-5 flex items-center gap-4 hover:border-indigo-200 hover:shadow-md transition-all text-left group">
                      <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center group-hover:bg-indigo-100 transition-colors">
                        <item.icon className="w-5 h-5 text-indigo-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-slate-800">{item.label}</p>
                        <p className="text-xs text-slate-400 font-semibold mt-0.5">{item.count}</p>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-indigo-400 transition-colors" />
                    </button>
                  ))}
                </div>

                {/* Charts Row */}
                <div className="grid gap-5 lg:grid-cols-3">
                  {/* Attendance Chart */}
                  <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
                    <div className="px-6 pt-5 pb-3 flex items-center justify-between border-b border-slate-50">
                      <h3 className="text-sm font-black text-slate-700">Attendance · Last 7 days</h3>
                      <span className="text-xs text-indigo-600 font-bold cursor-pointer hover:underline" onClick={() => setView("attendance")}>View all →</span>
                    </div>
                    <div className="flex h-48 items-end gap-2.5 px-6 pb-5 pt-3">
                      {[68, 82, 74, 91, 88, 96, 80].map((v: number, i: number) => (
                        <div key={i} className="flex flex-1 flex-col items-center gap-1.5">
                          <div className="w-full rounded-lg bg-indigo-600/80 hover:bg-indigo-600 transition-colors cursor-pointer" style={{ height: `${v * 1.6}px` }} />
                          <span className="text-[10px] font-black text-slate-400">{["M", "T", "W", "T", "F", "S", "S"][i]}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Department Mix */}
                  <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
                    <div className="px-6 pt-5 pb-3 border-b border-slate-50 flex items-center justify-between">
                      <h3 className="text-sm font-black text-slate-700">Department mix</h3>
                      <span className="text-xs text-indigo-600 font-bold cursor-pointer hover:underline" onClick={() => setView("employees")}>Details →</span>
                    </div>
                    <div className="space-y-4 p-6">
                      {[
                        { name: "Engineering", pct: 42, color: "bg-indigo-600" },
                        { name: "Operations", pct: 28, color: "bg-violet-500" },
                        { name: "Creative", pct: 18, color: "bg-pink-500" },
                        { name: "Sales", pct: 12, color: "bg-emerald-500" },
                      ].map(({ name, pct, color }) => (
                        <div key={name}>
                          <div className="flex justify-between text-xs mb-1.5 font-bold text-slate-600">
                            <span>{name}</span><span className="text-indigo-600">{pct}%</span>
                          </div>
                          <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div className={`h-full ${color} rounded-full`} style={{ width: `${pct}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action Queue */}
                  <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
                    <div className="px-6 pt-5 pb-3 border-b border-slate-50">
                      <h3 className="text-sm font-black text-slate-700">Action queue</h3>
                    </div>
                    <ul className="divide-y divide-slate-50">
                      {[
                        { t: "Approve 4 leave requests", tag: "HR", icon: CalendarOff, urgent: true, v: "leave" as View },
                        { t: "Review payroll batch", tag: "Finance", icon: DollarSign, urgent: true, v: "billing" as View },
                        { t: "Onboard 2 new hires", tag: "People", icon: Users, urgent: false, v: "employees" as View },
                        { t: "Sign quarterly report", tag: "Admin", icon: Target, urgent: false, v: "admin" as View },
                      ].map(({ t, tag, icon: Icon, urgent, v }) => (
                        <li key={t} onClick={() => setView(v)} className="flex justify-between items-center px-6 py-3.5 text-sm hover:bg-slate-50 cursor-pointer transition-colors">
                          <div className="flex items-center gap-3">
                            <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${urgent ? "bg-red-50" : "bg-slate-50"}`}>
                              <Icon className={`w-3.5 h-3.5 ${urgent ? "text-red-500" : "text-slate-400"}`} />
                            </div>
                            <div>
                              <div className="font-bold text-slate-800 text-xs">{t}</div>
                              <div className="text-[10px] font-black text-indigo-600 mt-0.5 tracking-wider uppercase">{tag}</div>
                            </div>
                          </div>
                          <ArrowUpRight className="size-4 text-slate-400" />
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Recent Employees */}
                <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
                  <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
                    <h3 className="text-sm font-black text-slate-700">Recent Employee Activity</h3>
                    <button onClick={() => setView("employees")} className="text-xs text-indigo-600 font-bold hover:underline">View all →</button>
                  </div>
                  <div className="divide-y divide-slate-50">
                    {EMPLOYEES.slice(0, 5).map((e: Employee, i: number) => (
                      <div key={i} className="flex items-center justify-between px-6 py-3.5 hover:bg-slate-50 transition-colors">
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black ${e.avatarBg}`}>{e.avatar}</div>
                          <div>
                            <p className="text-sm font-bold text-slate-800">{e.name}</p>
                            <p className="text-xs text-slate-400">{e.role} · {e.dept}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="text-xs text-slate-400 font-semibold flex items-center gap-1"><MapPin className="w-3 h-3" />{e.location}</span>
                          <StatusBadge status={e.status} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* ── Other Views ── */}
            {view === "employees" && <EmployeesView />}
            {view === "attendance" && <AttendanceView />}
            {view === "leave" && <LeaveView />}
            {view === "projects" && <ProjectsView />}
            {view === "notifications" && <NotificationsView />}
            {view === "ai" && <AIAssistantView />}
            {view === "billing" && <BillingView />}
            {view === "settings" && <SettingsView />}

            {/* ── Placeholder Views ── */}
            {["admin", "company", "hr", "events", "messaging"].includes(view) && (
              <div className="flex flex-col items-center justify-center py-24 text-center">
                <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center mb-4">
                  <Zap className="w-8 h-8 text-indigo-400" />
                </div>
                <h3 className="text-lg font-black text-slate-700 mb-2 capitalize">{view} Module</h3>
                <p className="text-sm text-slate-400 font-medium max-w-xs">This module is fully functional in the complete build. Enable it from your plan settings.</p>
                <button onClick={() => setView("billing")} className="mt-5 px-5 py-2.5 bg-indigo-600 text-white text-sm font-bold rounded-xl hover:bg-indigo-700 transition-colors">Upgrade to unlock</button>
              </div>
            )}
          </div>
          </PageShell>
        </div>
      </div>
    </div>
  );
};

export default CompanyDashboard;
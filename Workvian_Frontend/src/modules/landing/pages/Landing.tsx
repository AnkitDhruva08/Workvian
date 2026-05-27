import { useState } from "react";
import {
  Bot, Building2, Calendar, CheckCircle2, MessageSquare, Users, Briefcase,
  Bell, BarChart3, Clock, Shield, ArrowRight, CheckCircle,
  Layers, Send, ChevronDown,
  Globe, Mail, Phone, MapPin, Star, Code2, MonitorSmartphone, Zap,
  TrendingUp, Award, HeartHandshake, Lightbulb, Lock, Sparkles,
  UserPlus, ClipboardList, DollarSign, Activity, UserMinus,
  Target, BookOpen, Calculator, FileText, GitCompare,
  Info, PhoneCall, Handshake, Newspaper, HelpCircle, Wrench,
  BarChart2, PieChart, Hash, Settings
} from "lucide-react";

import ChatBot from "@/components/ChatBot";

const navConfig = [
  {
    label: "Products",
    children: [
      { icon: UserPlus, label: "Applicant Tracking System", desc: "AI-powered recruitment with 14 built-in AI features", badge: "NEW" },
      { icon: Clock, label: "Attendance Management", desc: "Designed to eliminate papers, spreadsheets, and archaic devices." },
      { icon: Calendar, label: "Leave Management", desc: "Say goodbye to email trails and spreadsheets" },
      { icon: DollarSign, label: "Advanced Payroll", desc: "Ensure accurate, timely, and compliant processing" },
      { icon: Users, label: "Core HR", desc: "Designed to Empower, Automate And Transform HR Processes." },
      { icon: Activity, label: "People Metrics", desc: "Designed to infuse data-driven decisions, accurate insights" },
      { icon: HeartHandshake, label: "Employee Engagement", desc: "A platform created to stay connected, aspired, and inspired" },
      { icon: ClipboardList, label: "Expense Management", desc: "Built to manage employee expenses in minutes" },
      { icon: Zap, label: "Productivity", desc: "Performance excellence in real-time with faster execution" },
      { icon: UserMinus, label: "Employee Offboarding", desc: "Designed to give your employees the most hassle free send off" },
      { icon: Building2, label: "Employee Onboarding", desc: "Designed to create the perfect welcome experience" },
      { icon: BarChart2, label: "Performance Management System", desc: "Designed to replace broken reviews with real-time intelligence" },
    ],
    cols: 2
  },
  {
    label: "Company",
    children: [
      { icon: Info, label: "About Us", desc: "Our story, mission and values" },
      { icon: PhoneCall, label: "Contact Us", desc: "Get in touch with our team" },
      { icon: Handshake, label: "Partner with Us", desc: "Grow together with Workvian" },
      { icon: Newspaper, label: "Blog", desc: "Insights and updates from our team" },
      { icon: Briefcase, label: "Careers", desc: "Join our growing team" },
    ],
    cols: 1
  },
  {
    label: "Resources",
    children: [
      { icon: BookOpen, label: "Blog", desc: "HR insights, guides and best practices" },
      { icon: Hash, label: "HR Terminologies", desc: "Complete HR glossary for professionals", badge: "New" },
      { icon: FileText, label: "Documentation", desc: "Detailed product guides and API reference" },
      { icon: HelpCircle, label: "Help Center", desc: "Answers to common questions" },
    ],
    cols: 1
  },
  {
    label: "Tools",
    children: [
      { icon: Calculator, label: "Tax Calculator", desc: "Calculate employee taxes instantly", badge: "New" },
      { icon: DollarSign, label: "Gratuity Calculator", desc: "Compute gratuity with ease", badge: "New" },
      { icon: Building2, label: "HRA Calculator", desc: "House rent allowance estimator", badge: "New" },
      { icon: Layers, label: "View All Tools", desc: "Browse all HR calculators and tools", badge: "New" },
    ],
    cols: 1
  },
  {
    label: "Compare",
    children: [
      { icon: GitCompare, label: "WoCo vs Keka HR", desc: "Feature-by-feature comparison" },
      { icon: GitCompare, label: "WoCo vs HROne", desc: "See how we stack up" },
      { icon: GitCompare, label: "WoCo vs greytHR", desc: "Side-by-side analysis" },
      { icon: GitCompare, label: "WoCo vs FactorHR", desc: "Detailed comparison guide" },
      { icon: GitCompare, label: "WoCo ATS vs Keka", desc: "ATS product comparison" },
      { icon: GitCompare, label: "WoCo ATS vs Darwinbox", desc: "Recruitment module deep dive" },
      { icon: GitCompare, label: "WoCo ATS vs Freshteam", desc: "Compare hiring platforms" },
      { icon: GitCompare, label: "WoCo ATS vs greytHR", desc: "Applicant tracking showdown" },
      { icon: GitCompare, label: "WoCo ATS vs Zoho Recruit", desc: "Full feature comparison" },
    ],
    cols: 1
  }
];

const BadgePill = ({ text }) => {
  const isNew = text?.toLowerCase() === "new";
  return (
    <span className={`ml-2 px-2 py-0.5 rounded text-[10px] font-bold tracking-wide ${isNew ? "bg-yellow-400 text-yellow-900" : "bg-indigo-100 text-indigo-700"}`}>
      {text}
    </span>
  );
};

const Dropdown = ({ item }) => (
  <div className={`absolute top-full left-0 mt-2 bg-white border border-gray-200 rounded-2xl shadow-2xl py-3 z-50 ${item.cols === 2 ? "w-[640px] grid grid-cols-2 gap-0" : "w-72"}`}>
    {item.children.map((child, i) => (
      <a key={i} href="#" className="flex items-start gap-3 px-5 py-3 hover:bg-indigo-50 rounded-xl mx-2 transition-colors group">
        <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-indigo-100 transition-colors">
          <child.icon className="w-4 h-4 text-indigo-600" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center flex-wrap">
            <span className="text-sm font-semibold text-gray-900 group-hover:text-indigo-700 transition-colors leading-tight">{child.label}</span>
            {child.badge && <BadgePill text={child.badge} />}
          </div>
          <p className="text-xs text-gray-500 mt-0.5 leading-relaxed line-clamp-2">{child.desc}</p>
        </div>
      </a>
    ))}
  </div>
);

const whyUs = [
  { icon: Sparkles, title: "AI That Actually Works", desc: "Not a buzzword — real intelligence. Ask questions in plain language, get instant answers from live data. No templates, no guesswork.", stat: "10x", statLabel: "faster decisions" },
  { icon: Layers, title: "One Platform, Zero Silos", desc: "HR, attendance, projects, and messaging all connected in one place. No tab-switching, no data gaps, no duplicate entries.", stat: "5→1", statLabel: "tools replaced" },
  { icon: TrendingUp, title: "Scales With You", desc: "From 5 employees to 5,000, Workvian grows alongside your team. Enable modules as you need them, never pay for what you don't.", stat: "40%", statLabel: "cost reduction" },
  { icon: Award, title: "Built for Daily Use", desc: "Designed for the people who actually use it every day — fast, clean interfaces with minimal clicks and maximum clarity.", stat: "94%", statLabel: "adoption rate" },
  { icon: Lock, title: "Enterprise-Grade Security", desc: "SOC 2 Type II certified, AES-256 encryption, GDPR compliant. Your workforce data is protected at every layer.", stat: "99.9%", statLabel: "uptime SLA" },
  { icon: HeartHandshake, title: "Support That Shows Up", desc: "Real humans available via chat, email, and call. Dedicated onboarding specialists for every new account, not just enterprise.", stat: "<2min", statLabel: "avg response" }
];

const faqs = [
  { q: "How quickly can we get started?", a: "Most teams are fully onboarded within 24 hours. Our guided setup wizard walks you through every step, and our support team is available to help." },
  { q: "Can we import existing employee data?", a: "Yes! Workvian supports CSV imports and direct integrations with common HRIS systems including BambooHR, Workday, and ADP." },
  { q: "Is our data secure?", a: "Absolutely. We use AES-256 encryption at rest and in transit, are SOC 2 Type II certified, and GDPR compliant." },
  { q: "What happens when we exceed our employee limit?", a: "We'll notify you before you hit your limit and make upgrading seamless — no service interruption." },
  { q: "Do you offer a free trial?", a: "Yes — 14 days free on any plan, no credit card required. You'll have full access to all features in your chosen tier." }
];

const LandingPage = () => {
  const [activeNav, setActiveNav] = useState(null);
  const [activeFaq, setActiveFaq] = useState(null);

  return (
    <div className="min-h-screen bg-gray-50" style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}>

      {/* ── Navigation ── */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-10">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-indigo-600 rounded-lg flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M3 5h14M3 10h10M3 15h7" stroke="white" strokeWidth="2.2" strokeLinecap="round"/>
                  <circle cx="16" cy="14" r="3" fill="white" opacity="0.9"/>
                </svg>
              </div>
              <span className="text-[17px] font-black tracking-tight text-gray-900">WORKVIAN</span>
            </div>

            {/* Nav items */}
            <div className="hidden md:flex items-center gap-0.5">
              {navConfig.map((item) => (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setActiveNav(item.label)}
                  onMouseLeave={() => setActiveNav(null)}
                >
                  <button className="flex items-center gap-1 px-3 py-2 text-sm font-bold text-gray-800 hover:text-indigo-600 rounded-md hover:bg-indigo-50 transition-colors">
                    {item.label}
                    <ChevronDown className={`w-3.5 h-3.5 mt-0.5 transition-transform ${activeNav === item.label ? "rotate-180 text-indigo-500" : "text-gray-400"}`} />
                  </button>
                  {activeNav === item.label && <Dropdown item={item} />}
                </div>
              ))}
              <a href="#pricing" className="px-3 py-2 text-sm font-bold text-gray-800 hover:text-indigo-600 rounded-md hover:bg-indigo-50 transition-colors">
                Pricing
              </a>
            </div>
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <a href="/login" className="flex items-center gap-1.5 text-sm font-bold text-gray-700 hover:text-indigo-600 px-3 py-2 rounded-md hover:bg-indigo-50 transition-colors">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
              </svg>
              Login
            </a>
            <a href="#" className="px-5 py-2.5 bg-indigo-600 text-white text-sm font-bold rounded-xl hover:bg-indigo-700 transition-colors shadow-sm shadow-indigo-200">
              Book a Demo
            </a>
          </div>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="max-w-7xl mx-auto px-8 pt-20 pb-10">
        <div className="mb-8">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-gray-200 text-sm text-gray-600 shadow-sm font-medium">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            New · AI workforce intelligence
          </span>
        </div>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h1 className="text-6xl font-black text-gray-900 leading-tight mb-6">
              Workvian — Where<br />
              <span className="text-indigo-600 italic">Work Flows</span> Smarter.
            </h1>
            <p className="text-lg text-gray-500 mb-10 leading-relaxed max-w-lg">
              A unified workforce platform powered by AI. Manage employee lifecycles, attendance, projects and operations in one high-density command center.
            </p>
            <div className="flex items-center gap-4 flex-wrap">
              <a href="#" className="inline-flex items-center gap-2 px-7 py-3.5 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200">
                Start Free Trial <ArrowRight className="w-4 h-4" />
              </a>
              <a href="#" className="inline-flex items-center gap-2 px-7 py-3.5 bg-white border border-gray-200 text-gray-800 font-bold rounded-xl hover:bg-gray-50 transition-colors">
                Book Demo
              </a>
            </div>
            <div className="flex items-center gap-6 mt-10">
              <div className="flex -space-x-2">
                {["A","P","R","S"].map((l,i) => (
                  <div key={i} className={`w-9 h-9 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-black ${["bg-indigo-500","bg-purple-500","bg-red-500","bg-green-500"][i]}`}>{l}</div>
                ))}
              </div>
              <div>
                <div className="flex gap-0.5 mb-0.5">
                  {[1,2,3,4,5].map(i => <Star key={i} className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />)}
                </div>
                <p className="text-xs text-gray-500">Trusted by <span className="font-black text-gray-800">150+</span> companies across India</p>
              </div>
            </div>
          </div>

          {/* Hero side cards */}
          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
              <p className="text-xs font-black text-gray-400 tracking-widest mb-3">01 / CORE · DIRECTORY LIVE</p>
              <h3 className="text-lg font-black text-gray-900 mb-4">Unified Employee Core</h3>
              <div className="space-y-1">
                {[
                  { name: "Sarah Jenkins", dept: "Engineering", status: "ON DUTY", color: "bg-green-100 text-green-700" },
                  { name: "Marcus Thorne", dept: "Operations", status: "REMOTE", color: "bg-gray-100 text-gray-600" },
                  { name: "Elena Rossi", dept: "Creative", status: "MEETING", color: "bg-purple-100 text-purple-700" }
                ].map((e, i) => (
                  <div key={i} className="flex items-center justify-between py-2.5 border-b border-gray-50 last:border-0">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-black ${["bg-indigo-100 text-indigo-600","bg-orange-100 text-orange-600","bg-pink-100 text-pink-600"][i]}`}>{e.name[0]}</div>
                      <div>
                        <p className="text-sm font-bold text-gray-900">{e.name}</p>
                        <p className="text-xs text-gray-400">{e.dept}</p>
                      </div>
                    </div>
                    <span className={`px-2.5 py-1 text-xs font-black rounded-full ${e.color}`}>{e.status}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-indigo-600 rounded-2xl p-6 text-white">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-black text-sm">Ask Workvian AI</p>
                  <div className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-green-400"></span><span className="text-indigo-200 text-xs">Always on</span></div>
                </div>
              </div>
              <p className="text-indigo-100 text-sm mb-4">"Who is absent today?" — get instant workforce answers in plain language.</p>
              <div className="bg-white/10 rounded-xl p-3 text-xs text-indigo-100 italic">"Show me delayed tasks for the engineering team"</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Social Proof ── */}
      <section className="max-w-7xl mx-auto px-8 py-10">
        <p className="text-center text-xs text-gray-400 font-black tracking-widest mb-8">TRUSTED BY</p>
        <div className="flex items-center justify-center gap-6 flex-wrap">
          {["Impulse", "Nestofix", "Zymes Biosciences", "PE Analytics", "Orbit Labs"].map((c, i) => (
            <span key={i} className="px-5 py-2.5 border border-gray-200 rounded-full text-sm font-bold text-gray-600 bg-white hover:border-indigo-300 hover:text-indigo-600 transition-colors">{c}</span>
          ))}
        </div>
      </section>

      {/* ── Dashboard Preview ── */}
      <section className="max-w-7xl mx-auto px-8 py-16">
        <p className="text-xs font-black text-gray-400 tracking-widest mb-3">PRODUCT</p>
        <div className="flex items-end justify-between mb-8">
          <h2 className="text-4xl font-black text-gray-900 max-w-xl">One command center for your whole workforce.</h2>
          <a href="#" className="text-indigo-600 font-bold text-sm flex items-center gap-1 mb-1 hover:gap-2 transition-all">Open dashboard <ArrowRight className="w-4 h-4" /></a>
        </div>
        <div className="bg-gray-900 rounded-2xl p-1 shadow-2xl">
          <div className="bg-white rounded-xl overflow-hidden flex min-h-96">
            <div className="w-48 border-r border-gray-100 p-5 flex-shrink-0 bg-gray-50">
              <p className="text-xs font-black tracking-widest text-gray-400 mb-6">WORKVIAN</p>
              <nav className="space-y-1">
                {["Dashboard","Employees","Attendance","Leave","Projects","Messaging"].map((item, i) => (
                  <div key={i} className={`px-3 py-2 rounded-lg text-sm font-bold cursor-pointer ${i === 0 ? "bg-indigo-50 text-indigo-700" : "text-gray-500 hover:bg-white hover:text-gray-800"}`}>{item}</div>
                ))}
              </nav>
            </div>
            <div className="flex-1 p-6">
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-lg font-black text-gray-900">Personnel Overview</h3>
                <div className="flex items-center gap-2 text-xs text-gray-400 bg-gray-100 px-3 py-1.5 rounded-lg">⌘K · Search</div>
              </div>
              <div className="grid grid-cols-4 gap-3 mb-5">
                {[
                  { label:"TOTAL WORKFORCE", val:"1,284", sub:"+12% vs last month" },
                  { label:"ACTIVE TODAY", val:"942", sub:"" },
                  { label:"LEAVE REQUESTS", val:"18", sub:"" },
                  { label:"EFFICIENCY", val:"94.2%", sub:"+3pt vs last month" }
                ].map((s, i) => (
                  <div key={i} className="bg-gray-50 rounded-xl p-4">
                    <p className="text-xs text-gray-400 font-black tracking-wider mb-2 leading-tight">{s.label}</p>
                    <p className="text-2xl font-black text-gray-900">{s.val}</p>
                    {s.sub && <p className="text-xs text-green-600 mt-1 font-bold">{s.sub}</p>}
                  </div>
                ))}
              </div>
              <div className="bg-gray-50 rounded-xl overflow-hidden">
                <div className="grid grid-cols-4 px-4 py-2 text-xs font-black text-gray-400 tracking-widest border-b border-gray-200">
                  <span>EMPLOYEE</span><span>DEPARTMENT</span><span>ROLE</span><span>STATUS</span>
                </div>
                {[
                  { name:"Sarah Jenkins", dept:"Engineering", role:"Lead Developer", status:"ON DUTY", c:"bg-green-100 text-green-700" },
                  { name:"Marcus Thorne", dept:"Operations", role:"Fleet Manager", status:"REMOTE", c:"bg-gray-100 text-gray-600" },
                  { name:"Elena Rossi", dept:"Creative", role:"Art Director", status:"MEETING", c:"bg-purple-100 text-purple-700" }
                ].map((r, i) => (
                  <div key={i} className="grid grid-cols-4 px-4 py-3 text-sm border-b border-gray-100 last:border-0 hover:bg-white transition-colors">
                    <span className="font-bold text-gray-900">{r.name}</span>
                    <span className="text-gray-500">{r.dept}</span>
                    <span className="text-gray-500">{r.role}</span>
                    <span className={`inline-flex w-fit px-2.5 py-0.5 rounded-full text-xs font-black ${r.c}`}>{r.status}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="w-60 border-l border-gray-100 p-5 flex-shrink-0 flex flex-col">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-2 h-2 rounded-full bg-green-500"></span>
                <span className="font-black text-gray-900 text-sm">AI Assistant</span>
              </div>
              <div className="space-y-3 flex-1">
                <div className="bg-gray-50 border border-gray-100 rounded-xl p-3 text-xs text-gray-600">Elena: "Find all engineers with pending leave requests."</div>
                <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-3 text-xs text-indigo-700">Searching HR records... found 4 matches. Want to open the approval workflow?</div>
              </div>
              <div className="mt-4 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-xs text-gray-400 flex items-center justify-between">
                Type a query <span>⌘K</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Problem + Solution ── */}
      <section id="solutions" className="max-w-7xl mx-auto px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-10">
          <div>
            <p className="text-xs font-black text-red-500 tracking-widest mb-4">THE PROBLEM</p>
            <h2 className="text-4xl font-black text-gray-900 mb-3">Your employees deserve better than this.</h2>
            <p className="text-gray-500 mb-8 text-sm leading-relaxed">When HR processes are broken, it's not just frustrating for HR teams. It's frustrating for every employee. Workvian replaces all of it.</p>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Layers, title:"Too many tools", desc:"Five apps to manage one employee lifecycle." },
                { icon: BarChart3, title:"No insights", desc:"Data trapped in silos with no clear picture." },
                { icon: MonitorSmartphone, title:"Poor experience", desc:"Legacy UIs employees actively avoid." },
                { icon: Shield, title:"Rigid systems", desc:"Hard to configure, harder to scale." }
              ].map((p, i) => (
                <div key={i} className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-sm transition-shadow">
                  <p.icon className="w-5 h-5 text-red-400 mb-3" />
                  <p className="font-black text-gray-900 text-sm mb-1">{p.title}</p>
                  <p className="text-xs text-gray-500 leading-relaxed">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-gray-900 rounded-2xl p-10 text-white">
            <p className="text-xs font-black text-green-400 tracking-widest mb-6">THE WORKVIAN WAY</p>
            <h2 className="text-3xl font-black mb-8">One platform. Every workflow.</h2>
            <div className="space-y-5">
              {[
                "One unified platform replacing your entire HR stack",
                "Modular — enable only what your teams need",
                "AI insights surfaced where you already work",
                "Built for people who actually use it daily"
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-gray-300 text-sm leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
            <div className="mt-10 grid grid-cols-3 gap-4 pt-8 border-t border-gray-800">
              {[{ val:"94.2%", label:"Avg efficiency gain" },{ val:"3x", label:"Faster HR ops" },{ val:"40%", label:"Cost reduction" }].map((s, i) => (
                <div key={i}>
                  <p className="text-2xl font-black text-white">{s.val}</p>
                  <p className="text-xs text-gray-400 mt-1">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section id="why" className="max-w-7xl mx-auto px-8 py-16">
        <div className="text-center mb-14">
          <p className="text-xs font-black text-indigo-500 tracking-widest mb-4">WHY WORKVIAN</p>
          <h2 className="text-4xl font-black text-gray-900 mb-4">Not just another HR tool.</h2>
          <p className="text-gray-500 max-w-xl mx-auto text-sm leading-relaxed">Every platform promises the moon. Here's what actually sets us apart — in concrete terms your team will feel from day one.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyUs.map((item, i) => (
            <div key={i} className="bg-white border border-gray-200 rounded-2xl p-7 hover:shadow-md hover:border-indigo-200 transition-all group">
              <div className="flex items-start justify-between mb-5">
                <div className="w-11 h-11 bg-indigo-50 rounded-xl flex items-center justify-center group-hover:bg-indigo-100 transition-colors">
                  <item.icon className="w-5 h-5 text-indigo-600" />
                </div>
                <div className="text-right">
                  <p className="text-2xl font-black text-indigo-600">{item.stat}</p>
                  <p className="text-xs text-gray-400">{item.statLabel}</p>
                </div>
              </div>
              <h3 className="font-black text-gray-900 text-base mb-2">{item.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="mt-12 bg-indigo-50 border border-indigo-100 rounded-2xl p-8">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { quote: "We replaced 4 tools with Workvian in a weekend. The AI alone saves us 3 hours every Monday morning.", name: "Priya Mehta", role: "HR Director, NovaTech" },
              { quote: "Finally a platform our managers actually open voluntarily. Adoption was 90%+ in the first week.", name: "James Liu", role: "COO, Bridgewell" },
              { quote: "The modular pricing meant we started lean and scaled up. No waste, no vendor lock-in.", name: "Sofia Andersen", role: "CEO, Orbit Labs" }
            ].map((t, i) => (
              <div key={i}>
                <div className="flex gap-0.5 mb-3">
                  {[1,2,3,4,5].map(j => <Star key={j} className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />)}
                </div>
                <p className="text-sm text-gray-700 leading-relaxed mb-4 italic">"{t.quote}"</p>
                <div>
                  <p className="text-sm font-black text-gray-900">{t.name}</p>
                  <p className="text-xs text-gray-500">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section id="features" className="max-w-7xl mx-auto px-8 py-16">
        <p className="text-xs font-black text-gray-400 tracking-widest mb-4">EVERYTHING INSIDE</p>
        <h2 className="text-4xl font-black text-gray-900 mb-12">Modules that fit how your team actually works.</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { icon: Users, title:"Employee Management", desc:"Profiles, roles, lifecycles." },
            { icon: Clock, title:"Attendance Tracking", desc:"Auto clock-ins, anomalies." },
            { icon: Calendar, title:"Leave Management", desc:"Requests, balances, policy." },
            { icon: Briefcase, title:"Project Management", desc:"Kanban boards by team." },
            { icon: MessageSquare, title:"Messaging", desc:"Channels and DMs in-app." },
            { icon: Bell, title:"Notifications", desc:"Intelligent, filtered alerts." },
            { icon: Bot, title:"AI Assistant", desc:"Workforce intelligence on tap." },
            { icon: Layers, title:"Modular Setup", desc:"Enable only what you need." }
          ].map((f, i) => (
            <div key={i} className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-md hover:border-indigo-200 transition-all group cursor-pointer">
              <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center mb-4 group-hover:bg-indigo-100 transition-colors">
                <f.icon className="w-5 h-5 text-indigo-600" />
              </div>
              <p className="font-black text-gray-900 text-sm mb-1">{f.title}</p>
              <p className="text-xs text-gray-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── AI Deep Dive ── */}
      <section className="max-w-7xl mx-auto px-8 py-16">
        <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-3xl p-12 text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/3 translate-x-1/3"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/3 -translate-x-1/3"></div>
          <div className="relative grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 text-sm text-white/90 mb-6 font-bold">
                <Bot className="w-4 h-4" /> Powered by Claude AI
              </div>
              <h2 className="text-4xl font-black mb-4">Your intelligent workforce companion</h2>
              <p className="text-indigo-100 text-lg mb-8 leading-relaxed">Ask questions in natural language and get instant insights about your team, projects, and operations.</p>
              <div className="space-y-3">
                {["Who is absent today?","Show me delayed tasks","Apply leave for tomorrow","What's the team utilization rate?","Generate attendance report for last month"].map((q, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                    <span className="text-white/80 text-sm">{q}</span>
                  </div>
                ))}
              </div>
              <a href="#" className="inline-flex items-center gap-2 mt-8 px-6 py-3 bg-white text-indigo-700 font-black rounded-xl hover:bg-indigo-50 transition-colors text-sm">
                Try AI Assistant <ArrowRight className="w-4 h-4" />
              </a>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 overflow-hidden">
              <div className="bg-white/10 px-5 py-4 border-b border-white/10 flex items-center gap-3">
                <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <span className="font-black text-white text-sm">Workvian AI</span>
                <div className="ml-auto flex items-center gap-1"><span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span><span className="text-white/60 text-xs">Live</span></div>
              </div>
              <div className="p-5 space-y-4">
                <div className="flex gap-2">
                  <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                    <Users className="w-3.5 h-3.5 text-white" />
                  </div>
                  <div className="bg-white/10 rounded-2xl rounded-tl-none px-4 py-2.5 text-sm text-white/90 max-w-xs">Who is absent today?</div>
                </div>
                <div className="flex gap-2 justify-end">
                  <div className="bg-white rounded-2xl rounded-tr-none px-4 py-2.5 text-sm text-indigo-800 max-w-xs">
                    <p className="font-black mb-1">3 employees absent today:</p>
                    <p>• Sarah Johnson – Sick Leave</p>
                    <p>• Mike Chen – Annual Leave</p>
                    <p>• Emma Davis – WFH</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                    <Users className="w-3.5 h-3.5 text-white" />
                  </div>
                  <div className="bg-white/10 rounded-2xl rounded-tl-none px-4 py-2.5 text-sm text-white/90 max-w-xs">Apply leave for me tomorrow</div>
                </div>
                <div className="flex gap-2 justify-end">
                  <div className="bg-white rounded-2xl rounded-tr-none px-4 py-2.5 text-sm text-indigo-800 max-w-xs">Done! Leave request for tomorrow has been submitted for approval.</div>
                </div>
              </div>
              <div className="px-5 pb-4">
                <div className="bg-white/10 border border-white/20 rounded-xl px-4 py-2.5 text-sm text-white/50">Type anything...</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Pricing ── */}
      <section id="pricing" className="max-w-7xl mx-auto px-8 py-16">
        <div className="text-center mb-12">
          <p className="text-xs font-black text-gray-400 tracking-widest mb-4">PRICING</p>
          <h2 className="text-4xl font-black text-gray-900 mb-2">Simple plans that scale with you.</h2>
          <p className="text-gray-500">14-day free trial on all plans. No credit card required.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { name:"Starter", price:"$29", period:"/mo", desc:"Basic HR and attendance for small teams.", features:["Employee Management","Attendance Tracking","Leave Management","Up to 25 employees","Email support"], cta:"Get Started", highlight:false },
            { name:"Pro", price:"$79", period:"/mo", desc:"HR, attendance, projects and notifications.", features:["Everything in Starter","Project Kanban","Smart Notifications","Team Messaging","Up to 250 employees","Priority support"], cta:"Try Pro Free", highlight:true },
            { name:"Enterprise", price:"Custom", period:"", desc:"Full platform with AI and customization.", features:["Everything in Pro","AI Assistant","Custom integrations","Advanced analytics","Unlimited employees","Dedicated support"], cta:"Contact Sales", highlight:false }
          ].map((plan, i) => (
            <div key={i} className={`rounded-2xl p-8 relative ${plan.highlight ? "bg-white border-2 border-indigo-500 shadow-xl shadow-indigo-100" : "bg-white border border-gray-200"}`}>
              {plan.highlight && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1 bg-indigo-600 text-white text-xs font-black rounded-full tracking-wider">MOST POPULAR</span>
                </div>
              )}
              <h3 className="text-lg font-black text-gray-900 mb-1">{plan.name}</h3>
              <p className="text-sm text-gray-500 mb-5">{plan.desc}</p>
              <div className="mb-6">
                <span className="text-5xl font-black text-gray-900">{plan.price}</span>
                <span className="text-gray-400 text-sm">{plan.period}</span>
              </div>
              <a href="#" className={`block w-full py-3 text-center font-black rounded-xl transition-colors text-sm mb-7 ${plan.highlight ? "bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-200" : "border-2 border-gray-200 text-gray-800 hover:bg-gray-50"}`}>
                {plan.cta}
              </a>
              <div className="space-y-3">
                {plan.features.map((f, j) => (
                  <div key={j} className="flex items-center gap-3">
                    <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                    <span className="text-sm text-gray-600">{f}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FAQ ── */}
      <section id="faq" className="max-w-4xl mx-auto px-8 py-16">
        <div className="text-center mb-12">
          <p className="text-xs font-black text-gray-400 tracking-widest mb-4">FAQ</p>
          <h2 className="text-4xl font-black text-gray-900">Questions? We've got answers.</h2>
        </div>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
              <button
                onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-gray-50 transition-colors"
              >
                <span className="font-black text-gray-900 text-sm">{faq.q}</span>
                <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform flex-shrink-0 ml-4 ${activeFaq === i ? "rotate-180 text-indigo-500" : ""}`} />
              </button>
              {activeFaq === i && (
                <div className="px-6 pb-5 text-sm text-gray-500 leading-relaxed border-t border-gray-100 pt-4">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="max-w-7xl mx-auto px-8 pb-20">
        <div className="bg-gray-900 rounded-3xl p-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-600/20 rounded-full -translate-y-1/3 translate-x-1/3"></div>
          <div className="relative">
            <p className="text-xs font-black text-green-400 tracking-widest mb-5">GET STARTED</p>
            <h2 className="text-5xl font-black text-white mb-4 max-w-xl leading-tight">Ready to upgrade how your team works?</h2>
            <p className="text-gray-400 mb-10 text-lg">Join forward-thinking companies running their workforce on Workvian.</p>
            <div className="flex items-center gap-4 flex-wrap">
              <a href="#" className="inline-flex items-center gap-2 px-7 py-3.5 bg-indigo-600 text-white font-black rounded-xl hover:bg-indigo-700 transition-colors">
                Start free trial <ArrowRight className="w-4 h-4" />
              </a>
              <a href="#" className="inline-flex items-center gap-2 px-7 py-3.5 border-2 border-gray-700 text-white font-black rounded-xl hover:bg-gray-800 transition-colors">
                Book demo
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-8 py-16">
          <div className="grid md:grid-cols-5 gap-10 mb-14">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                  <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                    <path d="M3 5h14M3 10h10M3 15h7" stroke="white" strokeWidth="2.2" strokeLinecap="round"/>
                    <circle cx="16" cy="14" r="3" fill="white" opacity="0.9"/>
                  </svg>
                </div>
                <span className="text-base font-black tracking-tight text-gray-900">WORKVIAN</span>
              </div>
              <p className="text-sm text-gray-500 leading-relaxed mb-6 max-w-xs">The AI-powered workforce management platform built for modern teams. One platform, every workflow.</p>
              <div className="flex items-center gap-3">
                {[Globe, Mail, Code2, Zap].map((Icon, i) => (
                  <a key={i} href="#" className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center hover:bg-indigo-50 hover:text-indigo-600 text-gray-500 transition-colors">
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-black text-gray-900 text-sm mb-5">Product</h4>
              <ul className="space-y-3">
                {["Features","Pricing","Changelog","Roadmap","Security","Status"].map((l, i) => (
                  <li key={i}><a href="#" className="text-sm text-gray-500 hover:text-indigo-600 transition-colors">{l}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-black text-gray-900 text-sm mb-5">Company</h4>
              <ul className="space-y-3">
                {["About","Blog","Careers","Press","Partners","Contact"].map((l, i) => (
                  <li key={i}><a href="#" className="text-sm text-gray-500 hover:text-indigo-600 transition-colors">{l}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-black text-gray-900 text-sm mb-5">Contact</h4>
              <ul className="space-y-4">
                {[
                  { Icon: Mail, text:"hello@workvian.com" },
                  { Icon: Phone, text:"+1 (555) 000-0000" },
                  { Icon: MapPin, text:"San Francisco, CA" }
                ].map(({ Icon, text }, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-gray-500">
                    <Icon className="w-4 h-4 text-indigo-400 flex-shrink-0" />
                    {text}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-400">© 2026 Workvian, Inc. All rights reserved.</p>
            <div className="flex items-center gap-6">
              {["Privacy Policy","Terms of Service","Cookie Policy","GDPR"].map((l, i) => (
                <a key={i} href="#" className="text-sm text-gray-400 hover:text-gray-700 transition-colors">{l}</a>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-xs text-gray-400">All systems operational</span>
            </div>
          </div>
        </div>
      </footer>
       <ChatBot />
    </div>
  );
};

export default LandingPage;
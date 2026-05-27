[ React Frontend (Next.js / Vite) ]
                |
                ↓
        [ API Gateway / Nginx ]
                |
        ---------------------
        |         |         |
        ↓         ↓         ↓
 [ Django Core ] [ AI Service ] [ Realtime Service ]
        |              |              |
        ↓              ↓              ↓
   [ PostgreSQL ]   [ Vector DB ]   [ Redis / WebSocket ]
        |
        ↓
   [ Object Storage (S3) ]







src/
├── app/                          # 🔥 CORE APP (entry, routing, guards)
│   ├── App.tsx
│   ├── router.tsx
│   ├── providers.tsx
│   │
│   ├── guards/                  # 🔐 AUTH + ROLE + MODULE CONTROL
│   │   ├── AuthGuard.tsx
│   │   ├── RoleGuard.tsx
│   │   └── ModuleGuard.tsx
│
├── modules/                      # 🧩 FEATURE-BASED MODULES (MAIN PART)
│
│   ├── auth/
│   │   ├── pages/
│   │   │   ├── Login.tsx
│   │   │   └── Register.tsx
│   │   ├── api.ts
│   │   ├── store.ts
│   │   └── types.ts
│
│   ├── dashboard/
│   │   ├── pages/
│   │   │   └── Dashboard.tsx
│   │   └── components/
│
│   ├── company/
│   │   ├── pages/
│   │   │   └── CompanyList.tsx
│   │   ├── api.ts
│   │   └── types.ts
│
│   ├── employee/
│   │   ├── pages/
│   │   │   ├── EmployeeList.tsx
│   │   │   └── EmployeeProfile.tsx
│   │   ├── components/
│   │   │   ├── EmployeeTable.tsx
│   │   │   └── EmployeeCard.tsx
│   │   ├── api.ts
│   │   └── types.ts
│
│   ├── attendance/
│   │   ├── pages/
│   │   │   ├── AttendanceDashboard.tsx
│   │   │   └── AttendanceCalendar.tsx
│   │   ├── components/
│   │   ├── api.ts
│   │   └── types.ts
│
│   ├── leave/
│   │   ├── pages/
│   │   │   ├── LeaveList.tsx
│   │   │   └── ApplyLeave.tsx
│   │   ├── components/
│   │   ├── api.ts
│   │   └── types.ts
│
│   ├── projects/
│   │   ├── pages/
│   │   │   ├── KanbanBoard.tsx
│   │   │   └── ProjectDetails.tsx
│   │   ├── components/
│   │   │   ├── TaskCard.tsx
│   │   │   └── Column.tsx
│   │   ├── api.ts
│   │   └── types.ts
│
│   ├── messaging/
│   │   ├── pages/
│   │   │   └── Chat.tsx
│   │   ├── components/
│   │   ├── socket.ts
│   │   └── types.ts
│
│   ├── notifications/
│   │   ├── components/
│   │   └── store.ts
│
│   ├── ai/                       # 🤖 AI MODULE (VERY IMPORTANT)
│   │   ├── pages/
│   │   │   └── AIAssistant.tsx
│   │   ├── components/
│   │   │   ├── ChatBox.tsx
│   │   │   └── PromptSuggestions.tsx
│   │   ├── api.ts
│   │   └── types.ts
│
│   ├── billing/
│   │   ├── pages/
│   │   │   ├── Pricing.tsx
│   │   │   └── Subscription.tsx
│   │   ├── components/
│   │   └── api.ts
│
│   ├── landing/                 # 🌐 LANDING PAGE (MARKETING)
│   │   ├── pages/
│   │   │   └── Landing.tsx
│   │   ├── components/
│   │   │   ├── Hero.tsx
│   │   │   ├── Features.tsx
│   │   │   ├── Pricing.tsx
│   │   │   └── Footer.tsx
│
├── components/                  # 🔁 GLOBAL REUSABLE UI
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Card.tsx
│   │   ├── Modal.tsx
│   │   └── Badge.tsx
│   │
│   ├── layout/
│   │   ├── Sidebar.tsx
│   │   ├── Navbar.tsx
│   │   └── MainLayout.tsx
│
├── services/                    # 🌐 API HANDLING
│   ├── apiClient.ts             # axios setup
│   ├── endpoints.ts
│   └── interceptors.ts
│
├── store/                       # 🧠 GLOBAL STATE (Zustand/Redux)
│   ├── authStore.ts
│   ├── userStore.ts
│   ├── permissionStore.ts
│   ├── moduleStore.ts
│   └── uiStore.ts
│
├── hooks/                       # 🪝 CUSTOM HOOKS
│   ├── useAuth.ts
│   ├── usePermissions.ts
│   ├── useModules.ts
│   ├── useDebounce.ts
│   └── useSocket.ts
│
├── config/
│   ├── routes.ts
│   └── env.ts
│
├── utils/
│   ├── helpers.ts
│   └── constants.ts
│
│
├── types/
│   └── global.ts
│
└── assets/
    ├── images/
    └── icons/



backend/
  ├── accounts/
  ├── company/
  ├── employees/
  ├── attendance/
  ├── leave/
  ├── projects/
  ├── notifications/
  ├── messaging/
  ├── ai/





[ React Frontend ]
        │
        ▼
[ API Gateway / Nginx ]
        │
 ┌───────────────┬───────────────┬───────────────┐
 ▼               ▼               ▼
[ Django API ] [ AI Service ] [ Realtime Service ]
      │              │               │
      ▼              ▼               ▼
[ PostgreSQL ]  [ Vector DB ]   [ Redis / WS ]
      │
      ▼
[ Object Storage (S3/MinIO) ]




backend/
├── core/                        # 🔥 Django core config
│   ├── settings/
│   │     ├── base.py
│   │     ├── dev.py
│   │     ├── prod.py
│   ├── urls.py
│   ├── asgi.py
│   ├── wsgi.py
│
├── apps/                        # 🔥 All business modules
│
│   ├── accounts/                # Auth + Users
│   │     ├── models.py
│   │     ├── services.py
│   │     ├── api.py
│   │     ├── permissions.py
│
│   ├── companies/               # Multi-tenant system
│   │     ├── models.py
│   │     ├── services.py
│   │     ├── api.py
│
│   ├── roles/                   # RBAC (VERY IMPORTANT)
│   │     ├── models.py
│   │     ├── permissions.py
│   │     ├── services.py
│
│   ├── employees/               # Employee data
│   │     ├── models.py
│   │     ├── api.py
│
│   ├── hr/                      # HR policies & workflows
│   │     ├── models.py
│   │     ├── services.py
│
│   ├── attendance/
│   │     ├── models.py
│   │     ├── api.py
│
│   ├── leave/
│   │     ├── models.py
│   │     ├── api.py
│
│   ├── projects/
│   │     ├── models.py
│   │     ├── api.py
│
│   ├── tasks/                   # Kanban system
│   │     ├── models.py
│   │     ├── api.py
│
│   ├── notifications/
│   │     ├── models.py
│   │     ├── services.py
│
│   ├── messaging/               # Internal chat
│   │     ├── models.py
│   │     ├── consumers.py       # WebSockets
│
│   ├── events/
│   │     ├── models.py
│
│   ├── ai/                      # 🔥 AI MODULE (your USP)
│   │     ├── llm/
│   │     │     ├── agent.py
│   │     │     ├── prompts.py
│   │     │
│   │     ├── ml/
│   │     │     ├── prediction.py
│   │     │
│   │     ├── services.py
│
│
├── shared/                      # 🔥 Reusable utilities
│   ├── models.py                # BaseModel (timestamps, etc.)
│   ├── permissions.py
│   ├── constants.py
│   ├── utils.py
│
├── infra/                       # 🔥 External integrations
│   ├── redis/
│   ├── celery/
│   ├── email/
│   ├── storage/
│
├── tests/
│
├── manage.py


import { Outlet } from "@tanstack/react-router";
import { AppSidebar } from "@/modules/company/components/AppSidebar";
import { AiPanel } from "@/modules/company/components/AiPanel";

export default function AppLayout() {
  return (
    <div className="flex min-h-screen w-full bg-background text-foreground">
      <AppSidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <Outlet />
      </div>

      <AiPanel />
    </div>
  );
}
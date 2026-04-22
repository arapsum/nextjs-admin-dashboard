import type { ReactNode } from "react";
import { AppSidebar } from "@/components/layout/app-sidebar";
import Header from "@/components/layout/header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <SidebarProvider>
      <AppSidebar />

      <SidebarInset className="flex flex-col flex-1">
        <Header />
        <main className="mx-auto w-full h-full grow max-w-360">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}

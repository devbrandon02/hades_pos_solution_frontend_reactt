import { UIProvider, useUI } from "@/context/ui-context";
import { AppSidebar } from "@/components/app-sidebar";
import { SiteHeader } from "@/components/site-header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { Outlet } from "@tanstack/react-router";
import Loader from "@/components/loader";
import { useEffect } from "react";
import axiosClient from "@/api/axios/axios-client";
import { useUser } from "@/context/user-context";

export function DashboardLayout() {
  return (
    <UIProvider>
      <SidebarProvider
        style={
          {
            "--sidebar-width": "calc(var(--spacing) * 72)",
            "--header-height": "calc(var(--spacing) * 12)",
          } as React.CSSProperties
        }
      >
        <AppSidebar variant="inset" />
        <SidebarInset>
          <SiteHeader />
          <ContentWithLoader />
        </SidebarInset>
      </SidebarProvider>
    </UIProvider>
  );
}

function ContentWithLoader() {
  const { loading, isOnline } = useUI();
  const { setUser, user } = useUser();

  useEffect(() => {
    if (isOnline) {
      axiosClient
        .get("/user/me")
        .then((data: any) => setUser(data.data.user))
        .catch((err) => console.error("Error fetching user data:", err));
    }
  }, [isOnline]);

  if (!user && isOnline) return <Loader />;
  if (!isOnline && !user) {
    return <div className="p-10 text-center text-red-500">⚠️ Sin conexión</div>;
  }

  return (
    <>
      {loading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30">
          <div className="loader">
            <Loader />
          </div>
        </div>
      )}
      <div className="p-10">
        <Outlet />
      </div>
    </>
  );
}

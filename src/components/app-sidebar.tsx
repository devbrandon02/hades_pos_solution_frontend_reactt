import * as React from "react";
import {
  IconDashboard,
  IconInnerShadowTop,
  IconSettings,
  IconUsers,
} from "@tabler/icons-react";

import { NavMain } from "@/components/nav-main";
import { NavSecondary } from "@/components/nav-secondary";
import { NavUser } from "@/components/nav-user";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { RoutesPath } from "@/routes/routes";
import { useUser } from "@/context/user-context";

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { user } = useUser();  

  const data = {
    navMain: [
      {
        title: "Inicio",
        url: RoutesPath.DASHBOARD,
        icon: IconDashboard,
      },
      // {
      //   title: "Ventas",
      //   url: "sales",
      //   icon: IconListDetails,
      // },
      // {
      //   title: "Inventario",
      //   url: "inventory",
      //   icon: IconChartBar,
      // },
      // {
      //   title: "Reportes",
      //   url: "reports",
      //   icon: IconFolder,
      // },
      {
        title: "clientes",
        url: "/customers",
        icon: IconUsers,
      },
      {
        title: "Usuarios",
        url: RoutesPath.USERS,
        icon: IconUsers,
      },
    ],
    // navClouds: [
    //   {
    //     title: "Capture",
    //     icon: IconCamera,
    //     isActive: true,
    //     url: "#",
    //     items: [
    //       {
    //         title: "Active Proposals",
    //         url: "#",
    //       },
    //       {
    //         title: "Archived",
    //         url: "#",
    //       },
    //     ],
    //   },
    //   {
    //     title: "Proposal",
    //     icon: IconFileDescription,
    //     url: "#",
    //     items: [
    //       {
    //         title: "Active Proposals",
    //         url: "#",
    //       },
    //       {
    //         title: "Archived",
    //         url: "#",
    //       },
    //     ],
    //   },
    //   {
    //     title: "Prompts",
    //     icon: IconFileAi,
    //     url: "#",
    //     items: [
    //       {
    //         title: "Active Proposals",
    //         url: "#",
    //       },
    //       {
    //         title: "Archived",
    //         url: "#",
    //       },
    //     ],
    //   },
    // ],
    navSecondary: [
      {
        title: "Configuracion",
        url: "settings",
        icon: IconSettings,
      },
      // {
      //   title: "Get Help",
      //   url: "#",
      //   icon: IconHelp,
      // },
      // {
      //   title: "Search",
      //   url: "#",
      //   icon: IconSearch,
      // },
    ],
    // documents: [
    //   {
    //     name: "Data Library",
    //     url: "#",
    //     icon: IconDatabase,
    //   },
    //   {
    //     name: "Reports",
    //     url: "#",
    //     icon: IconReport,
    //   },
    //   {
    //     name: "Word Assistant",
    //     url: "#",
    //     icon: IconFileWord,
    //   },
    // ],
  };
  
  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="data-[slot=sidebar-menu-button]:!p-1.5"
            >
              <a href="#">
                <IconInnerShadowTop className="!size-5" />
                <span className="text-base font-semibold">HadesPOS</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        {/* <NavDocuments items={data.documents} /> */}
        <NavSecondary items={data.navSecondary} className="mt-auto" />
      </SidebarContent>
      <SidebarFooter>
        {user && user.ID !== undefined && user.Name !== undefined && user.Email !== undefined ? (
          <NavUser
            ID={user.ID}
            Name={user.Name}
            Email={user.Email}
            Phone={user.Phone ?? ""}
            IdentificationCard={user.IdentificationCard ?? ""}
            IsVerified={user.IsVerified ?? false}
            ProfilePicture={user.ProfilePicture ?? ""}
            TenantID={user.TenantID ?? 0}
            Tenant={user.Tenant}
            Roles={user.Roles ?? []}
          />
        ) : null}
      </SidebarFooter>
    </Sidebar>
  );
}

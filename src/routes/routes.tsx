// routes.tsx
import { AuthScreen } from "@/app/auth/auth-screen";
import { DashboardScreen } from "@/app/dashboard/screen/dashboard-screen";
import { DashboardUserScreen } from "@/app/dashboard/screen/user/dashboard-user-screen";
import { DashboardLayout } from "@/layout/dashboard.layout";
import { PublicLayout } from "@/layout/public.layout";
import {
  RootRoute,
  Route,
  Router,
  Outlet,
  redirect,
} from "@tanstack/react-router";

export const RoutesPath = {
  LOGIN: "/",
  DASHBOARD: "/dashboard",
  USERS: "/dashboard/users",
  SALES: "/dashboard/sales",
};

// --- Rutas raíz --- //
const rootRoute = new RootRoute({
  component: () => <Outlet />, // base
});

// Sub-root para login
const publicRoute = new Route({
  getParentRoute: () => rootRoute,
  id: "public",
  component: PublicLayout,
});

// Sub-root para app
const appRoute = new Route({
  getParentRoute: () => rootRoute,
  id: "dashb",
  component: DashboardLayout,
  beforeLoad: async ({
    context,
  }: {
    context: { auth: { accessToken?: string } };
  }) => {
    console.log("Auth context in beforeLoad:", context);

    if (!context.auth.accessToken) {
      throw redirect({ to: "/" });
    }
  },
});

// --- Hijos del login --- //
const loginRoute = new Route({
  getParentRoute: () => publicRoute,
  path: RoutesPath.LOGIN,
  component: AuthScreen,
  beforeLoad: async ({
    context,
    location,
  }: {
    context: any,
    location: { pathname: string };
  }) => {
    console.log("Auth context in login beforeLoad:", context);
    
    if (context.auth.accessToken && location.pathname !== RoutesPath.DASHBOARD) {
      throw redirect({ to: RoutesPath.DASHBOARD });
    }
  },
});

// --- Dashboard + subrutas --- //
const dashboardRoute = new Route({
  getParentRoute: () => appRoute,
  path: RoutesPath.DASHBOARD,
  component: DashboardScreen,
});

const usersRoute = new Route({
  getParentRoute: () => appRoute,
  path: RoutesPath.USERS, // => /dashboard/users
  component: () => <DashboardUserScreen />,
});

// const salesRoute = new Route({
//   getParentRoute: () => dashboardRoute,
//   path: RoutesPath.SALES,
//   component: Sales,
// });

const routeTree = rootRoute.addChildren([
  publicRoute.addChildren([loginRoute]),
  appRoute.addChildren([
    dashboardRoute.addChildren([
      usersRoute /* , salesRoute*/
    ]),
  ]),
]);

export function goTo(path: string) {
  router.navigate({ to: path });
}

export const router = new Router({ routeTree });

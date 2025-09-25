import { RouterProvider } from "@tanstack/react-router";
import { router } from "./routes/routes";
import { useAuth } from "./context/auth-context";
import { UserProvider } from "./context/user-context";

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

function App() {
  const { accessToken } = useAuth();
  const initialAuth = { accessToken: accessToken || localStorage.getItem("accessToken") || null };

  return (
      <UserProvider>
        <RouterProvider router={router} context={{ auth: initialAuth }} />
      </UserProvider>
    
  );
}


export default App;

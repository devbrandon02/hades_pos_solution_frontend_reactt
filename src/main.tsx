import React from "react";
import ReactDOM from "react-dom/client";
import { AuthProvider, useAuth } from "./context/auth-context";
import App from "./App";
import "./App.css"; 

function AppWithAuth() {
  const auth = useAuth();
  console.log("Auth state:", auth);
  
  return <App />;
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <AuthProvider>
      <AppWithAuth />
    </AuthProvider>
  </React.StrictMode>
);

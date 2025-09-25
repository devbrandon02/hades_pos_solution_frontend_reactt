import { createContext, useContext, useState, ReactNode, useEffect } from "react";

interface UIContextType {
  loading: boolean;
  setLoading: (value: boolean) => void;
  isOnline: boolean;
}

const UIContext = createContext<UIContextType | undefined>(undefined);

let setLoadingGlobal: ((value: boolean) => void) | null = null;
export const setUIContext = (fn: (value: boolean) => void) => {
  setLoadingGlobal = fn;
};
export const triggerLoader = (value: boolean) => {
  setLoadingGlobal?.(value);
};

export const UIProvider = ({ children }: { children: ReactNode }) => {
  const [loading, setLoading] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    setUIContext(setLoading);

    const updateOnline = () => setIsOnline(navigator.onLine);
    window.addEventListener("online", updateOnline);
    window.addEventListener("offline", updateOnline);

    return () => {
      window.removeEventListener("online", updateOnline);
      window.removeEventListener("offline", updateOnline);
    };
  }, []);

  return (
    <UIContext.Provider value={{ loading, setLoading, isOnline }}>
      {children}
    </UIContext.Provider>
  );
};

export const useUI = () => {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error("useUI must be inside UIProvider");
  return ctx;
};

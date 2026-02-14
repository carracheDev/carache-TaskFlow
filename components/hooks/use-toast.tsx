"use client";

import { createContext, useContext, useState, ReactNode } from "react";

type ToastType = {
  id?: number;
  title: string;
  description?: string;
  duration?: number;
};

type ToastContextType = {
  toasts: ToastType[];
  toast: (t: ToastType) => void;
};

const ToastContext = createContext<ToastContextType>({
  toasts: [],
  toast: () => {},
});

let toastId = 0;

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastType[]>([]);

  const toast = (t: ToastType) => {
    const id = ++toastId;
    setToasts((prev) => [...prev, { ...t, id }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((to) => to.id !== id));
    }, t.duration || 4000);
  };

  return (
    <ToastContext.Provider value={{ toast, toasts }}>
      {children}
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);

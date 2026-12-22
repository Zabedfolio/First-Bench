'use client';

import { ToastStack, type ToastItem, type ToastStackHandle } from 'motion-brew/toast-stack';
import { createContext, useCallback, useContext, useRef, type ReactNode } from 'react';

interface ToastContextValue {
  pushToast: (toast: ToastItem) => void;
}

const ToastContext = createContext<ToastContextValue>({
  pushToast: () => {},
});

export function useToast() {
  return useContext(ToastContext);
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const stackRef = useRef<ToastStackHandle>(null);

  const pushToast = useCallback((toast: ToastItem) => {
    stackRef.current?.push(toast);
  }, []);

  return (
    <ToastContext.Provider value={{ pushToast }}>
      {children}
      <div className="pointer-events-none fixed inset-x-0 bottom-20 z-50 flex justify-center px-4 md:bottom-6">
        <div className="pointer-events-auto">
          <ToastStack ref={stackRef} triggers={false} duration={5000} />
        </div>
      </div>
    </ToastContext.Provider>
  );
}

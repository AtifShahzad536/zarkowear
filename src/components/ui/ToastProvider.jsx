import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const ToastContext = createContext(null);

const palette = {
  info: { bg: 'bg-black', border: 'border-black', text: 'text-white' },
  success: { bg: 'bg-black', border: 'border-black', text: 'text-white' },
  error: { bg: 'bg-white', border: 'border-black', text: 'text-black' },
  warning: { bg: 'bg-[#F5F5F5]', border: 'border-black', text: 'text-black' },
};

let counter = 0;

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const remove = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(({ message, tone = 'info', dismissAfter = 3600 }) => {
    if (!message) return () => {};
    const id = ++counter;
    const toast = { id, message, tone: palette[tone] ? tone : 'info', createdAt: Date.now() };
    setToasts((prev) => [...prev, toast]);
    if (dismissAfter > 0) setTimeout(() => remove(id), dismissAfter);
    return () => remove(id);
  }, [remove]);

  const value = useMemo(() => ({ showToast, remove }), [showToast, remove]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="pointer-events-none fixed inset-x-0 top-5 z-[120] flex flex-col items-center gap-3 px-4">
        <AnimatePresence>
          {toasts.map((toast) => {
            const theme = palette[toast.tone];
            return (
              <motion.div
                key={toast.id}
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.2 }}
                className={`pointer-events-auto w-full max-w-md rounded-[6px] border ${theme.border} ${theme.bg} ${theme.text}`}
              >
                <div className="flex items-start gap-4 px-5 py-4">
                  <div className="flex-1 text-sm font-sans leading-relaxed">{toast.message}</div>
                  <button
                    type="button"
                    onClick={() => remove(toast.id)}
                    className="mt-0.5 text-xs font-sans uppercase tracking-widest underline cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
};

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx.showToast;
}

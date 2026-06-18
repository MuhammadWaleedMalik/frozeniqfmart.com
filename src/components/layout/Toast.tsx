"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { FiCheckCircle, FiXCircle, FiInfo, FiAlertTriangle, FiX } from 'react-icons/fi';

export type ToastType = 'success' | 'error' | 'info' | 'warning';

interface Toast {
  id: string;
  message: string;
  type: ToastType;
}

interface ToastContextType {
  showToast: (message: string, type?: ToastType) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = (message: string, type: ToastType = 'info') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <ToastContainer toasts={toasts} onClear={removeToast} />
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}

function ToastContainer({ toasts, onClear }: { toasts: Toast[]; onClear: (id: string) => void }) {
  return (
    <div className="fixed bottom-5 right-5 z-55 flex flex-col gap-3 max-w-md w-full pointer-events-none">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onClear={onClear} />
      ))}
    </div>
  );
}

function ToastItem({ toast, onClear }: { toast: Toast; onClear: (id: string) => void }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClear(toast.id);
    }, 4000); // Auto remove after 4 seconds
    return () => clearTimeout(timer);
  }, [toast.id, onClear]);

  const typeStyles = {
    success: {
      bg: 'bg-emerald-950/90 border-emerald-500/30 text-emerald-200',
      icon: <FiCheckCircle className="text-emerald-400 w-5 h-5 flex-shrink-0" />,
    },
    error: {
      bg: 'bg-rose-950/90 border-rose-500/30 text-rose-200',
      icon: <FiXCircle className="text-rose-400 w-5 h-5 flex-shrink-0" />,
    },
    info: {
      bg: 'bg-slate-900/90 border-slate-700/50 text-slate-200',
      icon: <FiInfo className="text-sky-400 w-5 h-5 flex-shrink-0" />,
    },
    warning: {
      bg: 'bg-amber-950/90 border-amber-500/30 text-amber-200',
      icon: <FiAlertTriangle className="text-amber-400 w-5 h-5 flex-shrink-0" />,
    },
  };

  const style = typeStyles[toast.type] || typeStyles.info;

  return (
    <div
      className={`pointer-events-auto flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl border backdrop-blur-md shadow-2xl animate-slide-in ${style.bg}`}
      style={{
        animation: 'slideIn 0.25s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      }}
    >
      <div className="flex items-center gap-3">
        {style.icon}
        <span className="text-sm font-medium tracking-wide">{toast.message}</span>
      </div>
      <button
        onClick={() => onClear(toast.id)}
        className="text-slate-400 hover:text-white transition-colors flex-shrink-0"
      >
        <FiX className="w-4 h-4" />
      </button>
    </div>
  );
}

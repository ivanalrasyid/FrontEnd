import { create } from 'zustand';
import type { Toast, ToastType } from '../types';

const DEFAULT_DURATION_MS = 3000;
const toastTimers = new Map<string, number>();

interface ToastState {
  toasts: Toast[];
  addToast: (message: string, type?: ToastType, duration?: number) => void;
  removeToast: (id: string) => void;
  clearToasts: () => void;
}

function clearTimer(id: string): void {
  const timerId = toastTimers.get(id);
  if (timerId !== undefined) {
    window.clearTimeout(timerId);
    toastTimers.delete(id);
  }
}

export const useToastStore = create<ToastState>()((set, get) => ({
  toasts: [],

  addToast: (message, type = 'success', duration = DEFAULT_DURATION_MS) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const toast: Toast = { id, message, type, duration };

    set((state) => ({
      toasts: [...state.toasts.slice(-4), toast],
    }));

    if (duration > 0) {
      const timerId = window.setTimeout(() => {
        toastTimers.delete(id);
        get().removeToast(id);
      }, duration);
      toastTimers.set(id, timerId);
    }
  },

  removeToast: (id) => {
    clearTimer(id);
    set((state) => ({
      toasts: state.toasts.filter((toast) => toast.id !== id),
    }));
  },

  clearToasts: () => {
    toastTimers.forEach((timerId) => window.clearTimeout(timerId));
    toastTimers.clear();
    set({ toasts: [] });
  },
}));

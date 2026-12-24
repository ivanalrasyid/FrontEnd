import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Info,
  X,
} from 'lucide-react';
import { useTranslation } from '../../hooks/useTranslation';
import { useToastStore } from '../../store/useToastStore';
import type { ToastType } from '../../types';

const TOAST_STYLES: Record<
  ToastType,
  { container: string; icon: typeof CheckCircle2; iconClass: string }
> = {
  success: {
    container: 'border-emerald-200 bg-white text-slate-900',
    icon: CheckCircle2,
    iconClass: 'text-emerald-500',
  },
  error: {
    container: 'border-red-200 bg-white text-slate-900',
    icon: AlertCircle,
    iconClass: 'text-red-500',
  },
  warning: {
    container: 'border-amber-200 bg-white text-slate-900',
    icon: AlertTriangle,
    iconClass: 'text-amber-500',
  },
  info: {
    container: 'border-sky-200 bg-white text-slate-900',
    icon: Info,
    iconClass: 'text-sky-500',
  },
};

export function ToastContainer() {
  const { t } = useTranslation();
  const toasts = useToastStore((state) => state.toasts);
  const removeToast = useToastStore((state) => state.removeToast);

  if (toasts.length === 0) return null;

  return (
    <div
      className="pointer-events-none fixed bottom-4 right-4 z-[60] flex w-[calc(100vw-2rem)] max-w-sm flex-col gap-2.5 sm:bottom-6 sm:right-6"
      aria-live="polite"
      aria-atomic="false"
    >
      {toasts.map((toast) => {
        const style = TOAST_STYLES[toast.type];
        const Icon = style.icon;

        return (
          <div
            key={toast.id}
            role="status"
            className={`pointer-events-auto flex animate-toast-in items-start gap-3 rounded-xl border p-3.5 shadow-lg shadow-slate-900/10 ${style.container}`}
          >
            <Icon
              className={`mt-0.5 h-5 w-5 shrink-0 ${style.iconClass}`}
              aria-hidden="true"
            />
            <p className="flex-1 text-sm font-medium leading-snug text-slate-800">
              {toast.message}
            </p>
            <button
              type="button"
              onClick={() => removeToast(toast.id)}
              aria-label={t.toast.closeAria}
              className="shrink-0 rounded-md p-0.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 focus:outline-none focus:ring-2 focus:ring-slate-400"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}

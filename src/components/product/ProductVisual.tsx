import {
  BatteryCharging,
  Headphones,
  Keyboard,
  Mouse,
  Speaker,
  Usb,
  Watch,
  Webcam,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { ProductCategory, ProductIconKey } from '../../types';

const ICON_MAP: Record<ProductIconKey, LucideIcon> = {
  headphones: Headphones,
  watch: Watch,
  'battery-charging': BatteryCharging,
  mouse: Mouse,
  keyboard: Keyboard,
  webcam: Webcam,
  usb: Usb,
  speaker: Speaker,
};

const CATEGORY_STYLES: Record<
  ProductCategory,
  { bg: string; iconColor: string; badge: string }
> = {
  Audio: {
    bg: 'from-violet-50 to-indigo-100/80',
    iconColor: 'text-indigo-600',
    badge: 'bg-indigo-50 text-indigo-700 ring-indigo-200/70',
  },
  Wearable: {
    bg: 'from-rose-50 to-orange-100/80',
    iconColor: 'text-rose-600',
    badge: 'bg-rose-50 text-rose-700 ring-rose-200/70',
  },
  Accessories: {
    bg: 'from-emerald-50 to-teal-100/80',
    iconColor: 'text-emerald-600',
    badge: 'bg-emerald-50 text-emerald-700 ring-emerald-200/70',
  },
  Peripherals: {
    bg: 'from-sky-50 to-cyan-100/80',
    iconColor: 'text-sky-600',
    badge: 'bg-sky-50 text-sky-700 ring-sky-200/70',
  },
  Storage: {
    bg: 'from-amber-50 to-yellow-100/80',
    iconColor: 'text-amber-600',
    badge: 'bg-amber-50 text-amber-700 ring-amber-200/70',
  },
};

export function getCategoryBadgeClass(category: ProductCategory): string {
  return CATEGORY_STYLES[category].badge;
}

interface ProductVisualProps {
  iconKey: ProductIconKey;
  category: ProductCategory;
  size?: 'sm' | 'lg';
}

export function ProductVisual({
  iconKey,
  category,
  size = 'lg',
}: ProductVisualProps) {
  const Icon = ICON_MAP[iconKey];
  const style = CATEGORY_STYLES[category];

  if (size === 'sm') {
    return (
      <div
        className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${style.bg}`}
        aria-hidden="true"
      >
        <Icon className={`h-7 w-7 ${style.iconColor}`} strokeWidth={1.75} />
      </div>
    );
  }

  return (
    <div
      className={`flex h-44 w-full items-center justify-center rounded-xl bg-gradient-to-br transition-transform duration-300 group-hover:scale-[1.02] ${style.bg}`}
      aria-hidden="true"
    >
      <Icon className={`h-16 w-16 ${style.iconColor}`} strokeWidth={1.5} />
    </div>
  );
}

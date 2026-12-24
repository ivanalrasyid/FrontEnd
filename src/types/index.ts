export type ProductCategory =
  | 'Audio'
  | 'Wearable'
  | 'Accessories'
  | 'Peripherals'
  | 'Storage';

export type ProductIconKey =
  | 'headphones'
  | 'watch'
  | 'battery-charging'
  | 'mouse'
  | 'keyboard'
  | 'webcam'
  | 'usb'
  | 'speaker';

export interface Product {
  id: number;
  name: string;
  price: number;
  category: ProductCategory;
  image: ProductIconKey;
  step: number;
  minQty: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type ToastType = 'success' | 'error' | 'info' | 'warning';

export interface Toast {
  id: string;
  message: string;
  type: ToastType;
  duration: number;
}

export type ConfirmDialogState =
  | { mode: 'remove'; targetProduct: Product }
  | { mode: 'checkout' }
  | null;

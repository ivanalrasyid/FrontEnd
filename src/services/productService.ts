import { INITIAL_PRODUCTS } from '../data/products';
import type { CartItem, Product } from '../types';

export type ServiceErrorCode = 'FETCH_PRODUCTS_ERROR' | 'EMPTY_CART_ERROR';

export class ServiceError extends Error {
  readonly code: ServiceErrorCode;

  constructor(code: ServiceErrorCode, message: string) {
    super(message);
    this.name = 'ServiceError';
    this.code = code;
  }
}

export interface CheckoutReceipt {
  orderId: string;
  totalQuantity: number;
  totalPrice: number;
  completedAt: string;
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

export async function fetchProducts(): Promise<Product[]> {
  await delay(800);

  if (!Array.isArray(INITIAL_PRODUCTS)) {
    throw new ServiceError('FETCH_PRODUCTS_ERROR', 'Failed to load products');
  }

  return INITIAL_PRODUCTS.map((product) => ({ ...product }));
}

export async function submitCheckout(items: CartItem[]): Promise<CheckoutReceipt> {
  if (items.length === 0) {
    throw new ServiceError('EMPTY_CART_ERROR', 'Cart is empty');
  }

  await delay(1600);

  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return {
    orderId: `ORD-${Date.now().toString(36).toUpperCase()}`,
    totalQuantity,
    totalPrice,
    completedAt: new Date().toISOString(),
  };
}

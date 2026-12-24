import { useCallback, useEffect, useState } from 'react';
import { ServiceError, fetchProducts } from '../services/productService';
import type { ServiceErrorCode } from '../services/productService';
import type { Product } from '../types';

interface UseProductsResult {
  products: Product[];
  isLoading: boolean;
  errorCode: ServiceErrorCode | 'UNKNOWN' | null;
  refetch: () => void;
}

export function useProducts(): UseProductsResult {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorCode, setErrorCode] = useState<ServiceErrorCode | 'UNKNOWN' | null>(
    null
  );
  const [reloadToken, setReloadToken] = useState<number>(0);

  useEffect(() => {
    let isCancelled = false;

    const load = async (): Promise<void> => {
      setIsLoading(true);
      setErrorCode(null);

      try {
        const data = await fetchProducts();
        if (!isCancelled) {
          setProducts(data);
        }
      } catch (err) {
        if (!isCancelled) {
          if (err instanceof ServiceError) {
            setErrorCode(err.code);
          } else {
            setErrorCode('UNKNOWN');
          }
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    };

    void load();

    return () => {
      isCancelled = true;
    };
  }, [reloadToken]);

  const refetch = useCallback(() => {
    setReloadToken((prev) => prev + 1);
  }, []);

  return { products, isLoading, errorCode, refetch };
}

import { useQuery } from '@tanstack/react-query';
import { api } from '../services/api';

export interface Product {
  id: string;
  sku: string;
  title_kr: string;
  category_kr?: string;
  price_msrp?: number;
  price_promo?: number;
  stock?: number;
  stock_status?: string;
  image_url?: string;
  tags?: string;
  reorder_point?: number;
}

// 상품 목록 조회 (Airtable 직접)
export function useProducts(params?: { category?: string; search?: string }) {
  return useQuery({
    queryKey: ['products', params],
    queryFn: async () => {
      const response = await api.product.getProducts(params);
      return response.data;
    },
    staleTime: 1000 * 60 * 5, // 5분
  });
}

// 상품 검색
export function useProductSearch(query: string) {
  return useQuery({
    queryKey: ['products', 'search', query],
    queryFn: async () => {
      const response = await api.product.searchProducts(query);
      return response.data;
    },
    enabled: query.length > 1,
  });
}

// 재고 현황 조회
export function useInventory(params?: { category?: string; lowStock?: boolean }) {
  return useQuery({
    queryKey: ['inventory', params],
    queryFn: async () => {
      const response = await api.inventory.getStock(params);
      return response.data;
    },
    staleTime: 1000 * 60 * 2, // 2분
  });
}

// 재고 부족 상품 조회
export function useLowStock() {
  return useQuery({
    queryKey: ['inventory', 'low-stock'],
    queryFn: async () => {
      const response = await api.inventory.getLowStock();
      return response.data;
    },
    staleTime: 1000 * 60 * 2, // 2분
  });
}

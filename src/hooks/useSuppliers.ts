import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../services/api';

export interface Supplier {
  id: string;
  name: string;
  contact?: string;
  email?: string;
  phone?: string;
  address?: string;
  notes?: string;
  status: 'active' | 'inactive';
  default_channel: 'email' | 'kakao' | 'ecount' | 'website' | 'manual';
  kakao_id?: string;
  ecount_code?: string;
  website_url?: string;
  email_subject_format?: string;
  order_form_template?: string;
  last_modified?: string;
}

// 발주처 목록 조회
export function useSuppliers(params?: { status?: string; channel?: string; search?: string }) {
  return useQuery({
    queryKey: ['suppliers', params],
    queryFn: async () => {
      const response = await api.order.getSuppliers();
      return response.data;
    },
    staleTime: 1000 * 60 * 5, // 5분
  });
}

// 발주처 상세 조회
export function useSupplier(supplierId: string) {
  return useQuery({
    queryKey: ['supplier', supplierId],
    queryFn: async () => {
      const response = await api.order.getSupplier(supplierId);
      return response.data;
    },
    enabled: !!supplierId,
  });
}

// 발주처 생성
export function useCreateSupplier() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: Partial<Supplier>) => {
      const response = await api.order.createSupplier(data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['suppliers'] });
    },
  });
}

// 발주처 수정
export function useUpdateSupplier() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<Supplier> }) => {
      const response = await api.order.updateSupplier(id, data);
      return response.data;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['suppliers'] });
      queryClient.invalidateQueries({ queryKey: ['supplier', variables.id] });
    },
  });
}

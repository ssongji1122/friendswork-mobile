import axios, { AxiosInstance, AxiosError } from 'axios';
import { ApiResponse } from '../types';

// API 기본 설정
const API_BASE_URL = __DEV__
  ? 'http://localhost:8000/api/v1'
  : 'https://thegoodfriends.onrender.com/api/v1';

class ApiService {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // 요청 인터셉터
    this.client.interceptors.request.use(
      (config) => {
        // TODO: 인증 토큰 추가 (추후 구현)
        // const token = await getToken();
        // if (token) config.headers.Authorization = `Bearer ${token}`;
        return config;
      },
      (error) => Promise.reject(error)
    );

    // 응답 인터셉터
    this.client.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        console.error('API Error:', error.response?.data || error.message);
        return Promise.reject(error);
      }
    );
  }

  // 발주 API
  order = {
    // 발주처 목록 조회
    getSuppliers: () =>
      this.client.get<ApiResponse<any[]>>('/friendswork/suppliers'),

    // 발주처 상세 조회
    getSupplier: (id: string) =>
      this.client.get<ApiResponse<any>>(`/friendswork/suppliers/${id}`),

    // 발주처 등록
    createSupplier: (data: any) =>
      this.client.post<ApiResponse<any>>('/friendswork/suppliers', data),

    // 발주처 수정
    updateSupplier: (id: string, data: any) =>
      this.client.put<ApiResponse<any>>(`/friendswork/suppliers/${id}`, data),

    // 발주서 양식 분석 (AI)
    analyzeOrderForm: (formData: FormData) =>
      this.client.post<ApiResponse<any>>('/friendswork/order-forms/analyze', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      }),

    // 발주 목록 조회
    getOrders: (params?: { status?: string; supplierId?: string }) =>
      this.client.get<ApiResponse<any[]>>('/friendswork/orders', { params }),

    // 발주 생성
    createOrder: (data: any) =>
      this.client.post<ApiResponse<any>>('/friendswork/orders', data),

    // 발주 전송 (이메일/카톡/이카운트)
    sendOrder: (orderId: string, channel: string) =>
      this.client.post<ApiResponse<any>>(`/friendswork/orders/${orderId}/send`, { channel }),
  };

  // 입고 API
  inbound = {
    // 입고 목록 조회
    getInbounds: (params?: { status?: string }) =>
      this.client.get<ApiResponse<any[]>>('/friendswork/inbounds', { params }),

    // 이미지로 입고 처리 (AI 분석)
    processImages: (formData: FormData) =>
      this.client.post<ApiResponse<any>>('/friendswork/inbounds/process-images', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      }),

    // 바코드/QR로 입고 처리
    processScan: (data: { type: 'barcode' | 'qr'; value: string }) =>
      this.client.post<ApiResponse<any>>('/friendswork/inbounds/process-scan', data),

    // 입고 확정
    confirmInbound: (inboundId: string, items: any[]) =>
      this.client.post<ApiResponse<any>>(`/friendswork/inbounds/${inboundId}/confirm`, { items }),

    // 발주 기반 입고
    createFromOrder: (orderId: string) =>
      this.client.post<ApiResponse<any>>(`/friendswork/inbounds/from-order/${orderId}`),
  };

  // 재고 API
  inventory = {
    // 재고 현황 조회
    getStock: (params?: { category?: string; lowStock?: boolean }) =>
      this.client.get<ApiResponse<any[]>>('/friendswork/inventory', { params }),

    // 재고 부족 상품 조회
    getLowStock: () =>
      this.client.get<ApiResponse<any[]>>('/friendswork/inventory/low-stock'),

    // 재고 수동 조정
    adjustStock: (sku: string, data: { quantity: number; reason: string }) =>
      this.client.post<ApiResponse<any>>(`/friendswork/inventory/${sku}/adjust`, data),
  };

  // 상품 API (기존 DGF API 활용)
  product = {
    // 상품 목록 조회
    getProducts: (params?: { category?: string; search?: string }) =>
      this.client.get<ApiResponse<any[]>>('/airtable/products', { params }),

    // 상품 검색
    searchProducts: (query: string) =>
      this.client.get<ApiResponse<any[]>>('/airtable/products/search', { params: { q: query } }),

    // Google Sheets 동기화
    syncToSheets: () =>
      this.client.post<ApiResponse<any>>('/sync/google-sheets/push'),
  };
}

export const api = new ApiService();
export default api;

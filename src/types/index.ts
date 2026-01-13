// FriendsWork 타입 정의

// 발주처 (Supplier/Vendor)
export interface Supplier {
  id: string;
  name: string;
  contactPerson?: string;
  email?: string;
  phone?: string;
  kakaoId?: string;
  defaultChannel: OrderChannel;
  orderFormTemplate?: OrderFormTemplate;
  createdAt: string;
  updatedAt: string;
}

// 발주 채널
export type OrderChannel = 'email' | 'kakao' | 'ecount' | 'website' | 'manual';

// 발주서 양식 템플릿
export interface OrderFormTemplate {
  id: string;
  supplierId: string;
  name: string;
  fileUrl?: string;
  fieldMappings: FieldMapping[];
  analyzedAt?: string;
}

// 필드 매핑 (AI 분석 결과)
export interface FieldMapping {
  fieldName: string;
  columnIndex: number;
  dataType: 'sku' | 'productName' | 'quantity' | 'price' | 'total' | 'note' | 'other';
  required: boolean;
}

// 발주 (Purchase Order)
export interface PurchaseOrder {
  id: string;
  orderNumber: string;
  supplierId: string;
  supplier?: Supplier;
  status: OrderStatus;
  channel: OrderChannel;
  items: OrderItem[];
  totalAmount: number;
  note?: string;
  sentAt?: string;
  createdAt: string;
  updatedAt: string;
}

export type OrderStatus = 'draft' | 'pending' | 'sent' | 'confirmed' | 'partial' | 'completed' | 'cancelled';

export interface OrderItem {
  sku: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  receivedQuantity?: number;
}

// 입고 (Inbound)
export interface Inbound {
  id: string;
  purchaseOrderId?: string;
  purchaseOrder?: PurchaseOrder;
  supplierId?: string;
  supplier?: Supplier;
  status: InboundStatus;
  method: InboundMethod;
  items: InboundItem[];
  images: string[];
  note?: string;
  processedAt?: string;
  createdAt: string;
}

export type InboundStatus = 'pending' | 'processing' | 'completed' | 'issue';
export type InboundMethod = 'camera' | 'qr' | 'barcode' | 'manual' | 'order_based';

export interface InboundItem {
  sku: string;
  productName: string;
  expectedQuantity?: number;
  receivedQuantity: number;
  status: 'match' | 'shortage' | 'excess' | 'unknown';
}

// 상품 (Product) - DGF 스키마와 호환
export interface Product {
  sku: string;
  titleKr: string;
  titleEn?: string;
  categoryKr: string;
  priceOriginal: number;
  pricePromo?: number;
  stock: number;
  status: 'available' | 'soldout' | 'pending' | 'discontinued';
  imageUrl?: string;
  description?: string;
}

// 재고 (Inventory)
export interface InventoryItem {
  sku: string;
  product?: Product;
  currentStock: number;
  reorderPoint: number;
  lastUpdated: string;
  pendingInbound?: number;
  pendingOutbound?: number;
}

// API 응답 타입
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// 페이지네이션
export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}

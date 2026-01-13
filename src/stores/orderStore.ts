import { create } from 'zustand';
import { Supplier, PurchaseOrder, OrderItem, OrderChannel, OrderStatus } from '../types';
import api from '../services/api';

interface OrderState {
  // 발주처
  suppliers: Supplier[];
  selectedSupplier: Supplier | null;
  isLoadingSuppliers: boolean;

  // 발주
  orders: PurchaseOrder[];
  currentOrder: PurchaseOrder | null;
  draftItems: OrderItem[];
  selectedChannel: OrderChannel;
  isLoadingOrders: boolean;
  isSendingOrder: boolean;

  // Actions
  fetchSuppliers: () => Promise<void>;
  selectSupplier: (supplier: Supplier | null) => void;
  addSupplier: (supplier: Partial<Supplier>) => Promise<void>;

  fetchOrders: (status?: OrderStatus) => Promise<void>;
  addDraftItem: (item: OrderItem) => void;
  removeDraftItem: (sku: string) => void;
  updateDraftItem: (sku: string, updates: Partial<OrderItem>) => void;
  clearDraftItems: () => void;
  setChannel: (channel: OrderChannel) => void;

  createOrder: () => Promise<string | null>;
  sendOrder: (orderId: string) => Promise<boolean>;
}

export const useOrderStore = create<OrderState>((set, get) => ({
  // 초기 상태
  suppliers: [],
  selectedSupplier: null,
  isLoadingSuppliers: false,

  orders: [],
  currentOrder: null,
  draftItems: [],
  selectedChannel: 'email',
  isLoadingOrders: false,
  isSendingOrder: false,

  // 발주처 Actions
  fetchSuppliers: async () => {
    set({ isLoadingSuppliers: true });
    try {
      const response = await api.order.getSuppliers();
      if (response.data.success && response.data.data) {
        set({ suppliers: response.data.data });
      }
    } catch (error) {
      console.error('Failed to fetch suppliers:', error);
    } finally {
      set({ isLoadingSuppliers: false });
    }
  },

  selectSupplier: (supplier) => {
    set({
      selectedSupplier: supplier,
      selectedChannel: supplier?.defaultChannel || 'email',
    });
  },

  addSupplier: async (supplierData) => {
    try {
      const response = await api.order.createSupplier(supplierData);
      if (response.data.success && response.data.data) {
        set((state) => ({
          suppliers: [...state.suppliers, response.data.data],
        }));
      }
    } catch (error) {
      console.error('Failed to add supplier:', error);
      throw error;
    }
  },

  // 발주 Actions
  fetchOrders: async (status) => {
    set({ isLoadingOrders: true });
    try {
      const response = await api.order.getOrders({ status });
      if (response.data.success && response.data.data) {
        set({ orders: response.data.data });
      }
    } catch (error) {
      console.error('Failed to fetch orders:', error);
    } finally {
      set({ isLoadingOrders: false });
    }
  },

  addDraftItem: (item) => {
    set((state) => {
      const existing = state.draftItems.find((i) => i.sku === item.sku);
      if (existing) {
        return {
          draftItems: state.draftItems.map((i) =>
            i.sku === item.sku
              ? { ...i, quantity: i.quantity + item.quantity }
              : i
          ),
        };
      }
      return { draftItems: [...state.draftItems, item] };
    });
  },

  removeDraftItem: (sku) => {
    set((state) => ({
      draftItems: state.draftItems.filter((i) => i.sku !== sku),
    }));
  },

  updateDraftItem: (sku, updates) => {
    set((state) => ({
      draftItems: state.draftItems.map((i) =>
        i.sku === sku ? { ...i, ...updates } : i
      ),
    }));
  },

  clearDraftItems: () => {
    set({ draftItems: [] });
  },

  setChannel: (channel) => {
    set({ selectedChannel: channel });
  },

  createOrder: async () => {
    const { selectedSupplier, draftItems, selectedChannel } = get();
    if (!selectedSupplier || draftItems.length === 0) return null;

    try {
      const totalAmount = draftItems.reduce((sum, item) => sum + item.totalPrice, 0);
      const response = await api.order.createOrder({
        supplierId: selectedSupplier.id,
        channel: selectedChannel,
        items: draftItems,
        totalAmount,
      });

      if (response.data.success && response.data.data) {
        set((state) => ({
          orders: [response.data.data, ...state.orders],
          currentOrder: response.data.data,
          draftItems: [],
        }));
        return response.data.data.id;
      }
      return null;
    } catch (error) {
      console.error('Failed to create order:', error);
      return null;
    }
  },

  sendOrder: async (orderId) => {
    const { selectedChannel } = get();
    set({ isSendingOrder: true });
    try {
      const response = await api.order.sendOrder(orderId, selectedChannel);
      if (response.data.success) {
        // 발주 상태 업데이트
        set((state) => ({
          orders: state.orders.map((o) =>
            o.id === orderId ? { ...o, status: 'sent' as OrderStatus } : o
          ),
        }));
        return true;
      }
      return false;
    } catch (error) {
      console.error('Failed to send order:', error);
      return false;
    } finally {
      set({ isSendingOrder: false });
    }
  },
}));

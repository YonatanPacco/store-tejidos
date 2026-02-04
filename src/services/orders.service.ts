import { apiClient, ApiResponse } from './api';
import { Order } from '../types';

interface OrdersResponse {
    orders: Order[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        pages: number;
    };
}

interface CreateOrderItem {
    productId: string;
    quantity: number;
}

interface ShippingAddress {
    label?: string;
    addressLine1: string;
    addressLine2?: string;
    city: string;
    state: string;
    postalCode: string;
}

interface CreateOrderData {
    items: CreateOrderItem[];
    shippingAddressId?: string;
    shippingAddress?: ShippingAddress;
    notes?: string;
}

export const ordersService = {
    async create(data: CreateOrderData): Promise<ApiResponse<{ order: Order }>> {
        return apiClient.post<{ order: Order }>('/orders', data);
    },

    async getAll(page = 1, limit = 10): Promise<ApiResponse<OrdersResponse>> {
        return apiClient.get<OrdersResponse>(`/orders?page=${page}&limit=${limit}`);
    },

    async getById(id: string): Promise<ApiResponse<{ order: Order }>> {
        return apiClient.get<{ order: Order }>(`/orders/${id}`);
    },
};

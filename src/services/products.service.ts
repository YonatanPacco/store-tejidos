import { apiClient, ApiResponse } from './api';
import { Product } from '../types';

interface ProductsResponse {
    products: Product[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        pages: number;
    };
}

interface ProductFilters {
    category?: string;
    search?: string;
    sort?: string;
    page?: number;
    limit?: number;
}

export const productsService = {
    async getAll(filters: ProductFilters = {}): Promise<ApiResponse<ProductsResponse>> {
        const params = new URLSearchParams();

        if (filters.category && filters.category !== 'all') {
            params.append('category', filters.category);
        }
        if (filters.search) {
            params.append('search', filters.search);
        }
        if (filters.sort) {
            params.append('sort', filters.sort);
        }
        if (filters.page) {
            params.append('page', filters.page.toString());
        }
        if (filters.limit) {
            params.append('limit', filters.limit.toString());
        }

        const queryString = params.toString();
        const endpoint = `/products${queryString ? `?${queryString}` : ''}`;

        return apiClient.get<ProductsResponse>(endpoint);
    },

    async getById(id: string): Promise<ApiResponse<{ product: Product }>> {
        return apiClient.get<{ product: Product }>(`/products/${id}`);
    },
};

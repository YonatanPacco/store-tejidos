import { apiClient, ApiResponse } from './api';
import { User } from '../types';

interface AuthData {
    user: User;
    token: string;
}

interface LoginCredentials {
    email: string;
    password: string;
}

interface RegisterData {
    email: string;
    password: string;
    fullName: string;
    phone?: string;
}

export const authService = {
    async login(credentials: LoginCredentials): Promise<ApiResponse<AuthData>> {
        const response = await apiClient.post<AuthData>('/auth/login', credentials);
        if (response.status === 'success' && response.data?.token) {
            apiClient.setToken(response.data.token);
        }
        return response;
    },

    async register(data: RegisterData): Promise<ApiResponse<AuthData>> {
        const response = await apiClient.post<AuthData>('/auth/register', data);
        if (response.status === 'success' && response.data?.token) {
            apiClient.setToken(response.data.token);
        }
        return response;
    },

    async getProfile(): Promise<ApiResponse<{ user: User }>> {
        return apiClient.get<{ user: User }>('/auth/me');
    },

    logout() {
        apiClient.setToken(null);
    },
};

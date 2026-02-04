import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { User, LoginCredentials, RegisterData } from '../types';
import { authService } from '../services';

interface AuthContextType {
    user: User | null;
    isLoading: boolean;
    isAuthenticated: boolean;
    error: string | null;
    login: (credentials: LoginCredentials) => Promise<void>;
    register: (data: RegisterData) => Promise<void>;
    logout: () => void;
    updateUser: (user: User) => void;
    clearError: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const AUTH_USER_KEY = 'tejidos_user';

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Check for existing session on mount
    useEffect(() => {
        const checkAuth = async () => {
            const token = localStorage.getItem('auth_token');
            const storedUser = localStorage.getItem(AUTH_USER_KEY);

            if (token && storedUser) {
                try {
                    // Verify token by fetching profile
                    const response = await authService.getProfile();
                    if (response.status === 'success' && response.data?.user) {
                        const userData: User = {
                            id: response.data.user.id,
                            email: response.data.user.email,
                            fullName: response.data.user.fullName,
                            phone: response.data.user.phone,
                            role: String(response.data.user.role).toUpperCase() === 'ADMIN' ? 'admin' : 'customer',
                            createdAt: response.data.user.createdAt,
                        };
                        setUser(userData);
                        localStorage.setItem(AUTH_USER_KEY, JSON.stringify(userData));
                    } else {
                        // Token invalid, clear storage
                        authService.logout();
                        localStorage.removeItem(AUTH_USER_KEY);
                    }
                } catch {
                    // Token invalid, clear storage
                    authService.logout();
                    localStorage.removeItem(AUTH_USER_KEY);
                }
            }
            setIsLoading(false);
        };

        checkAuth();
    }, []);

    const login = useCallback(async (credentials: LoginCredentials) => {
        setIsLoading(true);
        setError(null);

        try {
            const response = await authService.login(credentials);

            if (response.status === 'success' && response.data) {
                const userData: User = {
                    id: response.data.user.id,
                    email: response.data.user.email,
                    fullName: response.data.user.fullName,
                    phone: response.data.user.phone,
                    role: String(response.data.user.role).toUpperCase() === 'ADMIN' ? 'admin' : 'customer',
                    createdAt: response.data.user.createdAt,
                };
                localStorage.setItem(AUTH_USER_KEY, JSON.stringify(userData));
                setUser(userData);
            } else {
                throw new Error(response.message || 'Credenciales incorrectas');
            }
        } catch (err) {
            const message = err instanceof Error ? err.message : 'Error al iniciar sesión';
            setError(message);
            throw new Error(message);
        } finally {
            setIsLoading(false);
        }
    }, []);

    const register = useCallback(async (data: RegisterData) => {
        setIsLoading(true);
        setError(null);

        // Client-side validation
        if (data.password !== data.confirmPassword) {
            setIsLoading(false);
            const message = 'Las contraseñas no coinciden';
            setError(message);
            throw new Error(message);
        }

        try {
            const response = await authService.register({
                email: data.email,
                password: data.password,
                fullName: data.fullName,
                phone: data.phone,
            });

            if (response.status === 'success' && response.data) {
                const userData: User = {
                    id: response.data.user.id,
                    email: response.data.user.email,
                    fullName: response.data.user.fullName,
                    phone: response.data.user.phone,
                    role: String(response.data.user.role).toUpperCase() === 'ADMIN' ? 'admin' : 'customer',
                    createdAt: response.data.user.createdAt,
                };
                localStorage.setItem(AUTH_USER_KEY, JSON.stringify(userData));
                setUser(userData);
            } else {
                const errorMsg = response.errors?.[0]?.msg || response.message || 'Error al registrarse';
                throw new Error(errorMsg);
            }
        } catch (err) {
            const message = err instanceof Error ? err.message : 'Error al registrarse';
            setError(message);
            throw new Error(message);
        } finally {
            setIsLoading(false);
        }
    }, []);

    const logout = useCallback(() => {
        authService.logout();
        localStorage.removeItem(AUTH_USER_KEY);
        setUser(null);
        setError(null);
    }, []);

    const updateUser = useCallback((updatedUser: User) => {
        localStorage.setItem(AUTH_USER_KEY, JSON.stringify(updatedUser));
        setUser(updatedUser);
    }, []);

    const clearError = useCallback(() => {
        setError(null);
    }, []);

    return (
        <AuthContext.Provider
            value={{
                user,
                isLoading,
                isAuthenticated: !!user,
                error,
                login,
                register,
                logout,
                updateUser,
                clearError,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}

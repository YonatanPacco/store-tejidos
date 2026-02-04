// User types
export interface User {
    id: string;
    email: string;
    fullName: string;
    phone?: string;
    role: 'customer' | 'admin';
    createdAt: string;
}

export interface LoginCredentials {
    email: string;
    password: string;
}

export interface RegisterData {
    email: string;
    password: string;
    confirmPassword: string;
    fullName: string;
    phone?: string;
}

// Product types
export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    stock: number;
    category: ProductCategory;
    images: ProductImage[];
    image?: string; // Convenience field - first image URL
    isActive: boolean;
    createdAt: string;
}

export interface ProductImage {
    id: string;
    imageUrl: string;
    order: number;
}

export type ProductCategory = 'tejidos' | 'munecos' | 'flores' | 'cajas-sorpresa';

// Cart types
export interface CartItem {
    product: Product;
    quantity: number;
}

export interface Cart {
    items: CartItem[];
    subtotal: number;
    tax: number;
    total: number;
}

// Order types
export interface Order {
    id: string;
    orderNumber: string;
    userId: string;
    status: OrderStatus;
    items: OrderItem[];
    subtotal: number;
    tax: number;
    total: number;
    shippingAddress: Address;
    payment?: Payment;
    invoice?: Invoice;
    createdAt: string;
    updatedAt: string;
}

export interface OrderItem {
    id: string;
    productId: string;
    productName: string;
    quantity: number;
    unitPrice: number;
    totalPrice: number;
}

export type OrderStatus =
    | 'pending'
    | 'confirmed'
    | 'processing'
    | 'shipped'
    | 'delivered'
    | 'cancelled';

// Address types
export interface Address {
    id?: string;
    addressLine1: string;
    addressLine2?: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    isDefault?: boolean;
}

// Payment types
export interface Payment {
    id: string;
    orderId: string;
    paymentMethod: 'card' | 'paypal' | 'transfer';
    transactionId?: string;
    amount: number;
    status: PaymentStatus;
    createdAt: string;
}

export type PaymentStatus = 'pending' | 'completed' | 'failed' | 'refunded';

// Invoice types
export interface Invoice {
    id: string;
    orderId: string;
    invoiceNumber: string;
    pdfUrl: string;
    issuedAt: string;
}

// API Response types
export interface ApiResponse<T> {
    data: T;
    message?: string;
    success: boolean;
}

export interface PaginatedResponse<T> {
    data: T[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}

// Filter types
export interface ProductFilters {
    category?: ProductCategory;
    minPrice?: number;
    maxPrice?: number;
    search?: string;
    sortBy?: 'price-asc' | 'price-desc' | 'newest' | 'name';
    page?: number;
    limit?: number;
}

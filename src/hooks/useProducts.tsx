import { useState, useEffect, useCallback } from 'react';
import { Product, ProductImage } from '../types';
import { productsService } from '../services';

interface UseProductsOptions {
    category?: string;
    search?: string;
    sort?: string;
    limit?: number;
    autoFetch?: boolean;
}

interface UseProductsReturn {
    products: Product[];
    isLoading: boolean;
    error: string | null;
    pagination: {
        page: number;
        total: number;
        pages: number;
    };
    refetch: () => Promise<void>;
    fetchMore: () => Promise<void>;
}

// Helper to transform API product to frontend Product type
function transformProduct(apiProduct: Record<string, unknown>): Product {
    const images: ProductImage[] = Array.isArray(apiProduct.images)
        ? (apiProduct.images as Array<{ id?: string; imageUrl: string; order?: number }>).map((img, i) => ({
            id: img.id || String(i),
            imageUrl: img.imageUrl,
            order: img.order ?? i,
        }))
        : [];

    return {
        id: String(apiProduct.id),
        name: String(apiProduct.name),
        description: String(apiProduct.description || ''),
        price: Number(apiProduct.price),
        stock: Number(apiProduct.stock || 0),
        // Convert Prisma enum format (cajas_sorpresa) to URL format (cajas-sorpresa)
        category: (String(apiProduct.category)).replace(/_/g, '-') as Product['category'],
        images,
        image: images[0]?.imageUrl || '',
        isActive: Boolean(apiProduct.isActive ?? true),
        createdAt: String(apiProduct.createdAt || new Date().toISOString()),
    };
}

export function useProducts(options: UseProductsOptions = {}): UseProductsReturn {
    const { category, search, sort, limit = 12, autoFetch = true } = options;

    const [products, setProducts] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [page, setPage] = useState(1);
    const [pagination, setPagination] = useState({
        page: 1,
        total: 0,
        pages: 0,
    });

    const fetchProducts = useCallback(async (pageNum = 1, append = false) => {
        setIsLoading(true);
        setError(null);

        try {
            const response = await productsService.getAll({
                category,
                search,
                sort,
                page: pageNum,
                limit,
            });

            if (response.status === 'success' && response.data) {
                const fetchedProducts = response.data.products.map(p =>
                    transformProduct(p as unknown as Record<string, unknown>)
                );

                setProducts(prev => append ? [...prev, ...fetchedProducts] : fetchedProducts);
                setPagination({
                    page: response.data.pagination.page,
                    total: response.data.pagination.total,
                    pages: response.data.pagination.pages,
                });
                setPage(pageNum);
            } else {
                setError(response.message || 'Error al cargar productos');
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Error al cargar productos');
        } finally {
            setIsLoading(false);
        }
    }, [category, search, sort, limit]);

    useEffect(() => {
        if (autoFetch) {
            fetchProducts(1, false);
        }
    }, [fetchProducts, autoFetch]);

    const refetch = useCallback(async () => {
        await fetchProducts(1, false);
    }, [fetchProducts]);

    const fetchMore = useCallback(async () => {
        if (page < pagination.pages) {
            await fetchProducts(page + 1, true);
        }
    }, [fetchProducts, page, pagination.pages]);

    return {
        products,
        isLoading,
        error,
        pagination,
        refetch,
        fetchMore,
    };
}

// Hook for fetching a single product
export function useProduct(id: string | undefined) {
    const [product, setProduct] = useState<Product | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!id) {
            setIsLoading(false);
            return;
        }

        const fetchProduct = async () => {
            setIsLoading(true);
            setError(null);

            try {
                const response = await productsService.getById(id);

                if (response.status === 'success' && response.data?.product) {
                    setProduct(transformProduct(response.data.product as unknown as Record<string, unknown>));
                } else {
                    setError(response.message || 'Producto no encontrado');
                }
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Error al cargar producto');
            } finally {
                setIsLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    return { product, isLoading, error };
}

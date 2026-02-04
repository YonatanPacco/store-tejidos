import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, SlidersHorizontal, X, ChevronDown, Loader2 } from 'lucide-react';
import { ProductCard } from '../components/ui/ProductCard';
import { useCart } from '../hooks/useCart';
import { useProducts } from '../hooks/useProducts';
import { Product, ProductCategory } from '../types';

const categories: { value: ProductCategory | 'all'; label: string }[] = [
    { value: 'all', label: 'Todos' },
    { value: 'munecos', label: 'Muñecos' },
    { value: 'flores', label: 'Flores' },
    { value: 'cajas-sorpresa', label: 'Cajas Sorpresa' },
];

const sortOptions = [
    { value: 'newest', label: 'Más Recientes' },
    { value: 'price-asc', label: 'Precio: Menor a Mayor' },
    { value: 'price-desc', label: 'Precio: Mayor a Menor' },
    { value: 'name', label: 'Nombre A-Z' },
];

export function Catalog() {
    const [searchParams, setSearchParams] = useSearchParams();
    const { addToCart } = useCart();

    const [searchQuery, setSearchQuery] = useState('');
    const [debouncedSearch, setDebouncedSearch] = useState('');
    const [isFiltersOpen, setIsFiltersOpen] = useState(false);

    const currentCategory = searchParams.get('category') as ProductCategory | 'all' | null;
    const currentSort = searchParams.get('sort') || 'newest';

    // Debounce search
    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(searchQuery);
        }, 300);
        return () => clearTimeout(timer);
    }, [searchQuery]);

    // Fetch products from API
    const { products, isLoading, error, pagination } = useProducts({
        category: currentCategory || undefined,
        search: debouncedSearch || undefined,
        sort: currentSort,
        limit: 12,
    });

    const handleCategoryChange = (category: string) => {
        if (category === 'all') {
            searchParams.delete('category');
        } else {
            searchParams.set('category', category);
        }
        setSearchParams(searchParams);
    };

    const handleSortChange = (sort: string) => {
        searchParams.set('sort', sort);
        setSearchParams(searchParams);
    };

    const handleAddToCart = (product: Product) => {
        addToCart(product, 1);
    };

    const handleViewDetails = (product: Product) => {
        window.location.href = `/producto/${product.id}`;
    };

    const getCategoryTitle = () => {
        if (!currentCategory) return 'Todos los Productos';
        const cat = categories.find(c => c.value === currentCategory);
        return cat?.label || 'Productos';
    };

    return (
        <div className="min-h-screen bg-cream-50">
            {/* Breadcrumb */}
            <div className="bg-white border-b border-neutral-100">
                <div className="container-custom py-4">
                    <nav className="flex items-center gap-2 text-sm">
                        <Link to="/" className="text-neutral-500 hover:text-primary-500 transition-colors">
                            Inicio
                        </Link>
                        <span className="text-neutral-300">/</span>
                        <span className="text-neutral-800 font-medium">Catálogo</span>
                        {currentCategory && currentCategory !== 'all' && (
                            <>
                                <span className="text-neutral-300">/</span>
                                <span className="text-primary-500 font-medium">
                                    {getCategoryTitle()}
                                </span>
                            </>
                        )}
                    </nav>
                </div>
            </div>

            <div className="container-custom py-8">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
                    <div>
                        <h1 className="heading-2">{getCategoryTitle()}</h1>
                        <p className="text-neutral-500 mt-1">
                            {isLoading ? 'Cargando productos...' : `${pagination.total} productos encontrados`}
                        </p>
                    </div>

                    {/* Search and Filter Controls */}
                    <div className="flex flex-col sm:flex-row gap-3">
                        {/* Search */}
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                            <input
                                type="text"
                                placeholder="Buscar productos..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="input pl-10 w-full sm:w-64"
                            />
                        </div>

                        {/* Mobile Filter Toggle */}
                        <button
                            className="btn-secondary md:hidden flex items-center gap-2"
                            onClick={() => setIsFiltersOpen(!isFiltersOpen)}
                        >
                            <SlidersHorizontal className="w-5 h-5" />
                            Filtros
                        </button>

                        {/* Sort Dropdown */}
                        <div className="relative group">
                            <button className="btn-secondary flex items-center gap-2 w-full sm:w-auto justify-between">
                                <span>{sortOptions.find(s => s.value === currentSort)?.label}</span>
                                <ChevronDown className="w-4 h-4" />
                            </button>
                            <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl shadow-soft-lg border border-neutral-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-20">
                                {sortOptions.map((option) => (
                                    <button
                                        key={option.value}
                                        onClick={() => handleSortChange(option.value)}
                                        className={`w-full px-4 py-3 text-left text-sm hover:bg-cream-50 transition-colors first:rounded-t-xl last:rounded-b-xl ${currentSort === option.value
                                                ? 'text-primary-500 font-medium bg-primary-50'
                                                : 'text-neutral-700'
                                            }`}
                                    >
                                        {option.label}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex gap-8">
                    {/* Sidebar Filters - Desktop */}
                    <aside className="hidden md:block w-64 flex-shrink-0">
                        <div className="bg-white rounded-2xl p-6 shadow-soft sticky top-24">
                            <h3 className="font-semibold text-neutral-800 mb-4">Categorías</h3>
                            <ul className="space-y-2">
                                {categories.map((category) => (
                                    <li key={category.value}>
                                        <button
                                            onClick={() => handleCategoryChange(category.value)}
                                            className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${(currentCategory || 'all') === category.value
                                                    ? 'bg-primary-50 text-primary-600 font-medium'
                                                    : 'text-neutral-600 hover:bg-neutral-50'
                                                }`}
                                        >
                                            {category.label}
                                        </button>
                                    </li>
                                ))}
                            </ul>

                            {/* Price Range - Static for now */}
                            <div className="mt-8">
                                <h3 className="font-semibold text-neutral-800 mb-4">Rango de Precio</h3>
                                <div className="flex items-center gap-2">
                                    <input
                                        type="number"
                                        placeholder="Min"
                                        className="input px-3 py-2 text-sm w-full"
                                    />
                                    <span className="text-neutral-400">-</span>
                                    <input
                                        type="number"
                                        placeholder="Max"
                                        className="input px-3 py-2 text-sm w-full"
                                    />
                                </div>
                            </div>
                        </div>
                    </aside>

                    {/* Mobile Filters Overlay */}
                    {isFiltersOpen && (
                        <>
                            <div
                                className="fixed inset-0 bg-black/40 z-40 md:hidden"
                                onClick={() => setIsFiltersOpen(false)}
                            />
                            <div className="fixed inset-y-0 left-0 w-80 max-w-full bg-white z-50 p-6 overflow-y-auto md:hidden">
                                <div className="flex items-center justify-between mb-6">
                                    <h3 className="font-semibold text-lg">Filtros</h3>
                                    <button
                                        onClick={() => setIsFiltersOpen(false)}
                                        className="p-2 hover:bg-neutral-100 rounded-full"
                                    >
                                        <X className="w-5 h-5" />
                                    </button>
                                </div>

                                <h4 className="font-medium text-neutral-800 mb-3">Categorías</h4>
                                <ul className="space-y-2 mb-6">
                                    {categories.map((category) => (
                                        <li key={category.value}>
                                            <button
                                                onClick={() => {
                                                    handleCategoryChange(category.value);
                                                    setIsFiltersOpen(false);
                                                }}
                                                className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${(currentCategory || 'all') === category.value
                                                        ? 'bg-primary-50 text-primary-600 font-medium'
                                                        : 'text-neutral-600 hover:bg-neutral-50'
                                                    }`}
                                            >
                                                {category.label}
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </>
                    )}

                    {/* Products Grid */}
                    <div className="flex-1">
                        {/* Loading State */}
                        {isLoading && (
                            <div className="flex items-center justify-center py-20">
                                <Loader2 className="w-8 h-8 text-primary-500 animate-spin" />
                                <span className="ml-3 text-neutral-600">Cargando productos...</span>
                            </div>
                        )}

                        {/* Error State */}
                        {error && !isLoading && (
                            <div className="text-center py-20">
                                <p className="text-red-500 mb-4">{error}</p>
                                <button
                                    onClick={() => window.location.reload()}
                                    className="btn-primary"
                                >
                                    Reintentar
                                </button>
                            </div>
                        )}

                        {/* Empty State */}
                        {!isLoading && !error && products.length === 0 && (
                            <div className="text-center py-20">
                                <div className="w-24 h-24 bg-neutral-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <Search className="w-10 h-10 text-neutral-400" />
                                </div>
                                <h3 className="text-xl font-semibold text-neutral-800 mb-2">
                                    No se encontraron productos
                                </h3>
                                <p className="text-neutral-500 mb-6">
                                    Intenta con otros filtros o términos de búsqueda
                                </p>
                                <button
                                    onClick={() => {
                                        setSearchQuery('');
                                        searchParams.delete('category');
                                        setSearchParams(searchParams);
                                    }}
                                    className="btn-secondary"
                                >
                                    Limpiar filtros
                                </button>
                            </div>
                        )}

                        {/* Products Grid */}
                        {!isLoading && !error && products.length > 0 && (
                            <div className="product-grid">
                                {products.map((product) => (
                                    <ProductCard
                                        key={product.id}
                                        product={product}
                                        onAddToCart={() => handleAddToCart(product)}
                                        onViewDetails={() => handleViewDetails(product)}
                                    />
                                ))}
                            </div>
                        )}

                        {/* Pagination Info */}
                        {!isLoading && products.length > 0 && (
                            <div className="mt-8 text-center text-neutral-500">
                                Mostrando {products.length} de {pagination.total} productos
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

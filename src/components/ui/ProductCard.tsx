import { Product } from '../../types';
import { ShoppingCart, Heart } from 'lucide-react';
import { Button } from './Button';

interface ProductCardProps {
    product: Product;
    onAddToCart: (product: Product) => void;
    onViewDetails: (product: Product) => void;
}

export function ProductCard({ product, onAddToCart, onViewDetails }: ProductCardProps) {
    const mainImage = product.images[0]?.imageUrl || '/placeholder-product.jpg';
    const isOutOfStock = product.stock === 0;

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('es-PE', {
            style: 'currency',
            currency: 'PEN',
        }).format(price);
    };

    const getCategoryLabel = (category: string) => {
        const labels: Record<string, string> = {
            'tejidos': 'Tejidos',
            'munecos': 'Muñecos',
            'flores': 'Flores',
            'cajas-sorpresa': 'Cajas Sorpresa',
        };
        return labels[category] || category;
    };

    return (
        <div className="card-hover group">
            {/* Image Container */}
            <div className="relative aspect-square overflow-hidden bg-cream-50">
                <img
                    src={mainImage}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                />

                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />

                {/* Quick actions */}
                <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button
                        className="p-2 bg-white rounded-full shadow-md hover:bg-primary-50 transition-colors"
                        aria-label="Agregar a favoritos"
                    >
                        <Heart className="w-5 h-5 text-neutral-600 hover:text-primary-500" />
                    </button>
                </div>

                {/* Out of stock overlay */}
                {isOutOfStock && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <span className="bg-white px-4 py-2 rounded-full text-sm font-medium text-neutral-700">
                            Agotado
                        </span>
                    </div>
                )}

                {/* Category badge */}
                <div className="absolute top-3 left-3">
                    <span className="badge bg-white/90 backdrop-blur-sm text-neutral-700">
                        {getCategoryLabel(product.category)}
                    </span>
                </div>
            </div>

            {/* Content */}
            <div className="p-4">
                <h3
                    className="font-display font-semibold text-lg text-neutral-800 mb-1 truncate cursor-pointer hover:text-primary-600 transition-colors"
                    onClick={() => onViewDetails(product)}
                >
                    {product.name}
                </h3>

                <p className="text-neutral-500 text-sm line-clamp-2 mb-3">
                    {product.description}
                </p>

                <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-primary-600">
                        {formatPrice(product.price)}
                    </span>

                    <Button
                        variant="primary"
                        size="sm"
                        onClick={() => onAddToCart(product)}
                        disabled={isOutOfStock}
                        leftIcon={<ShoppingCart className="w-4 h-4" />}
                    >
                        Agregar
                    </Button>
                </div>
            </div>
        </div>
    );
}

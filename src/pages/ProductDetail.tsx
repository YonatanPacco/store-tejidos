import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, ShoppingCart, Heart, Share2, ChevronLeft, Check, Truck, Shield, RefreshCw, Loader2 } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { ProductCard } from '../components/ui/ProductCard';
import { useCart } from '../hooks/useCart';
import { useProduct, useProducts } from '../hooks/useProducts';
import { Product } from '../types';

export function ProductDetail() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { addToCart } = useCart();

    const [quantity, setQuantity] = useState(1);
    const [selectedImageIndex, setSelectedImageIndex] = useState(0);
    const [isAddedToCart, setIsAddedToCart] = useState(false);

    // Fetch product from API
    const { product, isLoading, error } = useProduct(id);

    // Fetch related products
    const { products: allProducts } = useProducts({ limit: 5 });
    const relatedProducts = allProducts
        .filter(p => p.id !== id && p.category === product?.category)
        .slice(0, 4);

    // Loading state
    if (isLoading) {
        return (
            <div className="min-h-screen bg-cream-50 flex items-center justify-center">
                <Loader2 className="w-8 h-8 text-primary-500 animate-spin" />
                <span className="ml-3 text-neutral-600">Cargando producto...</span>
            </div>
        );
    }

    // Error or not found state
    if (error || !product) {
        return (
            <div className="min-h-screen bg-cream-50 flex items-center justify-center">
                <div className="text-center">
                    <h2 className="heading-2 mb-4">Producto no encontrado</h2>
                    <p className="text-neutral-600 mb-6">{error || 'El producto que buscas no existe o fue eliminado.'}</p>
                    <Link to="/catalogo">
                        <Button variant="primary">Ver Catálogo</Button>
                    </Link>
                </div>
            </div>
        );
    }

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('es-PE', {
            style: 'currency',
            currency: 'PEN',
        }).format(price);
    };

    const handleQuantityChange = (delta: number) => {
        const newQuantity = quantity + delta;
        if (newQuantity >= 1 && newQuantity <= product.stock) {
            setQuantity(newQuantity);
        }
    };

    const handleAddToCart = () => {
        addToCart(product, quantity);
        setIsAddedToCart(true);
        setTimeout(() => setIsAddedToCart(false), 2000);
    };

    const handleRelatedAddToCart = (p: Product) => {
        addToCart(p, 1);
    };

    const handleRelatedViewDetails = (p: Product) => {
        navigate(`/producto/${p.id}`);
    };

    const getCategoryLabel = (category: string) => {
        const labels: Record<string, string> = {
            'tejidos': 'Tejidos',
            'munecos': 'Muñecos',
            'flores': 'Flores',
            'cajas-sorpresa': 'Cajas Sorpresa',
            'cajas_sorpresa': 'Cajas Sorpresa',
        };
        return labels[category] || category;
    };

    // Get images array - ensure proper type
    const productImages: { id: string; imageUrl: string }[] = Array.isArray(product.images) && product.images.length > 0
        ? product.images.map((img, i) => ({
            id: typeof img === 'object' && img !== null ? (img as { id?: string }).id || String(i) : String(i),
            imageUrl: typeof img === 'object' && img !== null ? (img as { imageUrl?: string }).imageUrl || '' : String(img),
        }))
        : [];

    return (
        <div className="min-h-screen bg-cream-50">
            {/* Breadcrumb */}
            <div className="bg-white border-b border-neutral-100">
                <div className="container-custom py-4">
                    <nav className="flex items-center gap-2 text-sm">
                        <Link to="/" className="text-neutral-500 hover:text-primary-500">Inicio</Link>
                        <span className="text-neutral-300">/</span>
                        <Link to="/catalogo" className="text-neutral-500 hover:text-primary-500">Catálogo</Link>
                        <span className="text-neutral-300">/</span>
                        <Link
                            to={`/catalogo?category=${product.category}`}
                            className="text-neutral-500 hover:text-primary-500"
                        >
                            {getCategoryLabel(product.category)}
                        </Link>
                        <span className="text-neutral-300">/</span>
                        <span className="text-neutral-800 truncate max-w-[150px]">{product.name}</span>
                    </nav>
                </div>
            </div>

            {/* Back Button */}
            <div className="container-custom pt-6">
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-neutral-600 hover:text-primary-500 transition-colors"
                >
                    <ChevronLeft className="w-5 h-5" />
                    Volver
                </button>
            </div>

            {/* Product Section */}
            <section className="container-custom py-8">
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
                    {/* Image Gallery */}
                    <div className="space-y-4">
                        {/* Main Image */}
                        <div className="bg-white rounded-3xl overflow-hidden shadow-soft aspect-square">
                            <img
                                src={productImages[selectedImageIndex]?.imageUrl || product.image || '/placeholder-product.jpg'}
                                alt={product.name}
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* Thumbnails */}
                        {productImages.length > 1 && (
                            <div className="flex gap-3">
                                {productImages.map((image, index) => (
                                    <button
                                        key={image.id || index}
                                        onClick={() => setSelectedImageIndex(index)}
                                        className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-colors ${selectedImageIndex === index
                                            ? 'border-primary-500'
                                            : 'border-transparent hover:border-neutral-200'
                                            }`}
                                    >
                                        <img
                                            src={image.imageUrl}
                                            alt={`${product.name} ${index + 1}`}
                                            className="w-full h-full object-cover"
                                        />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Product Info */}
                    <div className="space-y-6">
                        {/* Category */}
                        <span className="badge bg-primary-100 text-primary-600">
                            {getCategoryLabel(product.category)}
                        </span>

                        {/* Title */}
                        <h1 className="heading-2">{product.name}</h1>

                        {/* Price */}
                        <div className="flex items-baseline gap-3">
                            <span className="text-3xl font-bold text-primary-600">
                                {formatPrice(product.price)}
                            </span>
                        </div>

                        {/* Description */}
                        <p className="text-neutral-600 leading-relaxed">
                            {product.description}
                        </p>

                        {/* Stock Status */}
                        <div className="flex items-center gap-2">
                            {product.stock > 0 ? (
                                <>
                                    <div className="w-3 h-3 bg-green-500 rounded-full" />
                                    <span className="text-green-600 font-medium">
                                        En stock ({product.stock} disponibles)
                                    </span>
                                </>
                            ) : (
                                <>
                                    <div className="w-3 h-3 bg-red-500 rounded-full" />
                                    <span className="text-red-600 font-medium">Agotado</span>
                                </>
                            )}
                        </div>

                        {/* Quantity Selector */}
                        <div className="space-y-2">
                            <label className="label">Cantidad</label>
                            <div className="flex items-center gap-4">
                                <div className="flex items-center bg-cream-100 rounded-xl">
                                    <button
                                        onClick={() => handleQuantityChange(-1)}
                                        disabled={quantity <= 1}
                                        className="p-3 hover:bg-cream-200 rounded-l-xl transition-colors disabled:opacity-50"
                                        aria-label="Disminuir cantidad"
                                    >
                                        <Minus className="w-5 h-5 text-neutral-600" />
                                    </button>
                                    <span className="w-12 text-center font-semibold text-neutral-800">
                                        {quantity}
                                    </span>
                                    <button
                                        onClick={() => handleQuantityChange(1)}
                                        disabled={quantity >= product.stock}
                                        className="p-3 hover:bg-cream-200 rounded-r-xl transition-colors disabled:opacity-50"
                                        aria-label="Aumentar cantidad"
                                    >
                                        <Plus className="w-5 h-5 text-neutral-600" />
                                    </button>
                                </div>
                                <span className="text-neutral-500 text-sm">
                                    Máximo {product.stock} unidades
                                </span>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Button
                                variant="primary"
                                size="lg"
                                className="flex-1"
                                onClick={handleAddToCart}
                                disabled={product.stock === 0}
                                leftIcon={isAddedToCart ? <Check className="w-5 h-5" /> : <ShoppingCart className="w-5 h-5" />}
                            >
                                {isAddedToCart ? '¡Agregado!' : 'Agregar al Carrito'}
                            </Button>
                            <Button variant="outline" size="lg" className="flex-shrink-0">
                                <Heart className="w-5 h-5" />
                            </Button>
                            <Button variant="outline" size="lg" className="flex-shrink-0">
                                <Share2 className="w-5 h-5" />
                            </Button>
                        </div>

                        {/* Features */}
                        <div className="grid sm:grid-cols-3 gap-4 pt-6 border-t border-neutral-100">
                            <div className="flex items-center gap-3 text-sm">
                                <div className="w-10 h-10 bg-cream-100 rounded-xl flex items-center justify-center">
                                    <Truck className="w-5 h-5 text-primary-500" />
                                </div>
                                <div>
                                    <p className="font-medium text-neutral-800">Envío seguro</p>
                                    <p className="text-neutral-500">A todo el país</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 text-sm">
                                <div className="w-10 h-10 bg-cream-100 rounded-xl flex items-center justify-center">
                                    <Shield className="w-5 h-5 text-primary-500" />
                                </div>
                                <div>
                                    <p className="font-medium text-neutral-800">Garantía</p>
                                    <p className="text-neutral-500">100% calidad</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 text-sm">
                                <div className="w-10 h-10 bg-cream-100 rounded-xl flex items-center justify-center">
                                    <RefreshCw className="w-5 h-5 text-primary-500" />
                                </div>
                                <div>
                                    <p className="font-medium text-neutral-800">Devoluciones</p>
                                    <p className="text-neutral-500">Hasta 7 días</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Related Products */}
            {relatedProducts.length > 0 && (
                <section className="section bg-white">
                    <div className="container-custom">
                        <h2 className="heading-3 mb-8">Productos Relacionados</h2>
                        <div className="product-grid">
                            {relatedProducts.map((p) => (
                                <ProductCard
                                    key={p.id}
                                    product={p}
                                    onAddToCart={handleRelatedAddToCart}
                                    onViewDetails={handleRelatedViewDetails}
                                />
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </div>
    );
}

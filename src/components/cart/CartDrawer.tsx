import { Link } from 'react-router-dom';
import { X, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import { Button } from '../ui/Button';

export function CartDrawer() {
    const {
        items,
        isCartOpen,
        closeCart,
        removeFromCart,
        updateQuantity,
        subtotal,
        tax,
        total
    } = useCart();

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('es-PE', {
            style: 'currency',
            currency: 'PEN',
        }).format(price);
    };

    if (!isCartOpen) return null;

    return (
        <>
            {/* Backdrop */}
            <div
                className="overlay animate-fade-in"
                onClick={closeCart}
            />

            {/* Drawer */}
            <div className="drawer animate-slide-in-right">
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-100">
                    <h2 className="text-xl font-display font-semibold text-neutral-800 flex items-center gap-2">
                        <ShoppingBag className="w-5 h-5" />
                        Tu Carrito
                    </h2>
                    <button
                        onClick={closeCart}
                        className="p-2 rounded-full hover:bg-neutral-100 transition-colors"
                        aria-label="Cerrar carrito"
                    >
                        <X className="w-5 h-5 text-neutral-500" />
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto px-6 py-4">
                    {items.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full text-center py-12">
                            <div className="w-20 h-20 bg-cream-100 rounded-full flex items-center justify-center mb-4">
                                <ShoppingBag className="w-10 h-10 text-primary-400" />
                            </div>
                            <h3 className="text-lg font-medium text-neutral-700 mb-2">
                                Tu carrito está vacío
                            </h3>
                            <p className="text-neutral-500 mb-6">
                                ¡Explora nuestros productos y encuentra algo especial!
                            </p>
                            <Button variant="primary" onClick={closeCart}>
                                <Link to="/catalogo">Ver Catálogo</Link>
                            </Button>
                        </div>
                    ) : (
                        <ul className="space-y-4">
                            {items.map((item) => (
                                <li key={item.product.id} className="flex gap-4 p-3 bg-cream-50 rounded-xl">
                                    {/* Image */}
                                    <div className="w-20 h-20 bg-white rounded-lg overflow-hidden flex-shrink-0">
                                        <img
                                            src={item.product.images[0]?.imageUrl || '/placeholder-product.jpg'}
                                            alt={item.product.name}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>

                                    {/* Details */}
                                    <div className="flex-1 min-w-0">
                                        <h4 className="font-medium text-neutral-800 truncate">
                                            {item.product.name}
                                        </h4>
                                        <p className="text-primary-600 font-semibold">
                                            {formatPrice(item.product.price)}
                                        </p>

                                        {/* Quantity controls */}
                                        <div className="flex items-center gap-2 mt-2">
                                            <button
                                                onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                                                className="p-1 rounded-md hover:bg-cream-200 transition-colors"
                                                aria-label="Disminuir cantidad"
                                            >
                                                <Minus className="w-4 h-4 text-neutral-600" />
                                            </button>
                                            <span className="w-8 text-center font-medium text-neutral-700">
                                                {item.quantity}
                                            </span>
                                            <button
                                                onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                                                className="p-1 rounded-md hover:bg-cream-200 transition-colors"
                                                disabled={item.quantity >= item.product.stock}
                                                aria-label="Aumentar cantidad"
                                            >
                                                <Plus className="w-4 h-4 text-neutral-600" />
                                            </button>
                                            <button
                                                onClick={() => removeFromCart(item.product.id)}
                                                className="ml-auto p-1 rounded-md hover:bg-red-100 transition-colors"
                                                aria-label="Eliminar del carrito"
                                            >
                                                <Trash2 className="w-4 h-4 text-red-500" />
                                            </button>
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                {/* Footer - Only show if cart has items */}
                {items.length > 0 && (
                    <div className="border-t border-neutral-100 px-6 py-4 space-y-4">
                        {/* Totals */}
                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between text-neutral-600">
                                <span>Subtotal</span>
                                <span>{formatPrice(subtotal)}</span>
                            </div>
                            <div className="flex justify-between text-neutral-600">
                                <span>IGV (18%)</span>
                                <span>{formatPrice(tax)}</span>
                            </div>
                            <div className="flex justify-between text-lg font-semibold text-neutral-800 pt-2 border-t border-neutral-100">
                                <span>Total</span>
                                <span className="text-primary-600">{formatPrice(total)}</span>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="space-y-2">
                            <Link to="/checkout" onClick={closeCart}>
                                <Button variant="primary" className="w-full">
                                    Proceder al Pago
                                </Button>
                            </Link>
                            <Button variant="outline" className="w-full" onClick={closeCart}>
                                Seguir Comprando
                            </Button>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}

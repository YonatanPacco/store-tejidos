import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronLeft, Check, CreditCard, Truck, MapPin, Lock } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';

type CheckoutStep = 'shipping' | 'payment' | 'confirmation';

export function Checkout() {
    const navigate = useNavigate();
    const { items, subtotal, tax, total, clearCart } = useCart();
    const { user, isAuthenticated } = useAuth();

    const [currentStep, setCurrentStep] = useState<CheckoutStep>('shipping');
    const [isProcessing, setIsProcessing] = useState(false);
    const [orderNumber, setOrderNumber] = useState('');

    const [shippingData, setShippingData] = useState({
        fullName: user?.fullName || '',
        email: user?.email || '',
        phone: user?.phone || '',
        addressLine1: '',
        addressLine2: '',
        city: '',
        state: '',
        postalCode: '',
    });

    const [paymentData, setPaymentData] = useState({
        cardNumber: '',
        cardName: '',
        expiryDate: '',
        cvv: '',
    });

    const [errors, setErrors] = useState<Record<string, string>>({});

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('es-PE', {
            style: 'currency',
            currency: 'PEN',
        }).format(price);
    };

    const handleShippingChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setShippingData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const handlePaymentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        let formattedValue = value;

        // Format card number (add spaces every 4 digits)
        if (name === 'cardNumber') {
            formattedValue = value.replace(/\s/g, '').replace(/(\d{4})/g, '$1 ').trim().slice(0, 19);
        }

        // Format expiry date
        if (name === 'expiryDate') {
            formattedValue = value.replace(/\D/g, '').replace(/(\d{2})(\d)/, '$1/$2').slice(0, 5);
        }

        // Limit CVV
        if (name === 'cvv') {
            formattedValue = value.slice(0, 4);
        }

        setPaymentData(prev => ({ ...prev, [name]: formattedValue }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const validateShipping = () => {
        const newErrors: Record<string, string> = {};

        if (!shippingData.fullName.trim()) newErrors.fullName = 'Nombre requerido';
        if (!shippingData.email.trim()) newErrors.email = 'Correo requerido';
        if (!shippingData.phone.trim()) newErrors.phone = 'Teléfono requerido';
        if (!shippingData.addressLine1.trim()) newErrors.addressLine1 = 'Dirección requerida';
        if (!shippingData.city.trim()) newErrors.city = 'Ciudad requerida';
        if (!shippingData.state.trim()) newErrors.state = 'Departamento requerido';
        if (!shippingData.postalCode.trim()) newErrors.postalCode = 'Código postal requerido';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const validatePayment = () => {
        const newErrors: Record<string, string> = {};

        if (!paymentData.cardNumber.trim() || paymentData.cardNumber.replace(/\s/g, '').length < 16) {
            newErrors.cardNumber = 'Número de tarjeta inválido';
        }
        if (!paymentData.cardName.trim()) newErrors.cardName = 'Nombre requerido';
        if (!paymentData.expiryDate.trim() || paymentData.expiryDate.length < 5) {
            newErrors.expiryDate = 'Fecha inválida';
        }
        if (!paymentData.cvv.trim() || paymentData.cvv.length < 3) {
            newErrors.cvv = 'CVV inválido';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleShippingSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validateShipping()) {
            setCurrentStep('payment');
        }
    };

    const handlePaymentSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validatePayment()) return;

        setIsProcessing(true);

        // Simulate payment processing
        await new Promise(resolve => setTimeout(resolve, 2000));

        // Generate order number
        const newOrderNumber = `TEJ-${Date.now().toString(36).toUpperCase()}`;
        setOrderNumber(newOrderNumber);
        setIsProcessing(false);
        setCurrentStep('confirmation');

        // Clear cart after successful order
        clearCart();
    };

    const steps = [
        { id: 'shipping', label: 'Envío', icon: Truck },
        { id: 'payment', label: 'Pago', icon: CreditCard },
        { id: 'confirmation', label: 'Confirmación', icon: Check },
    ];

    if (items.length === 0 && currentStep !== 'confirmation') {
        return (
            <div className="min-h-screen bg-cream-50 flex items-center justify-center">
                <div className="text-center">
                    <h2 className="heading-2 mb-4">Tu carrito está vacío</h2>
                    <p className="text-neutral-600 mb-6">Agrega productos antes de continuar al checkout.</p>
                    <Link to="/catalogo">
                        <Button variant="primary">Ver Catálogo</Button>
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-cream-50">
            {/* Header */}
            <div className="bg-white border-b border-neutral-100">
                <div className="container-custom py-4">
                    <div className="flex items-center justify-between">
                        <button
                            onClick={() => navigate(-1)}
                            className="flex items-center gap-2 text-neutral-600 hover:text-primary-500 transition-colors"
                        >
                            <ChevronLeft className="w-5 h-5" />
                            Volver
                        </button>
                        <span className="font-script text-2xl text-primary-500">Checkout</span>
                        <div className="w-20" /> {/* Spacer */}
                    </div>
                </div>
            </div>

            {/* Progress Steps */}
            <div className="bg-white border-b border-neutral-100">
                <div className="container-custom py-6">
                    <div className="flex items-center justify-center gap-4 sm:gap-8">
                        {steps.map((step, index) => {
                            const isActive = currentStep === step.id;
                            const isPast = steps.findIndex(s => s.id === currentStep) > index;
                            const Icon = step.icon;

                            return (
                                <div key={step.id} className="flex items-center gap-2 sm:gap-4">
                                    {index > 0 && (
                                        <div className={`w-8 sm:w-16 h-0.5 ${isPast ? 'bg-primary-500' : 'bg-neutral-200'}`} />
                                    )}
                                    <div className="flex flex-col items-center gap-1">
                                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${isActive || isPast ? 'bg-primary-500 text-white' : 'bg-neutral-100 text-neutral-400'
                                            }`}>
                                            {isPast ? <Check className="w-5 h-5" /> : <Icon className="w-5 h-5" />}
                                        </div>
                                        <span className={`text-xs font-medium ${isActive ? 'text-primary-600' : 'text-neutral-500'}`}>
                                            {step.label}
                                        </span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            <div className="container-custom py-8">
                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2">
                        {/* Shipping Form */}
                        {currentStep === 'shipping' && (
                            <div className="bg-white rounded-2xl p-6 shadow-soft animate-fade-in">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center">
                                        <MapPin className="w-5 h-5 text-primary-600" />
                                    </div>
                                    <h2 className="heading-3">Información de Envío</h2>
                                </div>

                                {!isAuthenticated && (
                                    <div className="bg-cream-50 rounded-xl p-4 mb-6">
                                        <p className="text-neutral-600">
                                            <Link to="/login" className="text-primary-600 font-medium hover:underline">
                                                Inicia sesión
                                            </Link>{' '}
                                            para usar tus datos guardados
                                        </p>
                                    </div>
                                )}

                                <form onSubmit={handleShippingSubmit} className="space-y-5">
                                    <div className="grid sm:grid-cols-2 gap-4">
                                        <Input
                                            label="Nombre completo"
                                            name="fullName"
                                            value={shippingData.fullName}
                                            onChange={handleShippingChange}
                                            placeholder="María García"
                                            error={errors.fullName}
                                        />
                                        <Input
                                            label="Teléfono"
                                            name="phone"
                                            value={shippingData.phone}
                                            onChange={handleShippingChange}
                                            placeholder="999 888 777"
                                            error={errors.phone}
                                        />
                                    </div>

                                    <Input
                                        label="Correo electrónico"
                                        name="email"
                                        type="email"
                                        value={shippingData.email}
                                        onChange={handleShippingChange}
                                        placeholder="tu@correo.com"
                                        error={errors.email}
                                    />

                                    <Input
                                        label="Dirección"
                                        name="addressLine1"
                                        value={shippingData.addressLine1}
                                        onChange={handleShippingChange}
                                        placeholder="Calle Principal 123"
                                        error={errors.addressLine1}
                                    />

                                    <Input
                                        label="Referencia (opcional)"
                                        name="addressLine2"
                                        value={shippingData.addressLine2}
                                        onChange={handleShippingChange}
                                        placeholder="Cerca al parque, puerta verde"
                                    />

                                    <div className="grid sm:grid-cols-3 gap-4">
                                        <Input
                                            label="Ciudad"
                                            name="city"
                                            value={shippingData.city}
                                            onChange={handleShippingChange}
                                            placeholder="Lima"
                                            error={errors.city}
                                        />
                                        <Input
                                            label="Departamento"
                                            name="state"
                                            value={shippingData.state}
                                            onChange={handleShippingChange}
                                            placeholder="Lima"
                                            error={errors.state}
                                        />
                                        <Input
                                            label="Código Postal"
                                            name="postalCode"
                                            value={shippingData.postalCode}
                                            onChange={handleShippingChange}
                                            placeholder="15001"
                                            error={errors.postalCode}
                                        />
                                    </div>

                                    <div className="pt-4">
                                        <Button type="submit" variant="primary" size="lg" className="w-full">
                                            Continuar al Pago
                                        </Button>
                                    </div>
                                </form>
                            </div>
                        )}

                        {/* Payment Form */}
                        {currentStep === 'payment' && (
                            <div className="bg-white rounded-2xl p-6 shadow-soft animate-fade-in">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center">
                                        <CreditCard className="w-5 h-5 text-primary-600" />
                                    </div>
                                    <h2 className="heading-3">Información de Pago</h2>
                                </div>

                                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6">
                                    <p className="text-amber-800 text-sm flex items-center gap-2">
                                        <Lock className="w-4 h-4" />
                                        <span><strong>Modo Demo:</strong> Usa cualquier número de tarjeta de prueba (ej: 4242 4242 4242 4242)</span>
                                    </p>
                                </div>

                                <form onSubmit={handlePaymentSubmit} className="space-y-5">
                                    <Input
                                        label="Número de tarjeta"
                                        name="cardNumber"
                                        value={paymentData.cardNumber}
                                        onChange={handlePaymentChange}
                                        placeholder="4242 4242 4242 4242"
                                        error={errors.cardNumber}
                                    />

                                    <Input
                                        label="Nombre en la tarjeta"
                                        name="cardName"
                                        value={paymentData.cardName}
                                        onChange={handlePaymentChange}
                                        placeholder="MARIA GARCIA"
                                        error={errors.cardName}
                                    />

                                    <div className="grid grid-cols-2 gap-4">
                                        <Input
                                            label="Fecha de expiración"
                                            name="expiryDate"
                                            value={paymentData.expiryDate}
                                            onChange={handlePaymentChange}
                                            placeholder="MM/YY"
                                            error={errors.expiryDate}
                                        />
                                        <Input
                                            label="CVV"
                                            name="cvv"
                                            type="password"
                                            value={paymentData.cvv}
                                            onChange={handlePaymentChange}
                                            placeholder="123"
                                            error={errors.cvv}
                                        />
                                    </div>

                                    <div className="flex gap-4 pt-4">
                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="lg"
                                            className="w-full"
                                            onClick={() => setCurrentStep('shipping')}
                                        >
                                            Volver
                                        </Button>
                                        <Button
                                            type="submit"
                                            variant="primary"
                                            size="lg"
                                            className="w-full"
                                            isLoading={isProcessing}
                                        >
                                            {isProcessing ? 'Procesando...' : `Pagar ${formatPrice(total)}`}
                                        </Button>
                                    </div>
                                </form>
                            </div>
                        )}

                        {/* Confirmation */}
                        {currentStep === 'confirmation' && (
                            <div className="bg-white rounded-2xl p-8 shadow-soft animate-fade-in text-center">
                                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <Check className="w-10 h-10 text-green-600" />
                                </div>

                                <h2 className="heading-2 text-green-600 mb-2">¡Pedido Confirmado!</h2>
                                <p className="text-neutral-600 mb-6">
                                    Gracias por tu compra. Hemos enviado los detalles a tu correo.
                                </p>

                                <div className="bg-cream-50 rounded-xl p-6 mb-6 inline-block">
                                    <p className="text-neutral-500 text-sm mb-1">Número de pedido</p>
                                    <p className="text-2xl font-bold text-primary-600">{orderNumber}</p>
                                </div>

                                <p className="text-neutral-500 mb-8">
                                    Tu factura electrónica será generada y enviada a tu correo dentro de las próximas 24 horas.
                                </p>

                                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                    <Link to="/pedidos">
                                        <Button variant="outline">Ver Mis Pedidos</Button>
                                    </Link>
                                    <Link to="/catalogo">
                                        <Button variant="primary">Seguir Comprando</Button>
                                    </Link>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Order Summary */}
                    {currentStep !== 'confirmation' && (
                        <div className="lg:col-span-1">
                            <div className="bg-white rounded-2xl p-6 shadow-soft sticky top-24">
                                <h3 className="heading-3 mb-4">Resumen del Pedido</h3>

                                <ul className="space-y-4 mb-6">
                                    {items.map((item) => (
                                        <li key={item.product.id} className="flex gap-3">
                                            <div className="w-16 h-16 bg-cream-50 rounded-xl overflow-hidden flex-shrink-0">
                                                <img
                                                    src={item.product.images[0]?.imageUrl || '/placeholder.jpg'}
                                                    alt={item.product.name}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <h4 className="font-medium text-neutral-800 truncate text-sm">
                                                    {item.product.name}
                                                </h4>
                                                <p className="text-neutral-500 text-sm">Cant: {item.quantity}</p>
                                                <p className="text-primary-600 font-semibold text-sm">
                                                    {formatPrice(item.product.price * item.quantity)}
                                                </p>
                                            </div>
                                        </li>
                                    ))}
                                </ul>

                                <hr className="border-neutral-100 mb-4" />

                                <div className="space-y-2 text-sm">
                                    <div className="flex justify-between text-neutral-600">
                                        <span>Subtotal</span>
                                        <span>{formatPrice(subtotal)}</span>
                                    </div>
                                    <div className="flex justify-between text-neutral-600">
                                        <span>IGV (18%)</span>
                                        <span>{formatPrice(tax)}</span>
                                    </div>
                                    <div className="flex justify-between text-neutral-600">
                                        <span>Envío</span>
                                        <span className="text-green-600">Gratis</span>
                                    </div>
                                </div>

                                <hr className="border-neutral-100 my-4" />

                                <div className="flex justify-between text-lg font-bold">
                                    <span>Total</span>
                                    <span className="text-primary-600">{formatPrice(total)}</span>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

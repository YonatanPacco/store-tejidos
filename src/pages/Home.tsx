import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Gift, Truck, Shield, Loader2 } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { ProductCard } from '../components/ui/ProductCard';
import { useCart } from '../hooks/useCart';
import { useProducts } from '../hooks/useProducts';
import { Product } from '../types';

export function Home() {
    const { addToCart } = useCart();

    // Fetch featured products from API
    const { products: featuredProducts, isLoading } = useProducts({ limit: 8 });

    const handleAddToCart = (product: Product) => {
        addToCart(product, 1);
    };

    const handleViewDetails = (product: Product) => {
        window.location.href = `/producto/${product.id}`;
    };

    const categories = [
        {
            name: 'Muñecos Tejidos',
            href: '/catalogo?category=munecos',
            image: '/images/products/oso-marron-tejido.png',
            description: 'Amigurumis únicos hechos a mano',
        },
        {
            name: 'Flores Eternas',
            href: '/catalogo?category=flores',
            image: '/images/products/rosas-tejidas.png',
            description: 'Flores que nunca se marchitan',
        },
        {
            name: 'Cajas Sorpresa',
            href: '/catalogo?category=cajas-sorpresa',
            image: '/images/products/caja-sorpresa-amor.png',
            description: 'Regalos perfectos y personalizados',
        },
    ];

    const features = [
        {
            icon: Heart,
            title: 'Hecho con Amor',
            description: 'Cada pieza es tejida a mano con dedicación y cariño',
        },
        {
            icon: Gift,
            title: 'Empaque Premium',
            description: 'Tus productos llegan bellamente empacados',
        },
        {
            icon: Truck,
            title: 'Envío Seguro',
            description: 'Entrega a domicilio en todo el país',
        },
        {
            icon: Shield,
            title: 'Garantía de Calidad',
            description: '100% satisfacción garantizada',
        },
    ];

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="relative overflow-hidden bg-gradient-to-br from-primary-50 via-cream-100 to-primary-100">
                <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-20 left-10 w-72 h-72 bg-primary-300 rounded-full blur-3xl" />
                    <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent-200 rounded-full blur-3xl" />
                </div>

                <div className="container-custom relative py-16 md:py-24 lg:py-32">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        {/* Left Content */}
                        <div className="text-center lg:text-left animate-fade-in">
                            <span className="inline-block px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full text-primary-600 font-medium text-sm mb-6 shadow-soft">
                                ✨ Oferta de Temporada
                            </span>

                            <h1 className="heading-1 mb-6">
                                <span className="block text-primary-500">25% OFF</span>
                                <span className="block mt-2">en Todos los</span>
                                <span className="heading-script block mt-2">Tejidos Artesanales</span>
                            </h1>

                            <p className="text-lg text-neutral-600 mb-8 max-w-lg mx-auto lg:mx-0">
                                Descubre piezas únicas tejidas a mano con amor. Muñecos, flores y regalos
                                especiales para personas especiales.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                                <Link to="/catalogo">
                                    <Button variant="primary" size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
                                        Ver Catálogo
                                    </Button>
                                </Link>
                                <Link to="/catalogo?category=cajas-sorpresa">
                                    <Button variant="outline" size="lg">
                                        Cajas Sorpresa
                                    </Button>
                                </Link>
                            </div>
                        </div>

                        {/* Right Content - Image collage */}
                        <div className="relative hidden lg:block">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-4">
                                    <div className="bg-white rounded-3xl shadow-soft-lg overflow-hidden transform rotate-2 hover:rotate-0 transition-transform duration-300">
                                        <img
                                            src="/images/products/pinguino-tejido.png"
                                            alt="Pingüino tejido"
                                            className="w-full h-56 object-cover"
                                        />
                                    </div>
                                    <div className="bg-white rounded-3xl shadow-soft-lg overflow-hidden transform -rotate-3 hover:rotate-0 transition-transform duration-300">
                                        <img
                                            src="/images/products/girasoles-tejidos.png"
                                            alt="Girasoles tejidos"
                                            className="w-full h-44 object-cover"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-4 pt-8">
                                    <div className="bg-white rounded-3xl shadow-soft-lg overflow-hidden transform -rotate-2 hover:rotate-0 transition-transform duration-300">
                                        <img
                                            src="/images/products/caja-sorpresa-cumple.png"
                                            alt="Caja sorpresa"
                                            className="w-full h-48 object-cover"
                                        />
                                    </div>
                                    <div className="bg-primary-400 rounded-3xl p-6 text-white transform rotate-2 hover:rotate-0 transition-transform duration-300">
                                        <p className="font-script text-3xl mb-2">+500</p>
                                        <p className="text-sm opacity-90">Clientes Felices</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Categories Section */}
            <section className="section bg-white">
                <div className="container-custom">
                    <div className="text-center mb-12">
                        <h2 className="heading-2 mb-4">Nuestras Categorías</h2>
                        <p className="text-neutral-600 max-w-2xl mx-auto">
                            Explora nuestra colección de productos artesanales, cada uno creado con dedicación y los mejores materiales.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {categories.map((category) => (
                            <Link
                                key={category.name}
                                to={category.href}
                                className="group relative overflow-hidden rounded-3xl bg-cream-50 aspect-[4/5] shadow-soft hover:shadow-soft-lg transition-all duration-500"
                            >
                                <img
                                    src={category.image}
                                    alt={category.name}
                                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                                    <h3 className="text-2xl font-display font-semibold mb-2">{category.name}</h3>
                                    <p className="text-white/80 mb-4">{category.description}</p>
                                    <span className="inline-flex items-center gap-2 text-sm font-medium group-hover:gap-3 transition-all">
                                        Explorar <ArrowRight className="w-4 h-4" />
                                    </span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Products */}
            <section className="section bg-cream-50">
                <div className="container-custom">
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
                        <div>
                            <h2 className="heading-2 mb-2">Productos Destacados</h2>
                            <p className="text-neutral-600">Los favoritos de nuestros clientes</p>
                        </div>
                        <Link
                            to="/catalogo"
                            className="text-primary-600 font-medium hover:text-primary-700 flex items-center gap-2 mt-4 md:mt-0"
                        >
                            Ver todos <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>

                    {isLoading ? (
                        <div className="flex items-center justify-center py-12">
                            <Loader2 className="w-8 h-8 text-primary-500 animate-spin" />
                            <span className="ml-3 text-neutral-600">Cargando productos...</span>
                        </div>
                    ) : (
                        <div className="product-grid">
                            {featuredProducts.slice(0, 4).map((product) => (
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                    onAddToCart={handleAddToCart}
                                    onViewDetails={handleViewDetails}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* Banner Section */}
            <section className="py-16 bg-gradient-to-r from-primary-500 to-primary-600 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 left-1/4 w-64 h-64 bg-white rounded-full blur-3xl" />
                    <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-white rounded-full blur-3xl" />
                </div>

                <div className="container-custom relative text-center text-white">
                    <h2 className="font-script text-4xl md:text-5xl mb-4">¿Buscas el regalo perfecto?</h2>
                    <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                        Personaliza tu caja sorpresa con los productos que más te gusten. ¡Hacemos tu regalo único!
                    </p>
                    <Link to="/catalogo?category=cajas-sorpresa">
                        <Button variant="secondary" size="lg" rightIcon={<Gift className="w-5 h-5" />}>
                            Crear Mi Caja
                        </Button>
                    </Link>
                </div>
            </section>

            {/* Features Section */}
            <section className="section bg-white">
                <div className="container-custom">
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {features.map((feature) => (
                            <div
                                key={feature.title}
                                className="text-center p-6 rounded-2xl hover:bg-cream-50 transition-colors"
                            >
                                <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                    <feature.icon className="w-8 h-8 text-primary-500" />
                                </div>
                                <h3 className="font-display font-semibold text-lg text-neutral-800 mb-2">
                                    {feature.title}
                                </h3>
                                <p className="text-neutral-600 text-sm">
                                    {feature.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonial/About Section */}
            <section className="section bg-cream-100">
                <div className="container-custom">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div className="relative">
                            <div className="bg-white rounded-3xl shadow-soft-lg overflow-hidden">
                                <img
                                    src="/images/products/tulipanes-tejidos.png"
                                    alt="Artesana tejiendo"
                                    className="w-full h-80 lg:h-96 object-cover"
                                />
                            </div>
                            <div className="absolute -bottom-6 -right-6 bg-primary-500 text-white p-6 rounded-2xl shadow-lg hidden md:block">
                                <p className="font-script text-3xl">5+ años</p>
                                <p className="text-sm opacity-90">de experiencia</p>
                            </div>
                        </div>

                        <div>
                            <span className="heading-script text-2xl">Nuestra Historia</span>
                            <h2 className="heading-2 mt-2 mb-6">Tejidos con Amor y Tradición</h2>
                            <p className="text-neutral-600 mb-4">
                                Somos un emprendimiento familiar dedicado al arte del tejido a crochet.
                                Cada pieza que creamos lleva horas de trabajo, dedicación y sobre todo,
                                mucho amor.
                            </p>
                            <p className="text-neutral-600 mb-6">
                                Utilizamos los mejores materiales: lana premium, algodón orgánico y
                                rellenos hipoalergénicos para garantizar productos de la más alta calidad.
                            </p>
                            <Link to="/nosotros">
                                <Button variant="outline" rightIcon={<ArrowRight className="w-5 h-5" />}>
                                    Conoce Más
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

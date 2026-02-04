import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
    ShoppingCart,
    Menu,
    X,
    User,
    LogOut,
    Package,
    Heart,
    Search
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useCart } from '../../hooks/useCart';

export function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const { user, logout } = useAuth();
    const { totalItems, toggleCart } = useCart();
    const navigate = useNavigate();

    const navLinks = [
        { href: '/', label: 'Inicio' },
        { href: '/catalogo', label: 'Catálogo' },
        { href: '/catalogo?category=munecos', label: 'Muñecos' },
        { href: '/catalogo?category=flores', label: 'Flores' },
        { href: '/catalogo?category=cajas-sorpresa', label: 'Cajas Sorpresa' },
    ];

    const handleLogout = () => {
        logout();
        navigate('/');
        setIsMenuOpen(false);
    };

    return (
        <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-neutral-100">
            <div className="container-custom">
                <nav className="flex items-center justify-between h-16 md:h-20">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2">
                        <span className="font-script text-2xl md:text-3xl text-primary-500">
                            Yobana Detalle
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                to={link.href}
                                className="text-neutral-600 hover:text-primary-500 transition-colors font-medium"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    {/* Right Actions */}
                    <div className="flex items-center gap-3">
                        {/* Search Button */}
                        <button
                            onClick={() => setIsSearchOpen(!isSearchOpen)}
                            className="p-2 rounded-full hover:bg-neutral-100 transition-colors"
                            aria-label="Buscar"
                        >
                            <Search className="w-5 h-5 text-neutral-600" />
                        </button>

                        {/* Favorites */}
                        <Link
                            to="/favoritos"
                            className="hidden md:flex p-2 rounded-full hover:bg-neutral-100 transition-colors"
                            aria-label="Favoritos"
                        >
                            <Heart className="w-5 h-5 text-neutral-600" />
                        </Link>

                        {/* Cart Button */}
                        <button
                            onClick={toggleCart}
                            className="p-2 rounded-full hover:bg-neutral-100 transition-colors relative"
                            aria-label="Carrito de compras"
                        >
                            <ShoppingCart className="w-5 h-5 text-neutral-600" />
                            {totalItems > 0 && (
                                <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                                    {totalItems > 9 ? '9+' : totalItems}
                                </span>
                            )}
                        </button>

                        {/* User Menu */}
                        {user ? (
                            <div className="relative group">
                                <button className="flex items-center gap-2 p-2 rounded-full hover:bg-neutral-100 transition-colors">
                                    <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                                        <User className="w-4 h-4 text-primary-600" />
                                    </div>
                                    <span className="hidden md:block text-sm font-medium text-neutral-700">
                                        {user.fullName.split(' ')[0]}
                                    </span>
                                </button>

                                {/* Dropdown */}
                                <div className="invisible group-hover:visible opacity-0 group-hover:opacity-100 absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-lg border border-neutral-100 py-2 transition-all duration-200">
                                    <Link
                                        to="/perfil"
                                        className="flex items-center gap-3 px-4 py-2 text-neutral-700 hover:bg-neutral-50"
                                    >
                                        <User className="w-4 h-4" />
                                        Mi Perfil
                                    </Link>
                                    <Link
                                        to="/pedidos"
                                        className="flex items-center gap-3 px-4 py-2 text-neutral-700 hover:bg-neutral-50"
                                    >
                                        <Package className="w-4 h-4" />
                                        Mis Pedidos
                                    </Link>
                                    {user.role === 'admin' && (
                                        <Link
                                            to="/admin"
                                            className="flex items-center gap-3 px-4 py-2 text-neutral-700 hover:bg-neutral-50"
                                        >
                                            <Package className="w-4 h-4" />
                                            Panel Admin
                                        </Link>
                                    )}
                                    <hr className="my-2 border-neutral-100" />
                                    <button
                                        onClick={handleLogout}
                                        className="w-full flex items-center gap-3 px-4 py-2 text-red-600 hover:bg-red-50"
                                    >
                                        <LogOut className="w-4 h-4" />
                                        Cerrar Sesión
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <Link
                                to="/login"
                                className="hidden md:flex items-center gap-2 px-4 py-2 bg-primary-500 text-white rounded-xl hover:bg-primary-600 transition-colors"
                            >
                                <User className="w-4 h-4" />
                                Ingresar
                            </Link>
                        )}

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="lg:hidden p-2 rounded-full hover:bg-neutral-100 transition-colors"
                            aria-label="Menú"
                        >
                            {isMenuOpen ? (
                                <X className="w-6 h-6 text-neutral-600" />
                            ) : (
                                <Menu className="w-6 h-6 text-neutral-600" />
                            )}
                        </button>
                    </div>
                </nav>

                {/* Search Bar */}
                {isSearchOpen && (
                    <div className="pb-4 animate-slide-up">
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Buscar productos..."
                                className="input pr-10"
                                autoFocus
                            />
                            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                        </div>
                    </div>
                )}
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="lg:hidden bg-white border-t border-neutral-100 animate-slide-up">
                    <div className="container-custom py-4 space-y-2">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                to={link.href}
                                onClick={() => setIsMenuOpen(false)}
                                className="block py-3 px-4 text-neutral-700 hover:bg-neutral-50 rounded-xl transition-colors"
                            >
                                {link.label}
                            </Link>
                        ))}
                        {!user && (
                            <Link
                                to="/login"
                                onClick={() => setIsMenuOpen(false)}
                                className="block py-3 px-4 text-center bg-primary-500 text-white rounded-xl mt-4"
                            >
                                Ingresar
                            </Link>
                        )}
                    </div>
                </div>
            )}
        </header>
    );
}

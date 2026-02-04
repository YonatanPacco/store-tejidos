import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin, Heart } from 'lucide-react';

export function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-neutral-800 text-neutral-300">
            {/* Newsletter Section */}
            <div className="bg-primary-500 py-12">
                <div className="container-custom">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="text-center md:text-left">
                            <h3 className="font-script text-3xl text-white mb-2">
                                ¡Suscríbete!
                            </h3>
                            <p className="text-white/90">
                                Recibe ofertas exclusivas y novedades en tu correo
                            </p>
                        </div>
                        <form className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                            <input
                                type="email"
                                placeholder="Tu correo electrónico"
                                className="px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/40 min-w-[280px]"
                            />
                            <button
                                type="submit"
                                className="px-6 py-3 bg-white text-primary-600 font-semibold rounded-xl hover:bg-cream-100 transition-colors"
                            >
                                Suscribirme
                            </button>
                        </form>
                    </div>
                </div>
            </div>

            {/* Main Footer */}
            <div className="container-custom py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Brand */}
                    <div>
                        <h4 className="font-script text-2xl text-white mb-4">
                            Yobana Detalle
                        </h4>
                        <p className="text-neutral-400 mb-4 leading-relaxed">
                            Creamos con amor cada pieza tejida a mano. Muñecos, flores y regalos
                            únicos para personas especiales.
                        </p>
                        <div className="flex gap-3">
                            <a
                                href="#"
                                className="p-2 bg-neutral-700 rounded-full hover:bg-primary-500 transition-colors"
                                aria-label="Facebook"
                            >
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a
                                href="#"
                                className="p-2 bg-neutral-700 rounded-full hover:bg-primary-500 transition-colors"
                                aria-label="Instagram"
                            >
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a
                                href="#"
                                className="p-2 bg-neutral-700 rounded-full hover:bg-primary-500 transition-colors"
                                aria-label="Twitter"
                            >
                                <Twitter className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h5 className="font-semibold text-white mb-4">Enlaces Rápidos</h5>
                        <ul className="space-y-3">
                            <li>
                                <Link to="/catalogo" className="hover:text-primary-400 transition-colors">
                                    Catálogo
                                </Link>
                            </li>
                            <li>
                                <Link to="/catalogo?category=munecos" className="hover:text-primary-400 transition-colors">
                                    Muñecos Tejidos
                                </Link>
                            </li>
                            <li>
                                <Link to="/catalogo?category=flores" className="hover:text-primary-400 transition-colors">
                                    Flores Tejidas
                                </Link>
                            </li>
                            <li>
                                <Link to="/catalogo?category=cajas-sorpresa" className="hover:text-primary-400 transition-colors">
                                    Cajas Sorpresa
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Customer Service */}
                    <div>
                        <h5 className="font-semibold text-white mb-4">Atención al Cliente</h5>
                        <ul className="space-y-3">
                            <li>
                                <Link to="/pedidos" className="hover:text-primary-400 transition-colors">
                                    Mis Pedidos
                                </Link>
                            </li>
                            <li>
                                <Link to="/envios" className="hover:text-primary-400 transition-colors">
                                    Información de Envíos
                                </Link>
                            </li>
                            <li>
                                <Link to="/devoluciones" className="hover:text-primary-400 transition-colors">
                                    Devoluciones
                                </Link>
                            </li>
                            <li>
                                <Link to="/faq" className="hover:text-primary-400 transition-colors">
                                    Preguntas Frecuentes
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h5 className="font-semibold text-white mb-4">Contáctanos</h5>
                        <ul className="space-y-3">
                            <li className="flex items-center gap-3">
                                <Phone className="w-4 h-4 text-primary-400" />
                                <span>+51 999 888 777</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="w-4 h-4 text-primary-400" />
                                <a href="mailto:hola@tejidosartesanales.pe" className="hover:text-primary-400 transition-colors">
                                    hola@tejidosartesanales.pe
                                </a>
                            </li>
                            <li className="flex items-start gap-3">
                                <MapPin className="w-4 h-4 text-primary-400 mt-1" />
                                <span>Lima, Perú</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-neutral-700">
                <div className="container-custom py-6">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-neutral-400">
                        <p>
                            © {currentYear} Yobana Detalle. Todos los derechos reservados.
                        </p>
                        <p className="flex items-center gap-1">
                            Hecho con <Heart className="w-4 h-4 text-primary-500 fill-primary-500" /> en Perú
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}

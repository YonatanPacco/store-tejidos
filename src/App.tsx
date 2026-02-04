import { Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { AuthProvider } from './hooks/useAuth';
import { CartProvider } from './hooks/useCart';
import { Home, Catalog, ProductDetail, Login, Register, Checkout } from './pages';

function App() {
    return (
        <AuthProvider>
            <CartProvider>
                <Routes>
                    {/* Auth pages (no layout) */}
                    <Route path="/login" element={<Login />} />
                    <Route path="/registro" element={<Register />} />

                    {/* Main pages with layout */}
                    <Route element={<LayoutWrapper />}>
                        <Route path="/" element={<Home />} />
                        <Route path="/catalogo" element={<Catalog />} />
                        <Route path="/producto/:id" element={<ProductDetail />} />
                        <Route path="/checkout" element={<Checkout />} />

                        {/* Placeholder routes */}
                        <Route path="/favoritos" element={<ComingSoon title="Favoritos" />} />
                        <Route path="/perfil" element={<ComingSoon title="Mi Perfil" />} />
                        <Route path="/pedidos" element={<ComingSoon title="Mis Pedidos" />} />
                        <Route path="/admin/*" element={<ComingSoon title="Panel Administrativo" />} />
                        <Route path="/nosotros" element={<ComingSoon title="Sobre Nosotros" />} />
                        <Route path="/envios" element={<ComingSoon title="Información de Envíos" />} />
                        <Route path="/devoluciones" element={<ComingSoon title="Devoluciones" />} />
                        <Route path="/faq" element={<ComingSoon title="Preguntas Frecuentes" />} />
                        <Route path="/terminos" element={<ComingSoon title="Términos y Condiciones" />} />
                        <Route path="/privacidad" element={<ComingSoon title="Política de Privacidad" />} />
                        <Route path="/recuperar-contrasena" element={<ComingSoon title="Recuperar Contraseña" />} />
                    </Route>

                    {/* 404 */}
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </CartProvider>
        </AuthProvider>
    );
}

// Layout wrapper for routes
import { Outlet } from 'react-router-dom';

function LayoutWrapper() {
    return (
        <Layout>
            <Outlet />
        </Layout>
    );
}

// Coming Soon placeholder
function ComingSoon({ title }: { title: string }) {
    return (
        <div className="min-h-[60vh] flex items-center justify-center">
            <div className="text-center">
                <h1 className="heading-2 mb-4">{title}</h1>
                <p className="text-neutral-600 mb-6">Esta página estará disponible próximamente.</p>
                <a href="/" className="text-primary-600 hover:text-primary-700 font-medium">
                    ← Volver al inicio
                </a>
            </div>
        </div>
    );
}

// 404 Page
function NotFound() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-cream-50">
            <div className="text-center">
                <h1 className="text-6xl font-bold text-primary-500 mb-4">404</h1>
                <h2 className="heading-3 mb-4">Página no encontrada</h2>
                <p className="text-neutral-600 mb-6">La página que buscas no existe.</p>
                <a href="/" className="btn btn-primary">
                    Volver al inicio
                </a>
            </div>
        </div>
    );
}

export default App;

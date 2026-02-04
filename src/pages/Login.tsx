import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useAuth } from '../hooks/useAuth';

export function Login() {
    const navigate = useNavigate();
    const { login, isLoading } = useAuth();

    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [generalError, setGeneralError] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        // Clear error when typing
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
        setGeneralError('');
    };

    const validate = () => {
        const newErrors: Record<string, string> = {};

        if (!formData.email) {
            newErrors.email = 'El correo es requerido';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Correo electrónico inválido';
        }

        if (!formData.password) {
            newErrors.password = 'La contraseña es requerida';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validate()) return;

        try {
            await login(formData);
            navigate('/');
        } catch (error) {
            setGeneralError(error instanceof Error ? error.message : 'Error al iniciar sesión');
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-primary-50 via-cream-100 to-primary-100 flex items-center justify-center py-12 px-4">
            <div className="w-full max-w-md">
                {/* Card */}
                <div className="bg-white rounded-3xl shadow-soft-lg p-8">
                    {/* Header */}
                    <div className="text-center mb-8">
                        <Link to="/" className="inline-block mb-6">
                            <span className="font-script text-3xl text-primary-500">
                                Yobana Detalle
                            </span>
                        </Link>
                        <h1 className="heading-3 mb-2">¡Bienvenido de vuelta!</h1>
                        <p className="text-neutral-600">
                            Ingresa a tu cuenta para continuar
                        </p>
                    </div>

                    {/* Demo Credentials */}
                    <div className="bg-cream-50 rounded-xl p-4 mb-6">
                        <p className="text-sm text-neutral-600 mb-2">
                            <strong>Credenciales de prueba:</strong>
                        </p>
                        <p className="text-xs text-neutral-500">
                            Admin: admin@tejidos.com / Admin123!<br />
                            Cliente: cliente@tejidos.com / Cliente123!
                        </p>
                    </div>

                    {/* Error Message */}
                    {generalError && (
                        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl mb-6">
                            {generalError}
                        </div>
                    )}

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <Input
                            label="Correo electrónico"
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="tu@correo.com"
                            error={errors.email}
                        />

                        <Input
                            label="Contraseña"
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="••••••••"
                            error={errors.password}
                        />

                        <div className="flex items-center justify-between">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input type="checkbox" className="w-4 h-4 rounded border-neutral-300 text-primary-500 focus:ring-primary-400" />
                                <span className="text-sm text-neutral-600">Recordarme</span>
                            </label>
                            <Link to="/recuperar-contrasena" className="text-sm text-primary-600 hover:text-primary-700">
                                ¿Olvidaste tu contraseña?
                            </Link>
                        </div>

                        <Button
                            type="submit"
                            variant="primary"
                            size="lg"
                            className="w-full"
                            isLoading={isLoading}
                        >
                            Iniciar Sesión
                        </Button>
                    </form>

                    {/* Divider */}
                    <div className="flex items-center gap-4 my-6">
                        <div className="flex-1 h-px bg-neutral-200" />
                        <span className="text-neutral-400 text-sm">o</span>
                        <div className="flex-1 h-px bg-neutral-200" />
                    </div>

                    {/* Register Link */}
                    <p className="text-center text-neutral-600">
                        ¿No tienes cuenta?{' '}
                        <Link to="/registro" className="text-primary-600 font-medium hover:text-primary-700">
                            Regístrate aquí
                        </Link>
                    </p>
                </div>

                {/* Back to Home */}
                <p className="text-center mt-6">
                    <Link to="/" className="text-neutral-600 hover:text-primary-600 transition-colors">
                        ← Volver al inicio
                    </Link>
                </p>
            </div>
        </div>
    );
}

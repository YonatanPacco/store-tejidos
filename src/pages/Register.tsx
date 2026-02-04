import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useAuth } from '../hooks/useAuth';

export function Register() {
    const navigate = useNavigate();
    const { register, isLoading } = useAuth();

    const [formData, setFormData] = useState({
        email: '',
        password: '',
        confirmPassword: '',
        fullName: '',
        phone: '',
    });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [generalError, setGeneralError] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
        setGeneralError('');
    };

    const validate = () => {
        const newErrors: Record<string, string> = {};

        if (!formData.fullName.trim()) {
            newErrors.fullName = 'El nombre es requerido';
        }

        if (!formData.email) {
            newErrors.email = 'El correo es requerido';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Correo electrónico inválido';
        }

        if (!formData.password) {
            newErrors.password = 'La contraseña es requerida';
        } else if (formData.password.length < 8) {
            newErrors.password = 'Mínimo 8 caracteres';
        } else if (!/[A-Z]/.test(formData.password)) {
            newErrors.password = 'Debe incluir al menos una mayúscula';
        } else if (!/[0-9]/.test(formData.password)) {
            newErrors.password = 'Debe incluir al menos un número';
        }

        if (!formData.confirmPassword) {
            newErrors.confirmPassword = 'Confirma tu contraseña';
        } else if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Las contraseñas no coinciden';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validate()) return;

        try {
            await register(formData);
            navigate('/');
        } catch (error) {
            setGeneralError(error instanceof Error ? error.message : 'Error al registrar');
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
                        <h1 className="heading-3 mb-2">Crear Cuenta</h1>
                        <p className="text-neutral-600">
                            Únete a nuestra comunidad de tejidos artesanales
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
                            label="Nombre completo"
                            type="text"
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleChange}
                            placeholder="María García"
                            error={errors.fullName}
                        />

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
                            label="Teléfono (opcional)"
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="999 888 777"
                            error={errors.phone}
                        />

                        <Input
                            label="Contraseña"
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="••••••••"
                            error={errors.password}
                            helperText="Mínimo 8 caracteres, una mayúscula y un número"
                        />

                        <Input
                            label="Confirmar contraseña"
                            type="password"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            placeholder="••••••••"
                            error={errors.confirmPassword}
                        />

                        <label className="flex items-start gap-2 cursor-pointer">
                            <input
                                type="checkbox"
                                required
                                className="mt-1 w-4 h-4 rounded border-neutral-300 text-primary-500 focus:ring-primary-400"
                            />
                            <span className="text-sm text-neutral-600">
                                Acepto los{' '}
                                <Link to="/terminos" className="text-primary-600 hover:underline">
                                    términos y condiciones
                                </Link>{' '}
                                y la{' '}
                                <Link to="/privacidad" className="text-primary-600 hover:underline">
                                    política de privacidad
                                </Link>
                            </span>
                        </label>

                        <Button
                            type="submit"
                            variant="primary"
                            size="lg"
                            className="w-full"
                            isLoading={isLoading}
                        >
                            Crear Cuenta
                        </Button>
                    </form>

                    {/* Divider */}
                    <div className="flex items-center gap-4 my-6">
                        <div className="flex-1 h-px bg-neutral-200" />
                        <span className="text-neutral-400 text-sm">o</span>
                        <div className="flex-1 h-px bg-neutral-200" />
                    </div>

                    {/* Login Link */}
                    <p className="text-center text-neutral-600">
                        ¿Ya tienes cuenta?{' '}
                        <Link to="/login" className="text-primary-600 font-medium hover:text-primary-700">
                            Inicia sesión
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

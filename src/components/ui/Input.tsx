import { InputHTMLAttributes, forwardRef, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    helperText?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
    ({ label, error, helperText, type = 'text', className = '', id, ...props }, ref) => {
        const [showPassword, setShowPassword] = useState(false);
        const isPassword = type === 'password';
        const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');

        const baseInputStyles = `
      w-full px-4 py-3 rounded-xl border bg-white text-neutral-800 
      placeholder-neutral-400 transition-all duration-300
      focus:outline-none focus:ring-2 focus:border-transparent
    `;

        const stateStyles = error
            ? 'border-red-400 focus:ring-red-400'
            : 'border-neutral-200 focus:ring-primary-400';

        return (
            <div className={`w-full ${className}`}>
                {label && (
                    <label htmlFor={inputId} className="block text-sm font-medium text-neutral-700 mb-2">
                        {label}
                    </label>
                )}

                <div className="relative">
                    <input
                        ref={ref}
                        id={inputId}
                        type={isPassword && showPassword ? 'text' : type}
                        className={`${baseInputStyles} ${stateStyles} ${isPassword ? 'pr-12' : ''}`}
                        {...props}
                    />

                    {isPassword && (
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 transition-colors"
                            tabIndex={-1}
                        >
                            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                    )}
                </div>

                {error && (
                    <p className="mt-1.5 text-sm text-red-500">{error}</p>
                )}

                {helperText && !error && (
                    <p className="mt-1.5 text-sm text-neutral-500">{helperText}</p>
                )}
            </div>
        );
    }
);

Input.displayName = 'Input';

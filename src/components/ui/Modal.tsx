import { ReactNode } from 'react';
import { X } from 'lucide-react';

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title?: string;
    children: ReactNode;
    size?: 'sm' | 'md' | 'lg' | 'xl';
}

const sizeStyles = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
};

export function Modal({ isOpen, onClose, title, children, size = 'md' }: ModalProps) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto">
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-black/40 backdrop-blur-sm animate-fade-in"
                onClick={onClose}
            />

            {/* Modal container */}
            <div className="flex min-h-full items-center justify-center p-4">
                <div
                    className={`relative w-full ${sizeStyles[size]} bg-white rounded-2xl shadow-xl animate-slide-up`}
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Header */}
                    {title && (
                        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-100">
                            <h2 className="text-xl font-display font-semibold text-neutral-800">
                                {title}
                            </h2>
                            <button
                                onClick={onClose}
                                className="p-2 rounded-full hover:bg-neutral-100 transition-colors"
                                aria-label="Cerrar"
                            >
                                <X className="w-5 h-5 text-neutral-500" />
                            </button>
                        </div>
                    )}

                    {/* Content */}
                    <div className={`${title ? '' : 'pt-6'}`}>
                        {!title && (
                            <button
                                onClick={onClose}
                                className="absolute top-4 right-4 p-2 rounded-full hover:bg-neutral-100 transition-colors z-10"
                                aria-label="Cerrar"
                            >
                                <X className="w-5 h-5 text-neutral-500" />
                            </button>
                        )}
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
}

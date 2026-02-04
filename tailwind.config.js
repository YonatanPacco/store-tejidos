/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                // Primary palette - soft pinks
                primary: {
                    50: '#FFF5F7',
                    100: '#FFE4E9',
                    200: '#FECDD6',
                    300: '#FDA4B8',
                    400: '#FB7193',
                    500: '#E8A4B8',  // Main pink from design
                    600: '#C47B8F',
                    700: '#A35269',
                    800: '#7C3A4E',
                    900: '#5A2A3A',
                },
                // Secondary - warm cream
                cream: {
                    50: '#FFFAF5',
                    100: '#FFF5EE',  // Main cream from design
                    200: '#FFECD9',
                    300: '#FFE0C5',
                    400: '#FFD4B0',
                    500: '#F5C4A1',
                },
                // Accent - muted coral
                accent: {
                    50: '#FEF2F0',
                    100: '#FCE1DD',
                    200: '#F9C3BA',
                    300: '#F5A598',
                    400: '#E89186',
                    500: '#D97B70',
                    600: '#C4635A',
                },
                // Neutral - warm grays
                neutral: {
                    50: '#FAF9F7',
                    100: '#F3F1EE',
                    200: '#E8E5E1',
                    300: '#D1CCC5',
                    400: '#A8A198',
                    500: '#7A746A',
                    600: '#5C564E',
                    700: '#423E38',
                    800: '#2A2723',
                    900: '#1A1816',
                },
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                display: ['Outfit', 'system-ui', 'sans-serif'],
                script: ['Dancing Script', 'cursive'],
            },
            borderRadius: {
                'xl': '1rem',
                '2xl': '1.5rem',
                '3xl': '2rem',
            },
            boxShadow: {
                'soft': '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)',
                'soft-lg': '0 10px 40px -10px rgba(0, 0, 0, 0.1)',
                'glow': '0 0 20px rgba(232, 164, 184, 0.3)',
            },
            animation: {
                'fade-in': 'fadeIn 0.5s ease-out',
                'slide-up': 'slideUp 0.5s ease-out',
                'slide-in-right': 'slideInRight 0.3s ease-out',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideUp: {
                    '0%': { opacity: '0', transform: 'translateY(20px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                slideInRight: {
                    '0%': { opacity: '0', transform: 'translateX(100%)' },
                    '100%': { opacity: '1', transform: 'translateX(0)' },
                },
            },
        },
    },
    plugins: [],
}

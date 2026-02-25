export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                medical: {
                    blue: {
                        50: '#f0f7ff',
                        100: '#e0efff',
                        200: '#b9ddff',
                        300: '#7cc4ff',
                        400: '#36a8ff',
                        500: '#0088ff',
                        600: '#006fd6',
                        700: '#0057ad',
                    },
                    lavender: {
                        50: '#f9f7ff',
                        100: '#f3efff',
                        200: '#e6ddff',
                        300: '#d4c5ff',
                        400: '#bfa8ff',
                        500: '#a78bfa',
                        600: '#8b5cf6',
                    },
                    green: {
                        50: '#ecfdf5',
                        100: '#d1fae5',
                        400: '#34d399',
                        500: '#10b981',
                        600: '#059669',
                    },
                    yellow: {
                        50: '#fffbeb',
                        100: '#fef3c7',
                        400: '#fbbf24',
                        500: '#f59e0b',
                    },
                    red: {
                        50: '#fef2f2',
                        100: '#fee2e2',
                        400: '#f87171',
                        500: '#ef4444',
                        600: '#dc2626',
                    },
                },
            },
            borderRadius: {
                '3xl': '24px',
                '4xl': '32px',
                '5xl': '40px',
            },
            backdropBlur: {
                xs: '2px',
            },
            boxShadow: {
                'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.15)',
                'glass-hover': '0 8px 32px 0 rgba(31, 38, 135, 0.25)',
                'soft': '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)',
                'glow': '0 0 20px rgba(167, 139, 250, 0.3)',
                'glow-green': '0 0 20px rgba(16, 185, 129, 0.3)',
                'glow-red': '0 0 20px rgba(239, 68, 68, 0.3)',
            },
            animation: {
                'float': 'float 6s ease-in-out infinite',
                'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'heartbeat': 'heartbeat 1.5s ease-in-out infinite',
                'slide-up': 'slideUp 0.5s ease-out',
                'fade-in': 'fadeIn 0.6s ease-out',
                'scale-in': 'scaleIn 0.3s ease-out',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-20px)' },
                },
                heartbeat: {
                    '0%, 100%': { transform: 'scale(1)' },
                    '25%': { transform: 'scale(1.1)' },
                    '50%': { transform: 'scale(1)' },
                },
                slideUp: {
                    '0%': { transform: 'translateY(20px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                scaleIn: {
                    '0%': { transform: 'scale(0.95)', opacity: '0' },
                    '100%': { transform: 'scale(1)', opacity: '1' },
                },
            },
        },
    },
    plugins: [],
}

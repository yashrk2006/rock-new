/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                "primary": "#2b3d4f",
                "primary-light": "#3d5266",
                "primary-dark": "#1a2530",
                "secondary": "#f39c12", // Orange for CTA
                "background-light": "#f6f7f7",
                "background-dark": "#16191c",
                "risk-low": "#27ae60",
                "risk-mod": "#f1c40f",
                "risk-high": "#e74c3c",
                "status-safe": "#10B981",
                "status-warning": "#F59E0B",
                "status-critical": "#EF4444",
                "status-orange": "#F97316",
                "status-green": "#22C55E",
                "status-red": "#EF4444",
                // Alert colors from temp_sensors_3
                "alert-critical": "#c0392b",
                "alert-warning": "#f39c12",
                "alert-success": "#27ae60",
            },
            fontFamily: {
                "display": ["Inter", "sans-serif"]
            },
            borderRadius: {
                "DEFAULT": "0.125rem",
                "lg": "0.25rem",
                "xl": "0.5rem",
                "full": "0.75rem"
            },
            animation: {
                'fade-in-up': 'fadeInUp 0.5s ease-out',
            },
            keyframes: {
                fadeInUp: {
                    '0%': { opacity: '0', transform: 'translateY(10px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
            },
        },
    },
    plugins: [],
}

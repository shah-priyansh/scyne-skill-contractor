/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx,vue}",
        "./app/**/*.{js,ts,jsx,tsx}",
        "./pages/**/*.{js,ts,jsx,tsx}",
        "./components/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                light: "#7C7C7C",
                dark: "#292929",
                "light-300": "#F4F6FA",
                primary: "#16A34A",
                "primary-light": "#DCFCE7",
                "border-light": "#DCDCDC",
            },
            keyframes: {
                "fade-zoom-in": {
                    "0%":   { opacity: "0", transform: "scale(0.95)" },
                    "100%": { opacity: "1", transform: "scale(1)" },
                },
            },
            animation: {
                "fade-zoom-in": "fade-zoom-in 0.5s ease-out forwards",
            },
        },
    },
    plugins: [],
}

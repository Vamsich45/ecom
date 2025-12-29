/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#2563eb", // Example premium blue
                secondary: "#1e293b",
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'], // We'll add Inter font link later
            }
        },
    },
    plugins: [],
}

import type { Config } from "tailwindcss";
const config: Config = {
  darkMode: ["class"], content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: { colors: { gold: "#F5C400", brazil: "#1E8E3E", ink: "#0B0B0B" }, fontFamily: { display: ["var(--font-space)", "sans-serif"], body: ["var(--font-manrope)", "sans-serif"] }, boxShadow: { neon: "0 0 45px rgba(245,196,0,.23)", green: "0 0 50px rgba(30,142,62,.22)" } } }, plugins: []
}; export default config;

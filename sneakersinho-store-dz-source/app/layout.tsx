import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Sneakersinho Store DZ | Joga Bonito", description: "High quality sneakers available in Algeria." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="fr" className="scroll-smooth"><body>{children}</body></html>; }

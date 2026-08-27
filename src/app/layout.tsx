import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "RecetarioChef - Descubre y comparte recetas",
  description: "Aplicación de recetas creada con Next.js y Supabase",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body className="bg-gray-50">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
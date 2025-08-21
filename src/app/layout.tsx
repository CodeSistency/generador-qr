import type { Metadata } from "next";
import { ThemeProvider } from "../context/ThemeContext";
import "./globals.css";

export const metadata: Metadata = {
  title: "Generador QR - Crea códigos QR personalizados",
  description: "Genera códigos QR personalizados para texto, URLs, teléfonos, emails, WiFi y más. Descarga en PNG, SVG y comparte fácilmente.",
  keywords: "generador QR, código QR, QR personalizado, descargar QR, crear QR",
  authors: [{ name: "Generador QR" }],
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

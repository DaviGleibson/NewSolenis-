import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Solenis - Sistema de Gestão para Eventos",
  description: "Sistema completo para empresas de cerimonial e eventos",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen bg-white font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
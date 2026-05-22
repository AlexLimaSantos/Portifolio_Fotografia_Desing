import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: siteConfig.name,
  description: "Transformando momentos em memórias através da Fotografia.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html 
      lang="pt-BR" 
      // Injetando as variáveis de cor dinamicamente na raiz do documento
      style={{
        '--theme-primary': siteConfig.colors.primary,
        '--theme-secondary': siteConfig.colors.secondary,
        '--theme-accent': siteConfig.colors.accent,
      } as React.CSSProperties}
    >
      <body className="font-sans bg-neutral-50 text-neutral-900 flex flex-col min-h-screen">
        <Navbar />
        
        <main className="flex-grow">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
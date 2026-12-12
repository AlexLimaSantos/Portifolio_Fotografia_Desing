"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";
import { Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  const pathname = usePathname();
  const currentYear = new Date().getFullYear();

  if (pathname.startsWith("/admin")) return null;

  return (
    <footer className="bg-neutral-950 text-neutral-300 py-12 border-t border-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          
          <div>
            <h3 className="text-xl font-bold text-white mb-4 tracking-tight">
              {siteConfig.name}
            </h3>
            <p className="text-sm text-neutral-400 leading-relaxed max-w-sm">
              Eternizando moments únicos e construindo identidades visuais memoráveis através da lente e do design.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6 uppercase text-xs tracking-wider">Navegação</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/" className="hover:text-accent transition-colors duration-200">Início</Link></li>
              <li><Link href="/servicos" className="hover:text-accent transition-colors duration-200">Serviços</Link></li>
              <li><Link href="/portfolio/fotografia" className="hover:text-accent transition-colors duration-200">Portfólio de Fotografia</Link></li>
              <li><Link href="/portfolio/design" className="hover:text-accent transition-colors duration-200">Identidade Visual</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6 uppercase text-xs tracking-wider">Contato</h4>
            <ul className="space-y-4 text-sm text-neutral-400">
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-accent" />
                <span>contato@seuemail.com.br</span>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-accent" />
                <span>Atendimento em Salvador, BA e região</span>
              </li>
              <li className="flex items-center gap-3 mt-6">
                <a 
                  href={`https://wa.me/${siteConfig.whatsapp}`}
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-neutral-900 hover:bg-accent hover:text-white transition-all duration-300 shadow-sm"
                  aria-label="WhatsApp"
                >
                  <Phone className="w-4 h-4" />
                </a>
                <a 
                  href={siteConfig.links?.instagram || "#"} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-neutral-900 hover:bg-accent hover:text-white transition-all duration-300 shadow-sm"
                  aria-label="Instagram"
                >
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    width="16" 
                    height="16" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                  </svg>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-neutral-900 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <p>&copy; {currentYear} {siteConfig.name}. Todos os direitos reservados.</p>
          <p>Desenvolvido por <span className="text-neutral-400 font-medium">Álex</span></p>
        </div>
      </div>
    </footer>
  );
}
"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const portfolioSamples = [
  { id: 1, src: "/images/portfolio/1.jpg", alt: "Ensaio Casal na Praia", category: "Casal" },
  { id: 2, src: "/images/portfolio/2.jpg", alt: "Identidade Visual Cafeteria", category: "Design" },
  { id: 3, src: "/images/portfolio/3.jpg", alt: "Casamento no Campo", category: "Casamento" },
  { id: 4, src: "/images/portfolio/4.jpg", alt: "Design de Embalagem", category: "Design" },
  { id: 5, src: "/images/portfolio/5.jpg", alt: "Retrato Corporativo", category: "Retrato" },
  { id: 6, src: "/images/portfolio/6.jpg", alt: "Pré-Wedding Urbano", category: "Pré-Wedding" },
];

export function FeaturedPortfolio() {
  return (
    <section className="py-24 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4 tracking-tight">
            Trabalhos em Destaque
          </h2>
          <p className="text-neutral-600 max-w-2xl mx-auto text-lg">
            Um pequeno recorte das histórias que já contei e das marcas que ajudei a construir.
          </p>
        </motion.div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {portfolioSamples.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="break-inside-avoid relative group overflow-hidden rounded-2xl bg-neutral-200 cursor-pointer shadow-sm hover:shadow-md transition-all duration-300"
            >
              <Image
                src={item.src}
                alt={item.alt}
                width={800}
                height={1200}
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-accent text-sm font-bold tracking-wider uppercase mb-1">
                  {item.category}
                </span>
                <h3 className="text-white text-xl font-medium leading-tight">
                  {item.alt}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <Link 
            href="/portfolio/fotografia"
            className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-secondary bg-primary rounded-xl hover:bg-accent hover:text-white transition-all duration-300 shadow-md hover:shadow-xl transform hover:-translate-y-0.5"
          >
            Ver Portfólio Completo
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
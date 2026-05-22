"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { useRef } from "react";

export function Hero() {
  const ref = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Ajustado os valores para um efeito parallax mais sutil e elegante
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section 
      ref={ref} 
      className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-neutral-950"
    >
      {/* Background com Parallax corrigido usando o componente Image do Next.js */}
      <motion.div
        style={{ y: backgroundY }}
        className="absolute inset-0 z-0 w-full h-full"
      >
        <Image
          src="/images/cover.jpg"
          alt="Imagem de Fundo"
          fill
          sizes="100vw"
          className="object-cover opacity-40"
          priority
        />
        {/* Camada de Gradiente por cima da imagem para garantir contraste dos textos */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-neutral-50 z-10" />
      </motion.div>

      {/* Conteúdo Central */}
      <motion.div
        style={{ y: textY, opacity }}
        className="relative z-20 flex flex-col items-center text-center px-4 max-w-3xl mx-auto mt-20"
      >
        {/* Foto de Perfil */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative w-[144px] h-[144px] md:w-[192px] md:h-[192px] rounded-full overflow-hidden border-4 border-white shadow-2xl mb-6"
        >
          <Image
            src={siteConfig.images.profile}
            alt={siteConfig.name}
            fill
            sizes="(max-width: 768px) 144px, 192px"
            className="object-cover"
            priority
          />
        </motion.div>

        {/* Textos com sombras reforçadas para leitura sobre qualquer imagem */}
        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-2 drop-shadow-[0_4px_4px_rgba(0,0,0,0.6)]"
        >
          {siteConfig.name}
        </motion.h1>

        <motion.h2
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-xl md:text-2xl font-light text-neutral-200 mb-6 tracking-wide drop-shadow-[0_2px_2px_rgba(0,0,0,0.6)]"
        >
          Transformando momentos em memórias através da Fotografia
        </motion.h2>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-base md:text-lg text-neutral-200 leading-relaxed max-w-2xl drop-shadow-[0_2px_2px_rgba(0,0,0,0.6)]"
        >
          Fotografia é sobre contar histórias sem dizer uma palavra. Apenas com o olhar de dentro para fora podemos capturar momentos que não terão replay, mas terão memórias eternizadas em fotos.
        </motion.p>
      </motion.div>
    </section>
  );
}
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { siteConfig } from "@/config/site";
import { CheckCircle, MessageSquare, X } from "lucide-react";

const services = [
  {
    id: "1",
    title: "Ensaios Fotográficos",
    formType: "ensaio",
    description: "Sessões externas direcionadas de forma leve e natural, capturando a essência real.",
    features: ["Locação a combinar", "Fotos em alta resolução", "Direção de poses"],
  },
  {
    id: "2",
    title: "Cobertura de Eventos",
    formType: "evento",
    description: "Fotografia documental de toda a celebração, eternizando os momentos mais importantes.",
    features: ["Casamentos, aniversários e mais", "Entrega online protegida", "Making of (opcional)"],
  },
  {
    id: "3",
    title: "Identidade Visual & Design",
    formType: "design",
    description: "Criação de marcas completas para destacar e elevar o nível do seu negócio.",
    features: ["Logotipo e Paleta", "Formatos prontos para web", "Suporte pós-entrega"],
  },
];

export function Services() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<any>(null);
  
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState(""); 
  const [eventType, setEventType] = useState("");
  const [essayType, setEssayType] = useState(""); 

  const openModal = (service: any) => {
    setSelectedService(service);
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    setName(""); setDate(""); setWhatsapp(""); setEmail("");
    setMessage(""); setEventType(""); setEssayType("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let textMessage = "";

    if (selectedService.formType === "ensaio") {
      textMessage = `Olá! Gostaria de orçamento para um *Ensaio*.\n\n*Nome:* ${name}\n*E-mail:* ${email}\n*WhatsApp:* ${whatsapp}\n*Data:* ${date || 'Não definida'}\n*Tipo de Ensaio:* ${essayType}\n*Observação:* ${message}`;
    } 
    else if (selectedService.formType === "evento") {
      textMessage = `Olá! Gostaria de orçamento para *Cobertura de Evento*.\n\n*Nome:* ${name}\n*WhatsApp:* ${whatsapp}\n*Data:* ${date || 'Não definida'}\n*Tipo do Evento:* ${eventType}\n*Informações:* ${message || 'Nenhuma'}`;
    } 
    else {
      textMessage = `Olá! Gostaria de orçamento para *Identidade Visual/Design*.\n\n*Nome:* ${name}\n*E-mail:* ${email}\n*WhatsApp:* ${whatsapp}\n*Detalhes:* ${message || 'Sem detalhes'}`;
    }

    const encodedMessage = encodeURIComponent(textMessage);
    const whatsappUrl = `https://wa.me/${siteConfig.whatsapp}?text={encodedMessage}`;
    window.open(whatsappUrl, "_blank");
    closeModal();
  };

  return (
    <section id="servicos" className="py-24 bg-neutral-100 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4 tracking-tight">
            Serviços & Soluções
          </h2>
          <p className="text-neutral-600 max-w-2xl mx-auto text-lg">
            Pacotes pensados sob medida para eternizar momentos ou elevar o nível visual do seu negócio.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between border border-neutral-200/60"
            >
              <div>
                <h3 className="text-2xl font-bold text-neutral-900 mb-4">{service.title}</h3>
                <p className="text-neutral-600 mb-6 leading-relaxed">{service.description}</p>
                <ul className="space-y-3 mb-8">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-neutral-700 text-sm">
                      <CheckCircle className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => openModal(service)}
                className="w-full py-3 px-4 bg-primary hover:bg-accent text-secondary hover:text-white font-medium rounded-xl transition-all duration-200 flex items-center justify-center gap-2 shadow-sm"
              >
                <MessageSquare className="w-4 h-4" />
                Solicitar Orçamento
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeModal}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm overflow-y-auto"
            />

            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="relative bg-white w-full max-w-md rounded-2xl p-6 shadow-2xl z-10 border border-neutral-100 max-h-[90vh] overflow-y-auto custom-scrollbar"
            >
              <button 
                onClick={closeModal}
                className="absolute top-4 right-4 p-2 text-neutral-400 hover:text-accent transition-colors bg-neutral-100 rounded-full"
              >
                <X className="w-5 h-5" />
              </button>

              <h3 className="text-2xl font-bold text-neutral-900 mb-6 border-b pb-4">
                {selectedService?.title}
              </h3>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-neutral-800 mb-1">Nome *</label>
                  <input type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Coloque seu nome aqui" className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent focus:outline-none transition-all" />
                </div>

                {selectedService?.formType === "ensaio" && (
                  <>
                    <div>
                      <label className="block text-sm font-semibold text-neutral-800 mb-1">Data</label>
                      <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent focus:outline-none transition-all" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-neutral-800 mb-1">E-mail *</label>
                      <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Coloque seu e-mail aqui" className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent focus:outline-none transition-all" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-neutral-800 mb-1">Observação Importante *</label>
                      <textarea required rows={2} value={message} onChange={(e) => setMessage(e.target.value)} className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent focus:outline-none resize-none transition-all" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-neutral-800 mb-2">Escolha seu ensaio *</label>
                      <div className="space-y-2">
                        {['Gestante', 'Casal', 'Individual', 'Outros'].map((op) => (
                          <label key={op} className="flex items-center gap-2 cursor-pointer text-sm text-neutral-700">
                            <input type="radio" name="essay" value={op} required onChange={(e) => setEssayType(e.target.value)} className="text-accent focus:ring-accent" />
                            {op}
                          </label>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-neutral-800 mb-1">WhatsApp</label>
                      <input type="text" value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent focus:outline-none transition-all" />
                    </div>
                  </>
                )}

                {selectedService?.formType === "evento" && (
                  <>
                    <div>
                      <label className="block text-sm font-semibold text-neutral-800 mb-1">Data</label>
                      <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent focus:outline-none transition-all" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-neutral-800 mb-1">WhatsApp</label>
                      <input type="text" value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent focus:outline-none transition-all" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-neutral-800 mb-1">Tipo do evento *</label>
                      <input type="text" required value={eventType} onChange={(e) => setEventType(e.target.value)} className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent focus:outline-none transition-all" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-neutral-800 mb-1">Informações Importantes</label>
                      <textarea rows={2} value={message} onChange={(e) => setMessage(e.target.value)} className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent focus:outline-none resize-none transition-all" />
                    </div>
                  </>
                )}

                {selectedService?.formType === "design" && (
                  <>
                    <div>
                      <label className="block text-sm font-semibold text-neutral-800 mb-1">E-mail *</label>
                      <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Coloque seu e-mail aqui" className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent focus:outline-none transition-all" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-neutral-800 mb-1">WhatsApp</label>
                      <input type="text" value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent focus:outline-none transition-all" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-neutral-800 mb-1">Detalhes do Projeto</label>
                      <textarea rows={3} value={message} onChange={(e) => setMessage(e.target.value)} className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent focus:outline-none resize-none transition-all" />
                    </div>
                  </>
                )}

                <button
                  type="submit"
                  className="w-full mt-6 py-3 bg-accent hover:bg-opacity-90 text-white font-bold tracking-wide rounded-lg transition-all shadow-md uppercase text-sm"
                >
                  Enviar
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
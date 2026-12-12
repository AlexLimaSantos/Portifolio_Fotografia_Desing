import { useState } from "react";
import { motion } from "framer-motion";
import { Save, Globe, Phone, Mail, Palette, Shield } from "lucide-react";

export function SettingsManager() {
    const [isSaving, setIsSaving] = useState(false);

    // Estados dos formulários de configuração
    const [siteSettings, setSiteSettings] = useState({
        siteName: "Roseane Fotografias",
        description: "Capturando a essência de cada momento através de fotografia e design autênticos.",
        whatsapp: "5571999999999",
        email: "contato@roseanefotografias.com",
        instagram: "roseane.fotografias"
    });

    const [themeSettings, setThemeSettings] = useState({
        primary: "#171717", // bg-neutral-900 equivalente
        accent: "#f97316"   // orange-500 equivalente
    });

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSaving(true);
        setTimeout(() => {
            setIsSaving(false);
            alert("Configurações atualizadas com sucesso!");
        }, 1000);
    };

    const InstagramIcon = ({ size = 24, className = "" }) => (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
        >
            <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
            <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
    );

    return (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl space-y-8">

            <div className="flex justify-between items-center bg-white p-6 rounded-xl shadow-sm border border-neutral-200">
                <div>
                    <h3 className="text-xl font-bold text-primary">Configurações Globais</h3>
                    <p className="text-sm text-neutral-500">Gerencie informações de contato, redes sociais e aparência do site.</p>
                </div>
                <button onClick={handleSave} disabled={isSaving} className="flex items-center gap-2 bg-primary text-white px-6 py-2.5 rounded-lg hover:bg-accent transition-colors font-bold shadow-sm disabled:opacity-70">
                    <Save size={18} /> {isSaving ? "Salvando..." : "Salvar Tudo"}
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                {/* BLOCO 1: Informações e Contato */}
                <div className="space-y-8">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-neutral-200">
                        <h4 className="text-lg font-bold text-primary mb-4 flex items-center gap-2 border-b border-neutral-100 pb-3">
                            <Globe size={18} className="text-neutral-400" /> Detalhes do Site
                        </h4>
                        <div className="space-y-4">
                            <div>
                                <label className="text-xs font-bold text-neutral-500 uppercase">Nome da Marca / Site</label>
                                <input type="text" value={siteSettings.siteName} onChange={(e) => setSiteSettings({ ...siteSettings, siteName: e.target.value })} className="w-full mt-1 border border-neutral-300 rounded px-3 py-2 focus:outline-none focus:border-accent" />
                            </div>
                            <div>
                                <label className="text-xs font-bold text-neutral-500 uppercase">Descrição SEO (Para o Google)</label>
                                <textarea rows={3} value={siteSettings.description} onChange={(e) => setSiteSettings({ ...siteSettings, description: e.target.value })} className="w-full mt-1 border border-neutral-300 rounded px-3 py-2 focus:outline-none focus:border-accent resize-none text-sm" />
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-sm border border-neutral-200">
                        <h4 className="text-lg font-bold text-primary mb-4 flex items-center gap-2 border-b border-neutral-100 pb-3">
                            <Phone size={18} className="text-neutral-400" /> Contatos & Links
                        </h4>
                        <div className="space-y-4">
                            <div>
                                <label className="text-xs font-bold text-neutral-500 uppercase flex items-center gap-1"><Phone size={12} /> Número do WhatsApp (Apenas números)</label>
                                <input type="text" value={siteSettings.whatsapp} onChange={(e) => setSiteSettings({ ...siteSettings, whatsapp: e.target.value })} className="w-full mt-1 border border-neutral-300 rounded px-3 py-2 focus:outline-none focus:border-accent" />
                                <p className="text-[10px] text-neutral-400 mt-1">Este número receberá as mensagens de orçamento.</p>
                            </div>
                            <div>
                                <label className="text-xs font-bold text-neutral-500 uppercase flex items-center gap-1"><Mail size={12} /> E-mail Profissional</label>
                                <input type="email" value={siteSettings.email} onChange={(e) => setSiteSettings({ ...siteSettings, email: e.target.value })} className="w-full mt-1 border border-neutral-300 rounded px-3 py-2 focus:outline-none focus:border-accent" />
                            </div>
                            <div>
                                <label className="text-xs font-bold text-neutral-500 uppercase flex items-center gap-1">
                                    <InstagramIcon size={12} /> @ do Instagram
                                </label>
                                <div className="flex mt-1">
                                    <span className="bg-neutral-100 border border-r-0 border-neutral-300 rounded-l px-3 py-2 text-neutral-500 text-sm">@</span>
                                    <input type="text" value={siteSettings.instagram} onChange={(e) => setSiteSettings({ ...siteSettings, instagram: e.target.value })} className="w-full border border-neutral-300 rounded-r px-3 py-2 focus:outline-none focus:border-accent" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* BLOCO 2: Identidade Visual e Segurança */}
                <div className="space-y-8">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-neutral-200">
                        <h4 className="text-lg font-bold text-primary mb-4 flex items-center gap-2 border-b border-neutral-100 pb-3">
                            <Palette size={18} className="text-neutral-400" /> Identidade Visual
                        </h4>
                        <div className="space-y-4">
                            <div>
                                <label className="text-xs font-bold text-neutral-500 uppercase">Cor Primária (Textos Principais)</label>
                                <div className="flex items-center gap-3 mt-1">
                                    <input type="color" value={themeSettings.primary} onChange={(e) => setThemeSettings({ ...themeSettings, primary: e.target.value })} className="w-10 h-10 rounded cursor-pointer border-0 p-0" />
                                    <input type="text" value={themeSettings.primary} onChange={(e) => setThemeSettings({ ...themeSettings, primary: e.target.value })} className="flex-1 border border-neutral-300 rounded px-3 py-2 focus:outline-none focus:border-accent font-mono uppercase text-sm" />
                                </div>
                            </div>
                            <div>
                                <label className="text-xs font-bold text-neutral-500 uppercase">Cor de Destaque (Botões/Links)</label>
                                <div className="flex items-center gap-3 mt-1">
                                    <input type="color" value={themeSettings.accent} onChange={(e) => setThemeSettings({ ...themeSettings, accent: e.target.value })} className="w-10 h-10 rounded cursor-pointer border-0 p-0" />
                                    <input type="text" value={themeSettings.accent} onChange={(e) => setThemeSettings({ ...themeSettings, accent: e.target.value })} className="flex-1 border border-neutral-300 rounded px-3 py-2 focus:outline-none focus:border-accent font-mono uppercase text-sm" />
                                </div>
                            </div>
                            <div className="p-4 bg-neutral-50 border border-neutral-200 rounded-lg mt-4">
                                <p className="text-xs text-neutral-500">Preview do Botão:</p>
                                <button className="mt-2 w-full py-2 rounded-md text-white font-bold transition-opacity hover:opacity-90 shadow-sm" style={{ backgroundColor: themeSettings.accent }}>
                                    Botão de Exemplo
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-sm border border-neutral-200 border-l-4 border-l-red-500">
                        <h4 className="text-lg font-bold text-primary mb-4 flex items-center gap-2 border-b border-neutral-100 pb-3">
                            <Shield size={18} className="text-neutral-400" /> Segurança
                        </h4>
                        <div className="space-y-4">
                            <div>
                                <label className="text-xs font-bold text-neutral-500 uppercase">Alterar Senha do Admin</label>
                                <input type="password" placeholder="Nova senha" className="w-full mt-1 border border-neutral-300 rounded px-3 py-2 focus:outline-none focus:border-accent" />
                                <input type="password" placeholder="Confirme a nova senha" className="w-full mt-2 border border-neutral-300 rounded px-3 py-2 focus:outline-none focus:border-accent" />
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </motion.div>
    );
}
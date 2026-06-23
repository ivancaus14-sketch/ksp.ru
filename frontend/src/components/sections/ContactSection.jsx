import React, { useState } from "react";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";
import { toast } from "sonner";
import { api } from "../../lib/api";
import { Phone, Mail, MapPin, Clock, ShieldCheck, MessageCircle } from "lucide-react";
import { COMPANY } from "../../data/site";

// Map widget with two pins (Krasnodar + Anapa)
const MAP_URL = (() => {
    const pts = COMPANY.addresses.map((a) => `${a.lon},${a.lat},pm2blm`).join("~");
    const centerLon = (COMPANY.addresses.reduce((s, a) => s + a.lon, 0) / COMPANY.addresses.length).toFixed(3);
    const centerLat = (COMPANY.addresses.reduce((s, a) => s + a.lat, 0) / COMPANY.addresses.length).toFixed(3);
    return `https://yandex.ru/map-widget/v1/?ll=${centerLon},${centerLat}&z=8&l=map&pt=${pts}`;
})();

export default function ContactSection() {
    const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
    const [loading, setLoading] = useState(false);

    const submit = async (e) => {
        e.preventDefault();
        if (!form.name.trim() || !form.phone.trim()) {
            toast.error("Заполните имя и телефон");
            return;
        }
        setLoading(true);
        try {
            await api.post("/leads", { ...form, source: "contact" });
            toast.success("Заявка отправлена. Спасибо!");
            setForm({ name: "", phone: "", email: "", message: "" });
        } catch {
            toast.error("Не удалось отправить. Попробуйте позже.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <section id="contacts" data-testid="contacts-section" className="py-24 md:py-32 bg-slate-50">
            <div className="container mx-auto px-6 md:px-10 max-w-7xl">
                <div className="grid lg:grid-cols-2 gap-0">
                    {/* Info + map */}
                    <div className="bg-brand-deep text-white p-10 md:p-14 relative overflow-hidden">
                        <div className="absolute inset-0 grain opacity-50" />
                        <div className="relative">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="h-px w-10 bg-brand-silver" />
                                <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-brand-silver">
                                    06 — Контакты
                                </span>
                            </div>
                            <h2 className="font-heading font-extrabold uppercase tracking-tighter text-white text-3xl sm:text-4xl leading-[0.95]">
                                Свяжитесь <br />с инженером
                            </h2>
                            <p className="mt-6 text-slate-300 leading-relaxed">
                                Ответим за 30 минут в рабочее время. Подготовим коммерческое предложение в течение 24 часов.
                            </p>

                            <div className="mt-10 space-y-6">
                                <a href={`tel:${COMPANY.phoneRaw}`} className="flex items-start gap-4 group" data-testid="contacts-phone-primary">
                                    <div className="w-11 h-11 border border-white/30 flex items-center justify-center shrink-0 group-hover:bg-brand-silver group-hover:border-brand-silver transition">
                                        <Phone size={18} />
                                    </div>
                                    <div>
                                        <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-brand-silver mb-1">Основной телефон</div>
                                        <div className="font-heading font-bold text-lg">{COMPANY.phone}</div>
                                    </div>
                                </a>
                                <a href={`tel:${COMPANY.phone2Raw}`} className="flex items-start gap-4 group" data-testid="contacts-phone-secondary">
                                    <div className="w-11 h-11 border border-white/30 flex items-center justify-center shrink-0 group-hover:bg-brand-silver group-hover:border-brand-silver transition">
                                        <Phone size={18} />
                                    </div>
                                    <div>
                                        <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-brand-silver mb-1">Резервный телефон</div>
                                        <div className="font-heading font-bold text-lg">{COMPANY.phone2}</div>
                                    </div>
                                </a>
                                <a
                                    href={`https://wa.me/${COMPANY.whatsapp}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    data-testid="contact-whatsapp-button"
                                    className="flex items-start gap-4 group"
                                >
                                    <div className="w-11 h-11 border border-white/30 flex items-center justify-center shrink-0 group-hover:bg-[#25D366] group-hover:border-[#25D366] transition">
                                        <MessageCircle size={18} />
                                    </div>
                                    <div>
                                        <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-brand-silver mb-1">WhatsApp</div>
                                        <div className="font-heading font-bold text-lg">Написать в WhatsApp</div>
                                    </div>
                                </a>
                                <div className="flex items-start gap-4">
                                    <div className="w-11 h-11 border border-white/30 flex items-center justify-center shrink-0">
                                        <Mail size={18} />
                                    </div>
                                    <div>
                                        <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-brand-silver mb-1">Email</div>
                                        <div className="font-heading font-bold text-lg">{COMPANY.email}</div>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="w-11 h-11 border border-white/30 flex items-center justify-center shrink-0">
                                        <MapPin size={18} />
                                    </div>
                                    <div>
                                        <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-brand-silver mb-1">Производственные базы</div>
                                        <div className="space-y-2">
                                            {COMPANY.addresses.map((a) => (
                                                <div key={a.city}>
                                                    <div className="font-heading font-bold text-base">{a.city}</div>
                                                    <div className="text-slate-300 text-sm">{a.line}</div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="w-11 h-11 border border-white/30 flex items-center justify-center shrink-0">
                                        <Clock size={18} />
                                    </div>
                                    <div>
                                        <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-brand-silver mb-1">Часы работы</div>
                                        <div className="font-heading font-bold text-lg">{COMPANY.workHours}</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="bg-white p-10 md:p-14">
                        <h3 className="font-heading font-extrabold uppercase tracking-tight text-brand-deep text-2xl">
                            Оставить заявку
                        </h3>
                        <form onSubmit={submit} className="mt-8 space-y-5">
                            <div>
                                <label className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-2 block">Имя *</label>
                                <Input
                                    data-testid="contact-input-name"
                                    value={form.name}
                                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                                    placeholder="Иван Петров"
                                    className="rounded-none h-12 border-slate-300"
                                />
                            </div>
                            <div>
                                <label className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-2 block">Телефон *</label>
                                <Input
                                    data-testid="contact-input-phone"
                                    value={form.phone}
                                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                                    placeholder="+7 (___) ___-__-__"
                                    className="rounded-none h-12 border-slate-300"
                                />
                            </div>
                            <div>
                                <label className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-2 block">Email</label>
                                <Input
                                    data-testid="contact-input-email"
                                    type="email"
                                    value={form.email}
                                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                                    placeholder="you@company.ru"
                                    className="rounded-none h-12 border-slate-300"
                                />
                            </div>
                            <div>
                                <label className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-2 block">Сообщение</label>
                                <Textarea
                                    data-testid="contact-input-message"
                                    value={form.message}
                                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                                    placeholder="Опишите задачу..."
                                    className="rounded-none border-slate-300 min-h-[120px]"
                                />
                            </div>
                            <div className="flex items-center gap-2 text-xs text-slate-500">
                                <ShieldCheck size={14} className="text-brand-silver" />
                                Отправляя форму, вы соглашаетесь с обработкой персональных данных.
                            </div>
                            <Button
                                type="submit"
                                disabled={loading}
                                data-testid="contact-submit-button"
                                className="w-full rounded-none bg-brand-deep hover:bg-brand-hover text-white h-14 font-bold uppercase tracking-wider"
                            >
                                {loading ? "Отправка..." : "Отправить заявку"}
                            </Button>
                        </form>
                    </div>
                </div>

                {/* Map with both pins */}
                <div className="mt-0 border-t-0">
                    <iframe
                        title="Карта производственных баз КраснодарСталь Проект"
                        src={MAP_URL}
                        width="100%"
                        height="500"
                        frameBorder="0"
                        className="block grayscale contrast-110"
                        data-testid="contact-map"
                    />
                    <div className="mt-4 flex flex-wrap items-center gap-6 text-xs font-mono uppercase tracking-[0.2em] text-brand-steel">
                        {COMPANY.addresses.map((a) => (
                            <div key={a.city} className="flex items-center gap-2">
                                <MapPin size={14} className="text-brand-deep" />
                                <span>
                                    <b className="text-brand-deep">{a.city}:</b>{" "}
                                    <span className="text-slate-600 normal-case tracking-normal">{a.line}</span>
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

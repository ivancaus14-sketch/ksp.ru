import React, { useState } from "react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Download, FileText, CheckCircle2, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { api, BACKEND_URL } from "../../lib/api";

const BULLETS = [
    "10 типовых ошибок, которые стоят заказчику до 30% бюджета",
    "Что проверять в смете и договоре",
    "Как отличить надёжного подрядчика от случайной бригады",
    "Контроль качества: НАКС, УЗК, антикоррозийная защита",
];

export default function LeadMagnet() {
    const [form, setForm] = useState({ name: "", email: "", phone: "" });
    const [loading, setLoading] = useState(false);
    const [downloaded, setDownloaded] = useState(false);

    const submit = async (e) => {
        e.preventDefault();
        if (!form.name.trim() || !form.email.trim()) {
            toast.error("Заполните имя и email");
            return;
        }
        setLoading(true);
        try {
            const { data } = await api.post("/leadmagnet/subscribe", form);
            const url = `${BACKEND_URL}${data.download_url}`;

            // Trigger download in a new tab so the user can save
            const a = document.createElement("a");
            a.href = url;
            a.target = "_blank";
            a.rel = "noopener noreferrer";
            a.download = "krasnodarstal-10-oshibok.pdf";
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);

            setDownloaded(true);
            toast.success("Чек-лист отправлен на скачивание");
        } catch (err) {
            const msg = err?.response?.data?.detail?.[0]?.msg || "Не удалось получить чек-лист";
            toast.error(typeof msg === "string" ? msg : "Проверьте email и попробуйте снова");
        } finally {
            setLoading(false);
        }
    };

    return (
        <section
            id="lead-magnet"
            data-testid="leadmagnet-section"
            className="py-24 md:py-32 bg-white"
        >
            <div className="container mx-auto px-6 md:px-10 max-w-7xl">
                <div className="grid lg:grid-cols-12 gap-0 bg-slate-50 border border-slate-200 overflow-hidden">
                    {/* Left: PDF preview */}
                    <div className="lg:col-span-5 bg-brand-deep text-white p-10 lg:p-14 relative overflow-hidden">
                        <div className="absolute inset-0 grain opacity-50 pointer-events-none" />
                        <div className="relative">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="h-px w-10 bg-brand-silver" />
                                <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-brand-silver">
                                    Бесплатно · PDF
                                </span>
                            </div>
                            <h2 className="font-heading font-extrabold uppercase tracking-tight text-white text-2xl md:text-4xl leading-[1.05] [overflow-wrap:anywhere]">
                                10 ошибок при заказе металлоконструкций
                            </h2>
                            <p className="mt-5 text-slate-300 leading-relaxed">
                                Чек-лист на 10 страниц, который сэкономит вам до 30% бюджета
                                и поможет выбрать подрядчика без рисков.
                            </p>

                            {/* Mock PDF cover */}
                            <div className="mt-10 bg-white text-brand-deep p-6 max-w-xs shadow-2xl border-l-2 border-brand-silver relative">
                                <FileText className="text-brand-silver mb-4" size={28} />
                                <div className="font-mono text-[9px] uppercase tracking-[0.25em] text-slate-500 mb-2">
                                    Чек-лист · 10 стр.
                                </div>
                                <div className="font-heading font-extrabold uppercase tracking-tight text-base leading-tight [overflow-wrap:anywhere]">
                                    10 ошибок при заказе металлоконструкций
                                </div>
                                <div className="mt-6 pt-4 border-t border-slate-200 font-mono text-[9px] uppercase tracking-[0.2em] text-slate-400">
                                    КраснодарСталь Проект
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right: form */}
                    <div className="lg:col-span-7 p-10 lg:p-14">
                        <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-brand-steel mb-4">
                            Что внутри
                        </div>
                        <ul className="space-y-3 mb-10">
                            {BULLETS.map((b) => (
                                <li key={b} className="flex items-start gap-3 text-slate-700">
                                    <CheckCircle2 size={18} className="text-brand-deep mt-1 shrink-0" />
                                    <span className="leading-relaxed">{b}</span>
                                </li>
                            ))}
                        </ul>

                        {downloaded ? (
                            <div className="bg-emerald-50 border-l-2 border-emerald-500 p-6" data-testid="leadmagnet-success">
                                <div className="font-heading font-bold uppercase tracking-tight text-emerald-800 mb-2">
                                    Готово! Чек-лист скачан
                                </div>
                                <p className="text-sm text-emerald-700 leading-relaxed">
                                    Если файл не открылся автоматически — проверьте папку «Загрузки»
                                    или нажмите кнопку ниже.
                                </p>
                                <a
                                    href={`${BACKEND_URL}/api/leadmagnet/download`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    data-testid="leadmagnet-redownload"
                                    className="mt-4 inline-flex items-center gap-2 bg-brand-deep text-white px-5 py-3 text-xs font-bold uppercase tracking-wider hover:bg-brand-hover transition"
                                >
                                    <Download size={14} />
                                    Скачать ещё раз
                                </a>
                            </div>
                        ) : (
                            <form onSubmit={submit} className="space-y-4">
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-2 block">
                                            Имя *
                                        </label>
                                        <Input
                                            data-testid="leadmagnet-input-name"
                                            value={form.name}
                                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                                            placeholder="Иван Петров"
                                            className="rounded-none h-12 border-slate-300"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-2 block">
                                            Email *
                                        </label>
                                        <Input
                                            data-testid="leadmagnet-input-email"
                                            type="email"
                                            value={form.email}
                                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                                            placeholder="you@company.ru"
                                            className="rounded-none h-12 border-slate-300"
                                            required
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-2 block">
                                        Телефон (необязательно)
                                    </label>
                                    <Input
                                        data-testid="leadmagnet-input-phone"
                                        value={form.phone}
                                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                                        placeholder="+7 (___) ___-__-__"
                                        className="rounded-none h-12 border-slate-300"
                                    />
                                </div>
                                <div className="flex items-center gap-2 text-xs text-slate-500">
                                    <ShieldCheck size={14} className="text-brand-silver" />
                                    Не передаём контакты третьим лицам. Используем только для отправки чек-листа и связи по вашей заявке.
                                </div>
                                <Button
                                    type="submit"
                                    disabled={loading}
                                    data-testid="leadmagnet-submit"
                                    className="w-full rounded-none bg-brand-deep hover:bg-brand-hover text-white h-14 font-bold uppercase tracking-wider"
                                >
                                    {loading ? "Подготовка..." : (
                                        <span className="inline-flex items-center gap-3">
                                            <Download size={18} />
                                            Скачать чек-лист бесплатно
                                        </span>
                                    )}
                                </Button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}

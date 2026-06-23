import React, { useState, useMemo } from "react";
import { CALCULATOR_OPTIONS } from "../../data/site";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "../ui/select";
import { Calculator as CalcIcon, ArrowRight, ShieldCheck } from "lucide-react";
import { api } from "../../lib/api";
import { toast } from "sonner";

export default function Calculator() {
    const [type, setType] = useState(CALCULATOR_OPTIONS.types[0].id);
    const [material, setMaterial] = useState(CALCULATOR_OPTIONS.materials[0].id);
    const [service, setService] = useState(CALCULATOR_OPTIONS.services[0].id);
    const [tons, setTons] = useState(10);
    const [contact, setContact] = useState({ name: "", phone: "" });
    const [loading, setLoading] = useState(false);

    const price = useMemo(() => {
        const t = CALCULATOR_OPTIONS.types.find((x) => x.id === type)?.coef || 1;
        const m = CALCULATOR_OPTIONS.materials.find((x) => x.id === material)?.coef || 1;
        const s = CALCULATOR_OPTIONS.services.find((x) => x.id === service)?.coef || 1;
        const tonsNum = Math.max(0, Number(tons) || 0);
        return Math.round(CALCULATOR_OPTIONS.basePricePerTon * tonsNum * t * m * s);
    }, [type, material, service, tons]);

    const formatRub = (n) =>
        new Intl.NumberFormat("ru-RU", { style: "currency", currency: "RUB", maximumFractionDigits: 0 }).format(n);

    const submit = async (e) => {
        e.preventDefault();
        if (!contact.name.trim() || !contact.phone.trim()) {
            toast.error("Укажите имя и телефон, чтобы мы подготовили точный расчёт");
            return;
        }
        setLoading(true);
        try {
            await api.post("/leads", {
                ...contact,
                source: "calculator",
                message: `Калькулятор: ${tons} т, ${type}, ${material}, ${service}. Оценка: ${formatRub(price)}`,
                calc_data: { type, material, service, tons, estimate: price },
            });
            toast.success("Заявка отправлена. Инженер свяжется в течение 30 минут.");
            setContact({ name: "", phone: "" });
        } catch (err) {
            toast.error("Ошибка отправки. Попробуйте позже.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <section
            id="calculator"
            data-testid="calculator-section"
            className="py-24 md:py-32 bg-brand-deep text-white relative overflow-hidden"
        >
            <div className="absolute inset-0 grain pointer-events-none" />
            <div className="container mx-auto px-6 md:px-10 max-w-7xl relative">
                <div className="grid lg:grid-cols-12 gap-12">
                    <div className="lg:col-span-5">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="h-px w-10 bg-brand-silver" />
                            <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-brand-silver">
                                04 — Калькулятор
                            </span>
                        </div>
                        <h2 className="font-heading font-extrabold uppercase tracking-tight text-white text-2xl sm:text-4xl lg:text-5xl leading-[1] [overflow-wrap:anywhere]">
                            Рассчитайте стоимость металлоконструкций
                        </h2>
                        <p className="mt-6 text-slate-300 leading-relaxed">
                            Укажите тип конструкции, материал и тоннаж — получите ориентировочную стоимость за 20 секунд.
                            Точный расчёт инженер пришлёт после короткого разговора.
                        </p>

                        <div className="mt-10 p-8 bg-brand-surface border-l-2 border-brand-silver">
                            <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-brand-silver mb-3">
                                Ориентировочная стоимость
                            </div>
                            <div
                                data-testid="calculator-result"
                                className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight"
                            >
                                {formatRub(price)}
                            </div>
                            <div className="mt-2 text-slate-400 text-sm">
                                Расчёт является предварительным и не является публичной офертой.
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-7">
                        <form onSubmit={submit} className="bg-white text-slate-900 p-8 md:p-10 space-y-6">
                            <div className="grid sm:grid-cols-2 gap-5">
                                <div>
                                    <label className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-2 block">
                                        Тип конструкции
                                    </label>
                                    <Select value={type} onValueChange={setType}>
                                        <SelectTrigger data-testid="calc-select-type" className="rounded-none h-12 border-slate-300">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {CALCULATOR_OPTIONS.types.map((o) => (
                                                <SelectItem key={o.id} value={o.id}>{o.label}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div>
                                    <label className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-2 block">
                                        Материал
                                    </label>
                                    <Select value={material} onValueChange={setMaterial}>
                                        <SelectTrigger data-testid="calc-select-material" className="rounded-none h-12 border-slate-300">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {CALCULATOR_OPTIONS.materials.map((o) => (
                                                <SelectItem key={o.id} value={o.id}>{o.label}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div>
                                    <label className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-2 block">
                                        Объём услуг
                                    </label>
                                    <Select value={service} onValueChange={setService}>
                                        <SelectTrigger data-testid="calc-select-service" className="rounded-none h-12 border-slate-300">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {CALCULATOR_OPTIONS.services.map((o) => (
                                                <SelectItem key={o.id} value={o.id}>{o.label}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div>
                                    <label className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-2 block">
                                        Тоннаж, т
                                    </label>
                                    <Input
                                        data-testid="calc-input-tons"
                                        type="number"
                                        min="0"
                                        step="0.5"
                                        value={tons}
                                        onChange={(e) => setTons(e.target.value)}
                                        className="rounded-none h-12 border-slate-300"
                                    />
                                </div>
                            </div>

                            <div className="border-t border-slate-200 pt-6 grid sm:grid-cols-2 gap-5">
                                <div>
                                    <label className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-2 block">Ваше имя</label>
                                    <Input
                                        data-testid="calc-input-name"
                                        value={contact.name}
                                        onChange={(e) => setContact({ ...contact, name: e.target.value })}
                                        placeholder="Иван Петров"
                                        className="rounded-none h-12 border-slate-300"
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-2 block">Телефон</label>
                                    <Input
                                        data-testid="calc-input-phone"
                                        value={contact.phone}
                                        onChange={(e) => setContact({ ...contact, phone: e.target.value })}
                                        placeholder="+7 (___) ___-__-__"
                                        className="rounded-none h-12 border-slate-300"
                                    />
                                </div>
                            </div>

                            <div className="flex items-center gap-2 text-xs text-slate-500">
                                <ShieldCheck size={14} />
                                Отправляя форму, вы соглашаетесь с обработкой персональных данных.
                            </div>

                            <Button
                                type="submit"
                                disabled={loading}
                                data-testid="calc-submit-button"
                                className="w-full rounded-none bg-brand-deep hover:bg-brand-hover text-white h-14 font-bold uppercase tracking-wider"
                            >
                                {loading ? "Отправка..." : (
                                    <span className="inline-flex items-center gap-3">
                                        <CalcIcon size={18} />
                                        Получить точный расчёт
                                        <ArrowRight size={18} />
                                    </span>
                                )}
                            </Button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}

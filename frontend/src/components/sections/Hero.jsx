import React, { useState } from "react";
import { ArrowRight, Calculator, Phone } from "lucide-react";
import { COMPANY } from "../../data/site";
import QuoteDialog from "../QuoteDialog";

export default function Hero() {
    const [quoteOpen, setQuoteOpen] = useState(false);

    const scrollToCalc = () => {
        document.getElementById("calculator")?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <section data-testid="hero-section" className="relative min-h-screen flex items-center bg-brand-dark text-white overflow-hidden">
            {/* BG image */}
            <div className="absolute inset-0">
                <img
                    src="https://images.pexels.com/photos/30790481/pexels-photo-30790481.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=1600"
                    alt="Металлоконструкции"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 hero-gradient" />
            </div>

            {/* Content */}
            <div className="container mx-auto px-6 md:px-10 max-w-7xl relative z-10 pt-32 pb-24">
                <div className="max-w-4xl">
                    <div className="flex items-center gap-3 mb-8" data-testid="hero-tagline">
                        <div className="h-px w-12 bg-brand-silver" />
                        <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-brand-silver">
                            Краснодарский край · Крым · с {COMPANY.since} года
                        </span>
                    </div>

                    <h1
                        data-testid="hero-title"
                        className="font-heading font-extrabold uppercase tracking-tight text-white text-[2rem] sm:text-5xl lg:text-7xl leading-[1] [overflow-wrap:anywhere]"
                    >
                        Металлоконструкции <br />
                        <span className="text-brand-silver">полного цикла</span> <br />
                        в Краснодарском крае и Крыму
                    </h1>

                    <p className="mt-8 text-lg text-slate-200 max-w-2xl leading-relaxed">
                        Производство, проектирование и монтаж металлоконструкций любой сложности
                        с 1997 года. Цех в Анапе, завод в Краснодаре. Аттестованные сварщики,
                        сдача объектов в срок по договору.
                    </p>

                    <div className="mt-12 flex flex-col sm:flex-row gap-4">
                        <button
                            onClick={() => setQuoteOpen(true)}
                            data-testid="hero-cta-order"
                            className="group inline-flex items-center justify-center gap-3 bg-white text-brand-deep px-8 py-5 font-bold uppercase tracking-wider text-sm hover:bg-brand-silver hover:text-brand-deep transition-all"
                        >
                            Заказать проект
                            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                        </button>
                        <button
                            onClick={scrollToCalc}
                            data-testid="hero-cta-calculator"
                            className="inline-flex items-center justify-center gap-3 bg-transparent border border-white/40 text-white px-8 py-5 font-bold uppercase tracking-wider text-sm hover:bg-white hover:text-brand-deep transition-all"
                        >
                            <Calculator size={18} />
                            Рассчитать стоимость
                        </button>
                    </div>
                </div>
            </div>

            {/* Side rail */}
            <div className="hidden xl:flex absolute right-10 top-1/2 -translate-y-1/2 flex-col items-center gap-6 z-10">
                <a
                    href={`tel:${COMPANY.phoneRaw}`}
                    className="flex flex-col items-center gap-2 text-white/80 hover:text-white transition"
                >
                    <div className="w-12 h-12 border border-white/30 flex items-center justify-center">
                        <Phone size={18} />
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] writing-vertical">Позвонить</span>
                </a>
                <div className="h-24 w-px bg-white/20" />
                <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-brand-silver" style={{ writingMode: "vertical-rl" }}>
                    Scroll
                </span>
            </div>

            <QuoteDialog open={quoteOpen} onOpenChange={setQuoteOpen} source="hero" />
        </section>
    );
}

import React, { useState } from "react";
import { TESTIMONIALS } from "../../data/site";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";

export default function Testimonials() {
    const [idx, setIdx] = useState(0);
    const t = TESTIMONIALS[idx];

    return (
        <section data-testid="testimonials-section" className="py-24 md:py-32 bg-white">
            <div className="container mx-auto px-6 md:px-10 max-w-7xl">
                <div className="grid md:grid-cols-12 gap-8 mb-12">
                    <div className="md:col-span-6">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="h-px w-10 bg-brand-deep" />
                            <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-brand-steel">
                                05 — Отзывы
                            </span>
                        </div>
                        <h2 className="font-heading font-extrabold uppercase tracking-tighter text-brand-deep text-3xl sm:text-4xl lg:text-5xl leading-[0.95]">
                            Что говорят <br />заказчики
                        </h2>
                    </div>
                </div>

                <div className="grid lg:grid-cols-12 gap-8 items-center">
                    <div className="lg:col-span-8 bg-slate-50 p-10 md:p-14 border-l-2 border-brand-deep relative">
                        <Quote size={48} className="text-brand-silver/40 absolute top-8 right-10" />
                        <p
                            data-testid="testimonial-text"
                            className="font-heading text-xl md:text-2xl text-brand-deep leading-relaxed"
                        >
                            «{t.text}»
                        </p>
                        <div className="mt-10 pt-6 border-t border-slate-300">
                            <div className="font-heading font-bold text-brand-deep uppercase tracking-tight">{t.name}</div>
                            <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-brand-steel mt-1">
                                {t.role} · {t.company}
                            </div>
                        </div>
                    </div>
                    <div className="lg:col-span-4 flex lg:flex-col gap-2">
                        {TESTIMONIALS.map((tt, i) => (
                            <button
                                key={i}
                                onClick={() => setIdx(i)}
                                data-testid={`testimonial-tab-${i}`}
                                className={`flex-1 lg:flex-none text-left p-5 border-l-2 transition-all ${
                                    idx === i
                                        ? "bg-brand-deep text-white border-brand-silver"
                                        : "bg-slate-50 text-slate-700 border-transparent hover:bg-slate-100"
                                }`}
                            >
                                <div className={`font-heading font-bold uppercase text-sm tracking-tight ${idx === i ? "text-white" : "text-brand-deep"}`}>
                                    {tt.company}
                                </div>
                                <div className={`font-mono text-[10px] uppercase tracking-[0.2em] mt-1 ${idx === i ? "text-brand-silver" : "text-slate-500"}`}>
                                    {tt.role}
                                </div>
                            </button>
                        ))}
                        <div className="hidden lg:flex gap-2 mt-4">
                            <button
                                onClick={() => setIdx((idx - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
                                className="w-12 h-12 border border-slate-300 flex items-center justify-center hover:bg-brand-deep hover:text-white hover:border-brand-deep transition"
                                aria-label="Предыдущий"
                            >
                                <ChevronLeft size={18} />
                            </button>
                            <button
                                onClick={() => setIdx((idx + 1) % TESTIMONIALS.length)}
                                className="w-12 h-12 border border-slate-300 flex items-center justify-center hover:bg-brand-deep hover:text-white hover:border-brand-deep transition"
                                aria-label="Следующий"
                            >
                                <ChevronRight size={18} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

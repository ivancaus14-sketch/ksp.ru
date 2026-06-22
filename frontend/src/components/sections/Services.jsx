import React from "react";
import { Link } from "react-router-dom";
import { SERVICES } from "../../data/site";
import { ArrowUpRight } from "lucide-react";

export default function Services() {
    return (
        <section data-testid="services-section" className="py-24 md:py-32 bg-white">
            <div className="container mx-auto px-6 md:px-10 max-w-7xl">
                <div className="grid md:grid-cols-12 gap-8 mb-16">
                    <div className="md:col-span-5">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="h-px w-10 bg-brand-deep" />
                            <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-brand-steel">
                                01 — Услуги
                            </span>
                        </div>
                        <h2 className="font-heading font-extrabold uppercase tracking-tighter text-brand-deep text-3xl sm:text-4xl lg:text-5xl leading-[0.95]">
                            Что мы делаем для бизнеса
                        </h2>
                    </div>
                    <div className="md:col-span-6 md:col-start-7 flex md:items-end">
                        <p className="text-slate-600 text-lg leading-relaxed">
                            От первичного эскиза до сданного объекта — четыре направления, которые закрывают весь цикл работы с металлом.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-slate-200">
                    {SERVICES.map((s, idx) => (
                        <Link
                            key={s.id}
                            to="/services"
                            data-testid={`service-card-${s.id}`}
                            className="service-card group relative bg-white p-8 md:p-10 min-h-[420px] flex flex-col justify-between overflow-hidden"
                        >
                            <div className="absolute inset-0 z-0">
                                <img src={s.image} alt={s.title} className="w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                <div className="absolute inset-0 bg-brand-deep/85 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            </div>
                            <div className="relative z-10 flex justify-between items-start">
                                <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-brand-steel group-hover:text-brand-silver">
                                    0{idx + 1}
                                </span>
                                <ArrowUpRight size={28} className="text-brand-steel group-hover:text-white transition-colors" />
                            </div>
                            <div className="relative z-10">
                                <h3 className="font-heading font-bold uppercase tracking-tight text-brand-deep text-2xl group-hover:text-white transition-colors leading-tight">
                                    {s.title}
                                </h3>
                                <p className="mt-4 text-slate-600 group-hover:text-slate-200 text-sm leading-relaxed transition-colors">
                                    {s.short}
                                </p>
                                <div className="mt-6 flex flex-wrap gap-2">
                                    {s.bullets.slice(0, 3).map((b) => (
                                        <span
                                            key={b}
                                            className="text-[11px] font-mono uppercase tracking-wider px-3 py-1 border border-slate-300 text-slate-500 group-hover:border-white/40 group-hover:text-slate-200 transition-colors"
                                        >
                                            {b}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}

import React from "react";
import { ADVANTAGES } from "../../data/site";

export default function Advantages() {
    return (
        <section data-testid="advantages-section" className="py-24 md:py-32 bg-brand-dark text-white relative overflow-hidden">
            <div className="absolute inset-0 grain pointer-events-none" />
            <div className="container mx-auto px-6 md:px-10 max-w-7xl relative">
                <div className="grid md:grid-cols-12 gap-8 mb-16">
                    <div className="md:col-span-5">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="h-px w-10 bg-brand-silver" />
                            <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-brand-silver">
                                02 — Преимущества
                            </span>
                        </div>
                        <h2 className="font-heading font-extrabold uppercase tracking-tighter text-white text-3xl sm:text-4xl lg:text-5xl leading-[0.95]">
                            Почему выбирают <br /> нас
                        </h2>
                    </div>
                    <div className="md:col-span-6 md:col-start-7 flex md:items-end">
                        <p className="text-slate-400 text-lg leading-relaxed">
                            15 лет в металле учат нас одному правилу: качество строится на дисциплине производства и честных сроках.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-slate-800">
                    {ADVANTAGES.map((a) => (
                        <div
                            key={a.num}
                            data-testid={`advantage-${a.num}`}
                            className="bg-brand-dark p-8 md:p-10 border-l-2 border-transparent hover:border-brand-silver hover:bg-brand-surface transition-all group cursor-default"
                        >
                            <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-brand-silver mb-6">
                                {a.num}
                            </div>
                            <h3 className="font-heading font-bold uppercase text-white text-xl leading-tight tracking-tight">
                                {a.title}
                            </h3>
                            <p className="mt-4 text-slate-400 text-sm leading-relaxed">{a.text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

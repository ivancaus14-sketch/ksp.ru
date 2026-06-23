import React, { useState } from "react";
import { PROJECTS, CATEGORIES } from "../../data/site";
import { Link } from "react-router-dom";
import Lightbox from "../Lightbox";
import { ArrowRight } from "lucide-react";

export default function Portfolio({ limit, showHeader = true, showCategories = true, showCta = true }) {
    const [active, setActive] = useState("all");
    const [lightboxIdx, setLightboxIdx] = useState(null);

    let items = active === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === active);
    if (limit) items = items.slice(0, limit);

    return (
        <section data-testid="portfolio-section" className="py-24 md:py-32 bg-slate-50">
            <div className="container mx-auto px-6 md:px-10 max-w-7xl">
                {showHeader && (
                    <div className="grid md:grid-cols-12 gap-8 mb-12">
                        <div className="md:col-span-6">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="h-px w-10 bg-brand-deep" />
                                <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-brand-steel">
                                    03 — Портфолио
                                </span>
                            </div>
                            <h2 className="font-heading font-extrabold uppercase tracking-tighter text-brand-deep text-3xl sm:text-4xl lg:text-5xl leading-[0.95]">
                                Реализованные <br /> проекты
                            </h2>
                        </div>
                        <div className="md:col-span-5 md:col-start-8 flex md:items-end">
                            <p className="text-slate-600 text-lg leading-relaxed">
                                Объекты от жилых комплексов до отельных и общественных зданий. Наше участие — проектирование, расчёт металлоконструкций, строительство и ввод в эксплуатацию.
                            </p>
                        </div>
                    </div>
                )}

                {showCategories && (
                    <div className="flex flex-wrap gap-2 mb-10" data-testid="portfolio-categories">
                        {CATEGORIES.map((c) => (
                            <button
                                key={c.id}
                                onClick={() => setActive(c.id)}
                                data-testid={`portfolio-category-${c.id}`}
                                className={`px-5 py-3 text-xs font-bold uppercase tracking-wider border transition-all ${
                                    active === c.id
                                        ? "bg-brand-deep text-white border-brand-deep"
                                        : "bg-white text-slate-700 border-slate-300 hover:border-brand-deep"
                                }`}
                            >
                                {c.label}
                            </button>
                        ))}
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {items.map((p, i) => {
                        const inner = (
                            <>
                                <div className="aspect-[4/3] overflow-hidden bg-slate-200">
                                    <img
                                        src={p.image}
                                        alt={p.title}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                </div>
                                <div className="absolute top-4 left-4 bg-white px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-brand-deep">
                                    {p.categoryLabel}
                                </div>
                                {p.slug && (
                                    <div className="absolute top-4 right-4 bg-brand-deep text-white px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em]">
                                        Кейс
                                    </div>
                                )}
                                <div className="p-6 bg-white">
                                    <div className="flex items-center justify-between gap-4">
                                        <h3 className="font-heading font-bold text-brand-deep text-lg leading-tight group-hover:text-brand-hover transition-colors">
                                            {p.title}
                                        </h3>
                                        <ArrowRight size={18} className="text-brand-steel group-hover:translate-x-1 transition-transform shrink-0" />
                                    </div>
                                    <div className="mt-3 flex items-center gap-3 text-xs font-mono uppercase tracking-wider text-slate-500">
                                        <span>{p.year}</span>
                                        {p.area && (
                                            <>
                                                <span className="w-1 h-1 bg-slate-300" />
                                                <span>{p.area}</span>
                                            </>
                                        )}
                                        <span className="w-1 h-1 bg-slate-300" />
                                        <span className="truncate">{p.location}</span>
                                    </div>
                                    {p.involvement && p.involvement.length > 0 && (
                                        <div className="mt-4 pt-4 border-t border-slate-100">
                                            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-steel mb-2">
                                                Наше участие
                                            </div>
                                            <div className="flex flex-wrap gap-1.5">
                                                {p.involvement.map((it) => (
                                                    <span
                                                        key={it}
                                                        className="text-[11px] font-medium px-2.5 py-1 bg-slate-100 text-brand-deep"
                                                    >
                                                        {it}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </>
                        );
                        const sharedClass = "group relative overflow-hidden bg-white text-left block";
                        if (p.slug) {
                            return (
                                <Link
                                    key={p.id}
                                    to={`/projects/${p.slug}`}
                                    data-testid={`portfolio-item-${p.id}`}
                                    className={sharedClass}
                                >
                                    {inner}
                                </Link>
                            );
                        }
                        return (
                            <button
                                key={p.id}
                                onClick={() => setLightboxIdx(i)}
                                data-testid={`portfolio-item-${p.id}`}
                                className={`${sharedClass} w-full`}
                            >
                                {inner}
                            </button>
                        );
                    })}
                </div>

                {showCta && (
                    <div className="mt-12 text-center">
                        <Link
                            to="/projects"
                            data-testid="portfolio-all-link"
                            className="inline-flex items-center gap-3 border border-brand-deep text-brand-deep px-8 py-4 font-bold uppercase tracking-wider text-sm hover:bg-brand-deep hover:text-white transition-colors"
                        >
                            Все проекты
                            <ArrowRight size={16} />
                        </Link>
                    </div>
                )}
            </div>

            <Lightbox
                items={items}
                index={lightboxIdx}
                onClose={() => setLightboxIdx(null)}
                onIndexChange={setLightboxIdx}
            />
        </section>
    );
}

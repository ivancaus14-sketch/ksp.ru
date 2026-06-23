import React, { useState } from "react";
import SEO, { buildBreadcrumbLd, buildServiceLd } from "../components/SEO";
import PageHeader from "../components/PageHeader";
import { SERVICES } from "../data/site";
import { Check, ArrowRight } from "lucide-react";
import QuoteDialog from "../components/QuoteDialog";

export default function ServicesPage() {
    const [quoteOpen, setQuoteOpen] = useState(false);
    const jsonLd = {
        "@context": "https://schema.org",
        "@graph": [
            buildBreadcrumbLd([
                { name: "Главная", path: "/" },
                { name: "Услуги", path: "/services" },
            ]),
            ...SERVICES.map((s) => buildServiceLd(s)),
        ],
    };

    return (
        <main data-testid="services-page">
            <SEO
                title="Услуги: производство, проектирование и монтаж металлоконструкций"
                description="Услуги полного цикла: изготовление металлоконструкций, разработка КМ и КМД, монтаж и продажа металлопроката. Собственное производство в Краснодаре."
                path="/services"
                jsonLd={jsonLd}
            />
            <PageHeader
                overline="Услуги"
                title="Полный цикл работ с металлом"
                subtitle="Четыре направления, которые закрывают потребности промышленных и коммерческих заказчиков от эскиза до сданного объекта."
                image="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHw0fHxzdGVlbCUyMG1hbnVmYWN0dXJpbmclMjB3ZWxkaW5nfGVufDB8fHx8MTc4MjEzNDI3NHww&ixlib=rb-4.1.0&q=85"
            />

            <section className="py-20 md:py-28 bg-white">
                <div className="container mx-auto px-6 md:px-10 max-w-7xl space-y-24">
                    {SERVICES.map((s, idx) => (
                        <div
                            key={s.id}
                            data-testid={`services-detail-${s.id}`}
                            className={`grid lg:grid-cols-2 gap-12 items-center ${idx % 2 === 1 ? "lg:[&>div:first-child]:order-2" : ""}`}
                        >
                            <div className="relative">
                                <div className="aspect-[4/3] overflow-hidden">
                                    <img src={s.image} alt={s.title} className="w-full h-full object-cover" />
                                </div>
                                <div className="absolute top-6 left-6 bg-brand-deep text-white px-4 py-2 font-mono text-xs uppercase tracking-[0.25em]">
                                    0{idx + 1}
                                </div>
                            </div>
                            <div>
                                <h2 className="font-heading font-extrabold uppercase tracking-tight text-brand-deep text-3xl md:text-4xl leading-[1] mb-6">
                                    {s.title}
                                </h2>
                                <p className="text-slate-600 leading-relaxed text-lg">{s.full}</p>
                                <ul className="mt-8 grid sm:grid-cols-2 gap-3">
                                    {s.bullets.map((b) => (
                                        <li key={b} className="flex items-start gap-3">
                                            <Check size={18} className="text-brand-deep mt-1 shrink-0" />
                                            <span className="text-slate-700">{b}</span>
                                        </li>
                                    ))}
                                </ul>
                                <button
                                    onClick={() => setQuoteOpen(true)}
                                    data-testid={`services-cta-${s.id}`}
                                    className="mt-10 inline-flex items-center gap-3 bg-brand-deep text-white px-7 py-4 font-bold uppercase tracking-wider text-sm hover:bg-brand-hover transition-colors"
                                >
                                    Обсудить проект
                                    <ArrowRight size={16} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <QuoteDialog open={quoteOpen} onOpenChange={setQuoteOpen} source="services" />
        </main>
    );
}

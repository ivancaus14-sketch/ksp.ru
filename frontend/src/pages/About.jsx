import React from "react";
import SEO, { buildBreadcrumbLd } from "../components/SEO";
import PageHeader from "../components/PageHeader";
import { COMPANY, ADVANTAGES } from "../data/site";
import { Award, Factory, Users, Map } from "lucide-react";

export default function AboutPage() {
    const stats = [
        { icon: Award, num: `${COMPANY.years}+`, label: "лет на рынке" },
        { icon: Factory, num: "2", label: "производственные площадки" },
        { icon: Users, num: `${COMPANY.clients}+`, label: "довольных клиентов" },
        { icon: Map, num: `${COMPANY.since}`, label: "год основания" },
    ];

    return (
        <main data-testid="about-page">
            <SEO
                title="О компании"
                description="КраснодарСталь Проект — производственная компания полного цикла. С 1997 года. Цех в Анапе и завод в Краснодаре. 30+ лет опыта, 280+ клиентов."
                path="/about"
                jsonLd={buildBreadcrumbLd([
                    { name: "Главная", path: "/" },
                    { name: "О компании", path: "/about" },
                ])}
            />
            <PageHeader
                overline="О компании"
                title="Сталь, которой доверяют"
                subtitle="КраснодарСталь Проект — производственная компания полного цикла. С 1997 года превращаем металл в надёжные объекты для бизнеса в Краснодарском крае и Крыму."
                image="https://images.unsplash.com/photo-1455165814004-1126a7199f9b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwyfHxzdGVlbCUyMG1hbnVmYWN0dXJpbmclMjB3ZWxkaW5nfGVufDB8fHx8MTc4MjEzNDI3NHww&ixlib=rb-4.1.0&q=85"
            />

            {/* Intro */}
            <section className="py-20 md:py-28 bg-white">
                <div className="container mx-auto px-6 md:px-10 max-w-7xl">
                    <div className="grid lg:grid-cols-12 gap-12">
                        <div className="lg:col-span-5">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="h-px w-10 bg-brand-deep" />
                                <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-brand-steel">
                                    Кто мы
                                </span>
                            </div>
                            <h2 className="font-heading font-extrabold uppercase tracking-tighter text-brand-deep text-3xl md:text-4xl leading-[0.95]">
                                30 лет в металле. <br />Один стандарт качества.
                            </h2>
                        </div>
                        <div className="lg:col-span-7 space-y-5 text-slate-700 leading-relaxed text-lg">
                            <p>
                                История компании началась в 1997 году. Сегодня — это две производственные
                                площадки (цех в Анапе и завод в Краснодаре), штат квалифицированных
                                инженеров и сварщиков, выполняющих заказы любой сложности.
                            </p>
                            <p>
                                Принцип «полного цикла» — наше главное преимущество. Один договор закрывает проектирование,
                                изготовление, доставку и монтаж. Заказчик имеет одного ответственного и предсказуемый результат.
                            </p>
                            <p>
                                Мы работаем с агрохолдингами, промышленными группами, девелоперами и частными заказчиками
                                по Краснодарскому краю, Крыму и за их пределами.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section className="bg-brand-deep text-white py-16 md:py-20 relative overflow-hidden">
                <div className="absolute inset-0 grain opacity-50 pointer-events-none" />
                <div className="container mx-auto px-6 md:px-10 max-w-7xl relative">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/10">
                        {stats.map((s, i) => (
                            <div key={i} className="bg-brand-deep p-8 md:p-10" data-testid={`about-stat-${i}`}>
                                <s.icon className="text-brand-silver mb-6" size={32} />
                                <div className="font-heading font-extrabold text-3xl md:text-4xl text-white">{s.num}</div>
                                <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-brand-silver mt-2">{s.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Values / advantages re-use */}
            <section className="py-20 md:py-28 bg-slate-50">
                <div className="container mx-auto px-6 md:px-10 max-w-7xl">
                    <div className="grid md:grid-cols-12 gap-8 mb-12">
                        <div className="md:col-span-5">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="h-px w-10 bg-brand-deep" />
                                <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-brand-steel">
                                    Наши принципы
                                </span>
                            </div>
                            <h2 className="font-heading font-extrabold uppercase tracking-tighter text-brand-deep text-3xl md:text-4xl leading-[0.95]">
                                На чём держится репутация
                            </h2>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {ADVANTAGES.map((a) => (
                            <div key={a.num} className="bg-white p-8 border border-slate-200 hover:border-brand-deep transition">
                                <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-brand-steel mb-5">
                                    {a.num}
                                </div>
                                <h3 className="font-heading font-bold uppercase text-brand-deep text-lg leading-tight tracking-tight">
                                    {a.title}
                                </h3>
                                <p className="mt-3 text-slate-600 text-sm leading-relaxed">{a.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}

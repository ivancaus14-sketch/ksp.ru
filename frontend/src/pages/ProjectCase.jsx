import React, { useState } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import SEO, { buildBreadcrumbLd } from "../components/SEO";
import { PROJECTS } from "../data/site";
import { ArrowLeft, ArrowRight, MapPin, Calendar, Maximize, CheckCircle2, Phone } from "lucide-react";
import QuoteDialog from "../components/QuoteDialog";
import Lightbox from "../components/Lightbox";
import { COMPANY } from "../data/site";

export default function ProjectCase() {
    const { slug } = useParams();
    const project = PROJECTS.find((p) => p.slug === slug);
    const [quoteOpen, setQuoteOpen] = useState(false);
    const [lightboxIdx, setLightboxIdx] = useState(null);

    if (!project) {
        return <Navigate to="/projects" replace />;
    }

    // Adapt gallery for Lightbox component shape
    const galleryItems = (project.gallery || [project.image]).map((url, i) => ({
        id: `${project.id}-${i}`,
        image: url,
        title: project.title,
        categoryLabel: project.categoryLabel,
        year: project.year,
        location: project.location,
        description: project.description,
        area: project.area,
        involvement: project.involvement,
    }));

    return (
        <main data-testid="project-case-page" className="bg-white">
            <SEO
                title={project.title}
                description={`${project.title} — ${project.year}${project.area ? ", " + project.area : ""}, ${project.location}. ${project.description}`}
                path={`/projects/${project.slug}`}
                image={project.image}
                jsonLd={buildBreadcrumbLd([
                    { name: "Главная", path: "/" },
                    { name: "Проекты", path: "/projects" },
                    { name: project.title, path: `/projects/${project.slug}` },
                ])}
            />

            {/* Hero */}
            <section className="relative bg-brand-dark text-white pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden">
                <div className="absolute inset-0">
                    <img src={project.image} alt={project.title} className="w-full h-full object-cover opacity-30" />
                    <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-dark/85 to-brand-dark/60" />
                </div>
                <div className="absolute inset-0 grain opacity-50 pointer-events-none" />
                <div className="container mx-auto px-6 md:px-10 max-w-7xl relative">
                    <Link
                        to="/projects"
                        data-testid="case-back-link"
                        className="inline-flex items-center gap-2 text-brand-silver hover:text-white text-xs font-mono uppercase tracking-[0.25em] mb-8 transition"
                    >
                        <ArrowLeft size={14} />
                        Все проекты
                    </Link>
                    <div className="flex items-center gap-3 mb-6">
                        <div className="h-px w-10 bg-brand-silver" />
                        <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-brand-silver">
                            Кейс · {project.categoryLabel}
                        </span>
                    </div>
                    <h1
                        data-testid="case-title"
                        className="font-heading font-extrabold uppercase tracking-tight text-white text-3xl sm:text-5xl lg:text-6xl leading-[1.05] max-w-4xl"
                    >
                        {project.title}
                    </h1>
                    <p className="mt-6 text-lg text-slate-300 max-w-3xl leading-relaxed">{project.description}</p>

                    <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-px bg-white/10 max-w-4xl">
                        <div className="bg-brand-dark/80 p-5">
                            <Calendar size={20} className="text-brand-silver mb-3" />
                            <div className="font-heading font-extrabold text-2xl text-white">{project.year}</div>
                            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-silver mt-1">Год</div>
                        </div>
                        {project.area && (
                            <div className="bg-brand-dark/80 p-5">
                                <Maximize size={20} className="text-brand-silver mb-3" />
                                <div className="font-heading font-extrabold text-2xl text-white">{project.area}</div>
                                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-silver mt-1">Площадь</div>
                            </div>
                        )}
                        <div className="bg-brand-dark/80 p-5">
                            <MapPin size={20} className="text-brand-silver mb-3" />
                            <div className="font-heading font-bold text-base text-white leading-tight">{project.location}</div>
                            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-silver mt-1">Локация</div>
                        </div>
                        <div className="bg-brand-dark/80 p-5">
                            <CheckCircle2 size={20} className="text-brand-silver mb-3" />
                            <div className="font-heading font-extrabold text-2xl text-white">{project.involvement?.length || 0}</div>
                            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-silver mt-1">Этапа работ</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Involvement */}
            {project.involvement?.length > 0 && (
                <section className="py-20 md:py-24 bg-slate-50">
                    <div className="container mx-auto px-6 md:px-10 max-w-7xl">
                        <div className="grid md:grid-cols-12 gap-8 mb-10">
                            <div className="md:col-span-5">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="h-px w-10 bg-brand-deep" />
                                    <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-brand-steel">
                                        Наше участие
                                    </span>
                                </div>
                                <h2 className="font-heading font-extrabold uppercase tracking-tight text-brand-deep text-3xl md:text-4xl leading-[1]">
                                    Что мы сделали на объекте
                                </h2>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-slate-200">
                            {project.involvement.map((it, i) => (
                                <div key={it} className="bg-white p-8 border-l-2 border-brand-deep" data-testid={`case-involvement-${i}`}>
                                    <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-brand-steel mb-4">
                                        0{i + 1}
                                    </div>
                                    <div className="font-heading font-bold uppercase text-brand-deep text-lg leading-tight tracking-tight">
                                        {it}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Challenge + Solution */}
            {(project.challenge || project.solution) && (
                <section className="py-20 md:py-24 bg-white">
                    <div className="container mx-auto px-6 md:px-10 max-w-7xl">
                        <div className="grid lg:grid-cols-2 gap-px bg-slate-200">
                            {project.challenge && (
                                <div className="bg-white p-10 md:p-14">
                                    <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-brand-steel mb-4">
                                        Задача
                                    </div>
                                    <h3 className="font-heading font-extrabold uppercase text-brand-deep text-2xl mb-6 tracking-tight">
                                        Сложности проекта
                                    </h3>
                                    <p className="text-slate-700 leading-relaxed">{project.challenge}</p>
                                </div>
                            )}
                            {project.solution && (
                                <div className="bg-brand-deep text-white p-10 md:p-14 relative overflow-hidden">
                                    <div className="absolute inset-0 grain opacity-50 pointer-events-none" />
                                    <div className="relative">
                                        <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-brand-silver mb-4">
                                            Решение
                                        </div>
                                        <h3 className="font-heading font-extrabold uppercase text-white text-2xl mb-6 tracking-tight">
                                            Как мы справились
                                        </h3>
                                        <p className="text-slate-200 leading-relaxed">{project.solution}</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </section>
            )}

            {/* Gallery */}
            <section className="py-20 md:py-24 bg-slate-50">
                <div className="container mx-auto px-6 md:px-10 max-w-7xl">
                    <div className="grid md:grid-cols-12 gap-8 mb-10">
                        <div className="md:col-span-5">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="h-px w-10 bg-brand-deep" />
                                <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-brand-steel">
                                    Галерея
                                </span>
                            </div>
                            <h2 className="font-heading font-extrabold uppercase tracking-tight text-brand-deep text-3xl md:text-4xl leading-[1]">
                                Фотографии и визуализации
                            </h2>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {galleryItems.map((g, i) => (
                            <button
                                key={i}
                                onClick={() => setLightboxIdx(i)}
                                data-testid={`case-gallery-${i}`}
                                className="group aspect-[4/3] overflow-hidden bg-slate-200 relative"
                            >
                                <img
                                    src={g.image}
                                    alt={`${project.title} — фото ${i + 1}`}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute bottom-4 right-4 bg-white/90 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-brand-deep opacity-0 group-hover:opacity-100 transition-opacity">
                                    Увеличить
                                </div>
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Results */}
            {project.results?.length > 0 && (
                <section className="py-20 md:py-24 bg-white">
                    <div className="container mx-auto px-6 md:px-10 max-w-7xl">
                        <div className="grid md:grid-cols-12 gap-8 mb-10">
                            <div className="md:col-span-5">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="h-px w-10 bg-brand-deep" />
                                    <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-brand-steel">
                                        Результат
                                    </span>
                                </div>
                                <h2 className="font-heading font-extrabold uppercase tracking-tight text-brand-deep text-3xl md:text-4xl leading-[1]">
                                    Что получил заказчик
                                </h2>
                            </div>
                        </div>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-5">
                            {project.results.map((r) => (
                                <li key={r} className="flex items-start gap-4">
                                    <CheckCircle2 size={20} className="text-brand-deep mt-1 shrink-0" />
                                    <span className="text-slate-700 leading-relaxed text-lg">{r}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>
            )}

            {/* CTA */}
            <section className="py-20 md:py-24 bg-brand-deep text-white relative overflow-hidden">
                <div className="absolute inset-0 grain opacity-50 pointer-events-none" />
                <div className="container mx-auto px-6 md:px-10 max-w-7xl relative">
                    <div className="grid lg:grid-cols-12 gap-10 items-center">
                        <div className="lg:col-span-7">
                            <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-brand-silver mb-4">
                                Похожий проект?
                            </div>
                            <h2 className="font-heading font-extrabold uppercase tracking-tight text-white text-3xl md:text-4xl lg:text-5xl leading-[1]">
                                Обсудим ваш объект на бесплатной консультации
                            </h2>
                            <p className="mt-6 text-slate-300 max-w-2xl leading-relaxed">
                                Инженер свяжется с вами в течение 30 минут, рассчитает металлоконструкции и подготовит коммерческое предложение в течение 24 часов.
                            </p>
                        </div>
                        <div className="lg:col-span-5 flex flex-col gap-4">
                            <button
                                onClick={() => setQuoteOpen(true)}
                                data-testid="case-cta-quote"
                                className="inline-flex items-center justify-center gap-3 bg-white text-brand-deep px-8 py-5 font-bold uppercase tracking-wider text-sm hover:bg-brand-silver transition"
                            >
                                Заказать проект
                                <ArrowRight size={18} />
                            </button>
                            <a
                                href={`tel:${COMPANY.phoneRaw}`}
                                data-testid="case-cta-call"
                                className="inline-flex items-center justify-center gap-3 border border-white/40 text-white px-8 py-5 font-bold uppercase tracking-wider text-sm hover:bg-white hover:text-brand-deep transition"
                            >
                                <Phone size={18} />
                                {COMPANY.phone}
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            <Lightbox
                items={galleryItems}
                index={lightboxIdx}
                onClose={() => setLightboxIdx(null)}
                onIndexChange={setLightboxIdx}
            />
            <QuoteDialog open={quoteOpen} onOpenChange={setQuoteOpen} source={`case-${project.slug}`} />
        </main>
    );
}

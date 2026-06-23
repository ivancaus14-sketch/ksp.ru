import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { X, ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";

export default function Lightbox({ items, index, onClose, onIndexChange }) {
    const open = index !== null && index !== undefined;
    const current = open ? items[index] : null;

    useEffect(() => {
        if (!open) return;
        const onKey = (e) => {
            if (e.key === "Escape") onClose();
            if (e.key === "ArrowRight") onIndexChange((index + 1) % items.length);
            if (e.key === "ArrowLeft") onIndexChange((index - 1 + items.length) % items.length);
        };
        window.addEventListener("keydown", onKey);
        document.body.style.overflow = "hidden";
        return () => {
            window.removeEventListener("keydown", onKey);
            document.body.style.overflow = "";
        };
    }, [open, index, items, onClose, onIndexChange]);

    if (!open || !current) return null;

    return (
        <div
            data-testid="lightbox"
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
            onClick={onClose}
        >
            <button
                data-testid="lightbox-close"
                onClick={onClose}
                className="absolute top-6 right-6 w-12 h-12 border border-white/30 text-white flex items-center justify-center hover:bg-white hover:text-black transition"
                aria-label="Закрыть"
            >
                <X size={22} />
            </button>
            <button
                data-testid="lightbox-prev"
                onClick={(e) => { e.stopPropagation(); onIndexChange((index - 1 + items.length) % items.length); }}
                className="absolute left-4 md:left-10 w-12 h-12 border border-white/30 text-white flex items-center justify-center hover:bg-white hover:text-black transition"
                aria-label="Назад"
            >
                <ChevronLeft size={22} />
            </button>
            <button
                data-testid="lightbox-next"
                onClick={(e) => { e.stopPropagation(); onIndexChange((index + 1) % items.length); }}
                className="absolute right-4 md:right-10 w-12 h-12 border border-white/30 text-white flex items-center justify-center hover:bg-white hover:text-black transition"
                aria-label="Вперёд"
            >
                <ChevronRight size={22} />
            </button>

            <div className="max-w-6xl w-full px-6 md:px-20" onClick={(e) => e.stopPropagation()}>
                <img src={current.image} alt={current.title} className="w-full max-h-[70vh] object-contain" />
                <div className="mt-6 max-w-3xl">
                    <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-brand-silver mb-3">
                        {current.categoryLabel} · {current.year}{current.area ? ` · ${current.area}` : ""} · {current.location}
                    </div>
                    <h3 className="font-heading font-extrabold uppercase text-white text-2xl md:text-3xl tracking-tight">
                        {current.title}
                    </h3>
                    <p className="mt-3 text-slate-300">{current.description}</p>
                    {current.involvement && current.involvement.length > 0 && (
                        <div className="mt-5">
                            <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-brand-silver mb-2">
                                Наше участие
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {current.involvement.map((it) => (
                                    <span
                                        key={it}
                                        className="text-xs font-medium px-3 py-1.5 bg-white/10 text-white border border-white/20"
                                    >
                                        {it}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                    {current.slug && (
                        <Link
                            to={`/projects/${current.slug}`}
                            onClick={onClose}
                            data-testid="lightbox-case-link"
                            className="mt-6 inline-flex items-center gap-2 bg-white text-brand-deep px-6 py-3 font-bold uppercase tracking-wider text-xs hover:bg-brand-silver transition"
                        >
                            Подробнее о проекте
                            <ArrowRight size={14} />
                        </Link>
                    )}
                </div>
            </div>
        </div>
    );
}

import React from "react";

export default function PageHeader({ overline, title, subtitle, image }) {
    return (
        <section data-testid="page-header" className="relative bg-brand-dark text-white pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
            {image && (
                <div className="absolute inset-0">
                    <img src={image} alt="" className="w-full h-full object-cover opacity-30" />
                    <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-dark/85 to-brand-dark/50" />
                </div>
            )}
            <div className="absolute inset-0 grain opacity-50 pointer-events-none" />
            <div className="container mx-auto px-6 md:px-10 max-w-7xl relative">
                <div className="flex items-center gap-3 mb-6">
                    <div className="h-px w-10 bg-brand-silver" />
                    <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-brand-silver">
                        {overline}
                    </span>
                </div>
                <h1 className="font-heading font-extrabold uppercase tracking-tighter text-white text-4xl sm:text-5xl lg:text-6xl leading-[0.95] max-w-4xl">
                    {title}
                </h1>
                {subtitle && (
                    <p className="mt-6 text-lg text-slate-300 max-w-3xl leading-relaxed">{subtitle}</p>
                )}
            </div>
        </section>
    );
}

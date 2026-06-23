import React, { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import { NAV, COMPANY } from "../data/site";
import QuoteDialog from "./QuoteDialog";

export default function Header() {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [quoteOpen, setQuoteOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        onScroll();
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <header
            data-testid="site-header"
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                scrolled ? "bg-white/95 backdrop-blur-xl border-b border-slate-200 shadow-sm" : "bg-white/80 backdrop-blur-md"
            }`}
        >
            <div className="container mx-auto px-6 md:px-10 max-w-7xl">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <Link to="/" data-testid="header-logo" className="flex items-center gap-3 group">
                        <div className="relative w-11 h-11 bg-brand-deep flex items-center justify-center">
                            <span className="font-heading font-extrabold text-white text-lg tracking-tighter">КС</span>
                            <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-brand-silver" />
                        </div>
                        <div className="hidden sm:block leading-tight">
                            <div className="font-heading font-extrabold text-[15px] uppercase tracking-tight text-brand-deep">
                                КраснодарСталь
                            </div>
                            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-500">Проект</div>
                        </div>
                    </Link>

                    {/* Desktop nav */}
                    <nav className="hidden lg:flex items-center gap-1" data-testid="desktop-nav">
                        {NAV.map((item) => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                data-testid={`nav-link-${item.path.replace("/", "") || "home"}`}
                                className={({ isActive }) =>
                                    `px-4 py-2 text-sm font-semibold uppercase tracking-wider transition-colors ${
                                        isActive ? "text-brand-deep" : "text-slate-600 hover:text-brand-deep"
                                    }`
                                }
                                end={item.path === "/"}
                            >
                                {item.label}
                            </NavLink>
                        ))}
                    </nav>

                    {/* Right side */}
                    <div className="flex items-center gap-3">
                        <div className="hidden md:flex flex-col items-end leading-tight">
                            <a
                                href={`tel:${COMPANY.phoneRaw}`}
                                data-testid="header-phone"
                                className="flex items-center gap-2 text-sm font-semibold text-brand-deep hover:text-brand-hover transition"
                            >
                                <Phone size={14} className="text-brand-silver" />
                                <span>{COMPANY.phone}</span>
                            </a>
                            <a
                                href={`tel:${COMPANY.phone2Raw}`}
                                data-testid="header-phone-2"
                                className="text-[11px] font-mono text-slate-500 hover:text-brand-deep transition mt-0.5"
                            >
                                {COMPANY.phone2} <span className="text-slate-400">(резерв)</span>
                            </a>
                        </div>
                        <button
                            onClick={() => setQuoteOpen(true)}
                            data-testid="header-quote-button"
                            className="hidden md:inline-flex items-center bg-brand-deep text-white px-5 py-3 text-xs font-bold uppercase tracking-wider hover:bg-brand-hover transition-colors"
                        >
                            Заказать проект
                        </button>
                        <button
                            data-testid="mobile-menu-toggle"
                            onClick={() => setOpen((v) => !v)}
                            className="lg:hidden p-2 text-brand-deep"
                            aria-label="Меню"
                        >
                            {open ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            {open && (
                <div className="lg:hidden border-t border-slate-200 bg-white" data-testid="mobile-nav">
                    <div className="container mx-auto px-6 py-6 space-y-1">
                        {NAV.map((item) => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                end={item.path === "/"}
                                onClick={() => setOpen(false)}
                                data-testid={`mobile-nav-link-${item.path.replace("/", "") || "home"}`}
                                className={({ isActive }) =>
                                    `block px-4 py-3 text-sm font-semibold uppercase tracking-wider ${
                                        isActive ? "bg-brand-deep text-white" : "text-slate-700 hover:bg-slate-100"
                                    }`
                                }
                            >
                                {item.label}
                            </NavLink>
                        ))}
                        <a
                            href={`tel:${COMPANY.phoneRaw}`}
                            className="block px-4 py-3 text-sm font-semibold text-brand-deep border-t border-slate-200 mt-3 pt-4"
                        >
                            {COMPANY.phone}
                        </a>
                        <a
                            href={`tel:${COMPANY.phone2Raw}`}
                            className="block px-4 py-2 text-xs font-mono text-slate-500"
                        >
                            {COMPANY.phone2} (резервный)
                        </a>
                        <button
                            onClick={() => { setOpen(false); setQuoteOpen(true); }}
                            data-testid="mobile-quote-button"
                            className="w-full bg-brand-deep text-white px-5 py-4 text-sm font-bold uppercase tracking-wider mt-2"
                        >
                            Заказать проект
                        </button>
                    </div>
                </div>
            )}

            <QuoteDialog open={quoteOpen} onOpenChange={setQuoteOpen} />
        </header>
    );
}

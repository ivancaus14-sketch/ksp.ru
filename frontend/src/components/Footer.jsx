import React from "react";
import { Link } from "react-router-dom";
import { COMPANY, NAV, LEGAL } from "../data/site";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export default function Footer() {
    return (
        <footer data-testid="site-footer" className="bg-brand-dark text-slate-300 relative overflow-hidden">
            <div className="absolute inset-0 grain pointer-events-none" />
            <div className="container mx-auto px-6 md:px-10 max-w-7xl py-20 relative">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
                    {/* Brand */}
                    <div className="md:col-span-5">
                        <Link to="/" className="flex items-center gap-3 mb-6">
                            <div className="relative w-12 h-12 bg-white flex items-center justify-center">
                                <span className="font-heading font-extrabold text-brand-deep text-lg">КС</span>
                                <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-brand-silver" />
                            </div>
                            <div>
                                <div className="font-heading font-extrabold uppercase text-white tracking-tight">
                                    КраснодарСталь Проект
                                </div>
                                <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-500">
                                    Металлоконструкции полного цикла
                                </div>
                            </div>
                        </Link>
                        <p className="text-slate-400 max-w-md text-sm leading-relaxed">
                            Производство, проектирование и монтаж металлоконструкций любой сложности.
                            Краснодарский край, Крым и вся Россия. С 1997 года в металле.
                        </p>
                    </div>

                    {/* Nav */}
                    <div className="md:col-span-3">
                        <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-brand-silver mb-5">
                            Навигация
                        </div>
                        <ul className="space-y-3">
                            {NAV.map((item) => (
                                <li key={item.path}>
                                    <Link
                                        to={item.path}
                                        data-testid={`footer-link-${item.path.replace("/", "") || "home"}`}
                                        className="text-slate-300 hover:text-white transition text-sm font-medium"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contacts */}
                    <div className="md:col-span-4">
                        <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-brand-silver mb-5">
                            Контакты
                        </div>
                        <ul className="space-y-4 text-sm">
                            <li className="flex items-start gap-3">
                                <Phone size={16} className="text-brand-silver mt-1 shrink-0" />
                                <div className="space-y-1">
                                    <a href={`tel:${COMPANY.phoneRaw}`} className="block hover:text-white transition" data-testid="footer-phone-1">
                                        {COMPANY.phone}
                                    </a>
                                    <a href={`tel:${COMPANY.phone2Raw}`} className="block hover:text-white transition" data-testid="footer-phone-2">
                                        {COMPANY.phone2} <span className="text-slate-500 text-xs">(резервный)</span>
                                    </a>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <Mail size={16} className="text-brand-silver mt-1 shrink-0" />
                                <a href={`mailto:${COMPANY.email}`} className="hover:text-white transition">
                                    {COMPANY.email}
                                </a>
                            </li>
                            <li className="flex items-start gap-3">
                                <MapPin size={16} className="text-brand-silver mt-1 shrink-0" />
                                <div className="space-y-2">
                                    {COMPANY.addresses.map((a) => (
                                        <div key={a.city}>
                                            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-silver">{a.city}</span>
                                            <div>{a.line}</div>
                                        </div>
                                    ))}
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <Clock size={16} className="text-brand-silver mt-1 shrink-0" />
                                <span>{COMPANY.workHours}</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Legal block */}
                <div className="border-t border-slate-800 mt-16 pt-10" data-testid="footer-legal">
                    <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-brand-silver mb-6">
                        Реквизиты компании
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-3 text-sm text-slate-400">
                        <div>
                            <span className="text-slate-500">Полное наименование:</span>{" "}
                            <span className="text-slate-200">{LEGAL.legalName}</span>
                        </div>
                        <div>
                            <span className="text-slate-500">Генеральный директор:</span>{" "}
                            <span className="text-slate-200">{LEGAL.director}</span>
                        </div>
                        <div>
                            <span className="text-slate-500">ИНН:</span>{" "}
                            <span className="font-mono text-slate-200">{LEGAL.inn}</span>
                        </div>
                        <div>
                            <span className="text-slate-500">ИНН руководителя:</span>{" "}
                            <span className="font-mono text-slate-200">{LEGAL.directorInn}</span>
                        </div>
                        <div>
                            <span className="text-slate-500">ОГРН:</span>{" "}
                            <span className="font-mono text-slate-200">{LEGAL.ogrn}</span>
                        </div>
                        <div>
                            <span className="text-slate-500">Дата регистрации:</span>{" "}
                            <span className="text-slate-200">{LEGAL.registeredDate}, {LEGAL.registeredCity}</span>
                        </div>
                        <div className="md:col-span-2">
                            <span className="text-slate-500">Юридический адрес:</span>{" "}
                            <span className="text-slate-200">{LEGAL.legalAddress}</span>
                        </div>
                    </div>
                </div>

                <div className="border-t border-slate-800 mt-10 pt-8 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-slate-500">
                    <div>© {new Date().getFullYear()} {LEGAL.legalName}. Все права защищены.</div>
                    <div className="font-mono uppercase tracking-[0.2em]">С 1997 года · Краснодарский край и Крым</div>
                </div>
            </div>
        </footer>
    );
}

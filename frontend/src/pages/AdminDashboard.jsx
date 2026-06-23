import React, { useEffect, useState, useCallback } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { api, getAdminToken, setAdminToken } from "../lib/api";
import { toast } from "sonner";
import { LogOut, RefreshCw, Trash2, Phone, Mail, Calendar, ArrowLeft } from "lucide-react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "../components/ui/select";

const STATUSES = [
    { id: "new", label: "Новая" },
    { id: "in_progress", label: "В работе" },
    { id: "done", label: "Закрыта" },
];

const SOURCE_LABEL = {
    contact: "Контакт-форма",
    calculator: "Калькулятор",
    quote: "Заказать проект",
    hero: "Hero CTA",
    services: "Услуги",
    leadmagnet: "Лид-магнит",
};

export default function AdminDashboard() {
    const navigate = useNavigate();
    const [leads, setLeads] = useState([]);
    const [stats, setStats] = useState({ total: 0, new: 0, in_progress: 0, done: 0 });
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState("all");

    const load = useCallback(async () => {
        setLoading(true);
        try {
            const [a, b] = await Promise.all([api.get("/leads"), api.get("/leads/stats")]);
            setLeads(a.data);
            setStats(b.data);
        } catch (err) {
            if (err?.response?.status === 401) {
                setAdminToken(null);
                navigate("/admin/login");
                return;
            }
            toast.error("Не удалось загрузить данные");
        } finally {
            setLoading(false);
        }
    }, [navigate]);

    useEffect(() => {
        if (!getAdminToken()) {
            navigate("/admin/login");
            return;
        }
        load();
    }, [load, navigate]);

    const updateStatus = async (id, status) => {
        try {
            await api.patch(`/leads/${id}`, { status });
            toast.success("Статус обновлён");
            load();
        } catch {
            toast.error("Ошибка");
        }
    };

    const remove = async (id) => {
        if (!window.confirm("Удалить заявку?")) return;
        try {
            await api.delete(`/leads/${id}`);
            toast.success("Удалено");
            load();
        } catch {
            toast.error("Ошибка");
        }
    };

    const logout = () => {
        setAdminToken(null);
        navigate("/admin/login");
    };

    const filtered = filter === "all" ? leads : leads.filter((l) => l.status === filter);

    return (
        <main data-testid="admin-dashboard" className="min-h-screen bg-slate-100">
            <Helmet>
                <title>Заявки · Admin · КраснодарСталь Проект</title>
                <meta name="robots" content="noindex, nofollow" />
            </Helmet>
            {/* Top bar */}
            <header className="bg-brand-deep text-white sticky top-0 z-30">
                <div className="container mx-auto px-6 md:px-10 max-w-7xl py-5 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link to="/" className="flex items-center gap-2 text-brand-silver hover:text-white text-xs font-mono uppercase tracking-[0.2em]">
                            <ArrowLeft size={14} />
                            На сайт
                        </Link>
                        <div className="h-6 w-px bg-white/20" />
                        <div>
                            <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-brand-silver">Admin Panel</div>
                            <div className="font-heading font-extrabold uppercase tracking-tight">КраснодарСталь Проект</div>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <button
                            onClick={load}
                            data-testid="admin-refresh"
                            className="px-4 py-2 text-xs font-bold uppercase tracking-wider border border-white/30 hover:bg-white hover:text-brand-deep transition inline-flex items-center gap-2"
                        >
                            <RefreshCw size={14} />
                            Обновить
                        </button>
                        <button
                            onClick={logout}
                            data-testid="admin-logout"
                            className="px-4 py-2 text-xs font-bold uppercase tracking-wider bg-white text-brand-deep hover:bg-brand-silver inline-flex items-center gap-2"
                        >
                            <LogOut size={14} />
                            Выйти
                        </button>
                    </div>
                </div>
            </header>

            <div className="container mx-auto px-6 md:px-10 max-w-7xl py-10">
                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-slate-200 mb-10">
                    {[
                        { num: stats.total, label: "Всего" },
                        { num: stats.new, label: "Новые" },
                        { num: stats.in_progress, label: "В работе" },
                        { num: stats.done, label: "Закрытые" },
                    ].map((s, i) => (
                        <div key={i} className="bg-white p-6">
                            <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-slate-500 mb-2">{s.label}</div>
                            <div className="font-heading font-extrabold text-3xl text-brand-deep">{s.num}</div>
                        </div>
                    ))}
                </div>

                {/* Filter */}
                <div className="flex flex-wrap items-center gap-2 mb-6">
                    <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-slate-500 mr-2">Фильтр:</span>
                    {[{ id: "all", label: "Все" }, ...STATUSES].map((s) => (
                        <button
                            key={s.id}
                            onClick={() => setFilter(s.id)}
                            data-testid={`admin-filter-${s.id}`}
                            className={`px-4 py-2 text-xs font-bold uppercase tracking-wider border transition ${
                                filter === s.id ? "bg-brand-deep text-white border-brand-deep" : "bg-white text-slate-700 border-slate-300 hover:border-brand-deep"
                            }`}
                        >
                            {s.label}
                        </button>
                    ))}
                </div>

                {/* List */}
                {loading ? (
                    <div className="bg-white p-10 text-center text-slate-500">Загрузка...</div>
                ) : filtered.length === 0 ? (
                    <div className="bg-white p-10 text-center text-slate-500" data-testid="admin-empty">
                        Заявок пока нет
                    </div>
                ) : (
                    <div className="space-y-3">
                        {filtered.map((l) => (
                            <div
                                key={l.id}
                                data-testid={`admin-lead-${l.id}`}
                                className="bg-white border border-slate-200 p-6 grid md:grid-cols-12 gap-4"
                            >
                                <div className="md:col-span-4">
                                    <div className="flex items-center gap-2 mb-2">
                                        <span className={`px-2 py-1 text-[10px] font-mono uppercase tracking-wider ${
                                            l.status === "new" ? "bg-amber-100 text-amber-800" :
                                            l.status === "in_progress" ? "bg-blue-100 text-blue-800" :
                                            "bg-emerald-100 text-emerald-800"
                                        }`}>
                                            {STATUSES.find((s) => s.id === l.status)?.label || l.status}
                                        </span>
                                        <span className="px-2 py-1 text-[10px] font-mono uppercase tracking-wider bg-slate-100 text-slate-600">
                                            {SOURCE_LABEL[l.source] || l.source}
                                        </span>
                                    </div>
                                    <div className="font-heading font-bold text-brand-deep text-lg">{l.name}</div>
                                    <div className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                                        <Calendar size={11} />
                                        {new Date(l.created_at).toLocaleString("ru-RU")}
                                    </div>
                                </div>
                                <div className="md:col-span-4 text-sm space-y-1">
                                    <div className="flex items-center gap-2">
                                        <Phone size={13} className="text-brand-steel" />
                                        <a href={`tel:${l.phone}`} className="text-brand-deep hover:underline">{l.phone}</a>
                                    </div>
                                    {l.email && (
                                        <div className="flex items-center gap-2">
                                            <Mail size={13} className="text-brand-steel" />
                                            <a href={`mailto:${l.email}`} className="text-brand-deep hover:underline">{l.email}</a>
                                        </div>
                                    )}
                                    {l.message && (
                                        <div className="text-slate-600 mt-2 text-sm leading-relaxed">{l.message}</div>
                                    )}
                                    {l.calc_data && (
                                        <div className="mt-2 p-3 bg-slate-50 border-l-2 border-brand-silver text-xs font-mono text-slate-700">
                                            Калькулятор: {l.calc_data.tons} т · оценка {Intl.NumberFormat("ru-RU", { style: "currency", currency: "RUB", maximumFractionDigits: 0 }).format(l.calc_data.estimate || 0)}
                                        </div>
                                    )}
                                </div>
                                <div className="md:col-span-4 flex flex-col gap-2 md:items-end">
                                    <Select value={l.status} onValueChange={(v) => updateStatus(l.id, v)}>
                                        <SelectTrigger data-testid={`admin-status-${l.id}`} className="rounded-none w-full md:w-48">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {STATUSES.map((s) => (
                                                <SelectItem key={s.id} value={s.id}>{s.label}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    <button
                                        onClick={() => remove(l.id)}
                                        data-testid={`admin-delete-${l.id}`}
                                        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-red-600 hover:text-red-700"
                                    >
                                        <Trash2 size={14} />
                                        Удалить
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </main>
    );
}

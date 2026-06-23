import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Lock } from "lucide-react";
import { api, setAdminToken } from "../lib/api";
import { toast } from "sonner";

export default function AdminLogin() {
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const submit = async (e) => {
        e.preventDefault();
        if (!password) return;
        setLoading(true);
        try {
            const { data } = await api.post("/admin/login", { password });
            setAdminToken(data.token);
            toast.success("Вход выполнен");
            navigate("/admin");
        } catch (err) {
            toast.error("Неверный пароль");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main data-testid="admin-login-page" className="min-h-screen bg-brand-dark text-white flex items-center justify-center px-6 relative overflow-hidden">
            <Helmet>
                <title>Admin · КраснодарСталь Проект</title>
                <meta name="robots" content="noindex, nofollow" />
            </Helmet>
            <div className="absolute inset-0 grain opacity-50 pointer-events-none" />
            <div className="w-full max-w-md relative">
                <div className="text-center mb-10">
                    <div className="w-14 h-14 bg-brand-silver flex items-center justify-center mx-auto mb-6">
                        <Lock className="text-brand-deep" size={22} />
                    </div>
                    <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-brand-silver mb-3">
                        Admin · КраснодарСталь Проект
                    </div>
                    <h1 className="font-heading font-extrabold uppercase tracking-tighter text-white text-3xl">
                        Вход в админ-панель
                    </h1>
                </div>

                <form onSubmit={submit} className="bg-brand-surface p-8 border-l-2 border-brand-silver space-y-5">
                    <div>
                        <label className="text-xs font-bold uppercase tracking-wider text-brand-silver mb-2 block">
                            Пароль администратора
                        </label>
                        <Input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            data-testid="admin-login-password"
                            placeholder="••••••••"
                            className="rounded-none h-12 bg-brand-dark border-slate-700 text-white"
                            autoFocus
                        />
                    </div>
                    <Button
                        type="submit"
                        disabled={loading}
                        data-testid="admin-login-submit"
                        className="w-full rounded-none bg-white text-brand-deep hover:bg-brand-silver h-12 font-bold uppercase tracking-wider"
                    >
                        {loading ? "Проверка..." : "Войти"}
                    </Button>
                </form>
            </div>
        </main>
    );
}

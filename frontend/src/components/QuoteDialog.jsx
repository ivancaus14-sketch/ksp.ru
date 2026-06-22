import React, { useState } from "react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from "./ui/dialog";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import { toast } from "sonner";
import { api } from "../lib/api";
import { ShieldCheck } from "lucide-react";

export default function QuoteDialog({ open, onOpenChange, defaultMessage = "", source = "quote" }) {
    const [form, setForm] = useState({ name: "", phone: "", email: "", message: defaultMessage });
    const [loading, setLoading] = useState(false);

    const submit = async (e) => {
        e.preventDefault();
        if (!form.name.trim() || !form.phone.trim()) {
            toast.error("Заполните имя и телефон");
            return;
        }
        setLoading(true);
        try {
            await api.post("/leads", { ...form, source });
            toast.success("Заявка отправлена. Мы перезвоним в течение 30 минут.");
            setForm({ name: "", phone: "", email: "", message: "" });
            onOpenChange(false);
        } catch (err) {
            toast.error("Не удалось отправить заявку. Попробуйте позже.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent
                data-testid="quote-dialog"
                className="sm:max-w-lg rounded-none border-0 p-0 bg-white overflow-hidden"
            >
                <div className="bg-brand-deep text-white p-6">
                    <DialogHeader>
                        <DialogTitle className="font-heading font-extrabold uppercase tracking-tight text-2xl text-white">
                            Заказать проект
                        </DialogTitle>
                        <DialogDescription className="text-slate-300 mt-2">
                            Оставьте контакты — инженер свяжется с вами в течение 30 минут.
                        </DialogDescription>
                    </DialogHeader>
                </div>
                <form onSubmit={submit} className="p-6 space-y-4">
                    <div>
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-2 block">Ваше имя *</label>
                        <Input
                            data-testid="quote-input-name"
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            placeholder="Иван Петров"
                            className="rounded-none border-slate-300 h-12"
                            required
                        />
                    </div>
                    <div>
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-2 block">Телефон *</label>
                        <Input
                            data-testid="quote-input-phone"
                            value={form.phone}
                            onChange={(e) => setForm({ ...form, phone: e.target.value })}
                            placeholder="+7 (___) ___-__-__"
                            className="rounded-none border-slate-300 h-12"
                            required
                        />
                    </div>
                    <div>
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-2 block">Email</label>
                        <Input
                            data-testid="quote-input-email"
                            type="email"
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                            placeholder="you@company.ru"
                            className="rounded-none border-slate-300 h-12"
                        />
                    </div>
                    <div>
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-2 block">Сообщение</label>
                        <Textarea
                            data-testid="quote-input-message"
                            value={form.message}
                            onChange={(e) => setForm({ ...form, message: e.target.value })}
                            placeholder="Опишите задачу: тип конструкции, объём, сроки..."
                            className="rounded-none border-slate-300 min-h-[100px]"
                        />
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                        <ShieldCheck size={14} className="text-brand-silver" />
                        Отправляя форму, вы соглашаетесь с обработкой персональных данных.
                    </div>
                    <Button
                        type="submit"
                        disabled={loading}
                        data-testid="quote-submit-button"
                        className="w-full rounded-none bg-brand-deep hover:bg-brand-hover text-white h-14 font-bold uppercase tracking-wider"
                    >
                        {loading ? "Отправка..." : "Отправить заявку"}
                    </Button>
                </form>
            </DialogContent>
        </Dialog>
    );
}

"""Resend email notification helper for admin alerts on new leads."""
from __future__ import annotations

import os
import asyncio
import logging
from html import escape
from pathlib import Path
from typing import Optional

from dotenv import load_dotenv
import resend

# Ensure .env is loaded even if this module is imported before server.py loads it.
load_dotenv(Path(__file__).parent / ".env")

logger = logging.getLogger(__name__)

RESEND_API_KEY = os.environ.get("RESEND_API_KEY", "").strip()
SENDER_EMAIL = os.environ.get("SENDER_EMAIL", "onboarding@resend.dev").strip()
ADMIN_EMAIL = os.environ.get("ADMIN_EMAIL", "").strip()

if RESEND_API_KEY:
    resend.api_key = RESEND_API_KEY

SOURCE_LABEL = {
    "contact": "Контакт-форма",
    "calculator": "Калькулятор стоимости",
    "quote": "Заказать проект",
    "hero": "Hero CTA",
    "services": "Страница услуг",
    "leadmagnet": "Лид-магнит (PDF чек-лист)",
}


def _row(label: str, value: str) -> str:
    return (
        f'<tr>'
        f'<td style="padding:8px 0;color:#94A3B8;font-family:Arial,sans-serif;'
        f'font-size:11px;text-transform:uppercase;letter-spacing:1.5px;width:140px;'
        f'vertical-align:top;">{escape(label)}</td>'
        f'<td style="padding:8px 0;color:#0F172A;font-family:Arial,sans-serif;'
        f'font-size:14px;line-height:1.5;">{value}</td>'
        f'</tr>'
    )


def _build_html(lead: dict) -> str:
    name = escape(lead.get("name", ""))
    phone = escape(lead.get("phone", "—"))
    email = escape(lead.get("email") or "—")
    message = escape(lead.get("message") or "—").replace("\n", "<br/>")
    source_raw = lead.get("source", "contact")
    source = escape(SOURCE_LABEL.get(source_raw, source_raw))
    created = escape(str(lead.get("created_at", "")))

    calc = lead.get("calc_data") or {}
    calc_block = ""
    if calc:
        tons = escape(str(calc.get("tons", "—")))
        estimate = calc.get("estimate")
        estimate_str = (
            f"{int(estimate):,} ₽".replace(",", " ") if isinstance(estimate, (int, float)) else "—"
        )
        calc_block = (
            f'<tr><td colspan="2" style="padding:16px 0 0;">'
            f'<div style="background:#F1F5F9;border-left:3px solid #94A3B8;padding:14px 16px;'
            f'font-family:Arial,sans-serif;font-size:13px;color:#334155;">'
            f'<div style="font-weight:bold;color:#0A2540;margin-bottom:6px;">'
            f'Расчёт калькулятора</div>'
            f'<div>Тоннаж: <b>{tons}</b> т · Ориентир: <b>{estimate_str}</b></div>'
            f'</div></td></tr>'
        )

    phone_link = (
        f'<a href="tel:{phone}" style="color:#0A2540;text-decoration:none;">{phone}</a>'
        if phone and phone != "—"
        else phone
    )
    email_link = (
        f'<a href="mailto:{email}" style="color:#0A2540;text-decoration:none;">{email}</a>'
        if email and email != "—"
        else email
    )

    return f"""<!doctype html>
<html lang="ru">
<head><meta charset="utf-8"/></head>
<body style="margin:0;padding:0;background:#F1F5F9;font-family:Arial,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F1F5F9;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0"
               style="max-width:600px;background:#FFFFFF;border:1px solid #E2E8F0;">
          <tr>
            <td style="background:#0A2540;padding:28px 32px;">
              <div style="color:#94A3B8;font-size:11px;letter-spacing:2.5px;text-transform:uppercase;margin-bottom:6px;">
                КраснодарСталь Проект · Новая заявка
              </div>
              <div style="color:#FFFFFF;font-size:22px;font-weight:800;letter-spacing:-0.5px;line-height:1.2;">
                Поступила новая заявка с сайта
              </div>
              <div style="margin-top:12px;display:inline-block;background:#94A3B8;color:#0A2540;
                          padding:4px 10px;font-size:11px;letter-spacing:1.5px;text-transform:uppercase;font-weight:bold;">
                {source}
              </div>
            </td>
          </tr>
          <tr>
            <td style="padding:24px 32px 32px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                {_row("Имя", f'<b>{name}</b>')}
                {_row("Телефон", phone_link)}
                {_row("Email", email_link)}
                {_row("Сообщение", message)}
                {_row("Время", created)}
                {calc_block}
              </table>
              <div style="margin-top:28px;padding-top:20px;border-top:1px solid #E2E8F0;
                          font-size:12px;color:#64748B;line-height:1.6;">
                Откройте админ-панель, чтобы изменить статус заявки или добавить комментарий.
              </div>
            </td>
          </tr>
          <tr>
            <td style="background:#0F172A;padding:18px 32px;color:#94A3B8;font-size:11px;
                       letter-spacing:1.5px;text-transform:uppercase;">
              Автоматическое уведомление · krasnodarstal-proekt.ru
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>"""


async def send_new_lead_notification(lead: dict, recipient: Optional[str] = None) -> bool:
    """Send admin notification about a new lead. Non-blocking, swallows errors."""
    if not RESEND_API_KEY:
        logger.info("RESEND_API_KEY missing — skipping email notification")
        return False
    to = recipient or ADMIN_EMAIL
    if not to:
        logger.info("ADMIN_EMAIL missing — skipping email notification")
        return False

    source_raw = lead.get("source", "contact")
    source_label = SOURCE_LABEL.get(source_raw, source_raw)
    name = lead.get("name", "Новый клиент")

    params = {
        "from": f"КраснодарСталь Проект <{SENDER_EMAIL}>",
        "to": [to],
        "subject": f"Новая заявка · {source_label} · {name}",
        "html": _build_html(lead),
        "reply_to": lead.get("email") if lead.get("email") else None,
    }
    params = {k: v for k, v in params.items() if v is not None}

    try:
        result = await asyncio.to_thread(resend.Emails.send, params)
        logger.info(f"Resend email sent: {result.get('id') if isinstance(result, dict) else result}")
        return True
    except Exception as e:  # noqa: BLE001
        logger.error(f"Resend email failed: {e}")
        return False

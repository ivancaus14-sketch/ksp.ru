"""Generates the lead magnet PDF: '10 ошибок при заказе металлоконструкций'."""
from pathlib import Path
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import mm
from reportlab.lib.colors import HexColor
from reportlab.lib.enums import TA_LEFT
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak,
)
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
import os

ROOT_DIR = Path(__file__).parent
PDF_PATH = ROOT_DIR / "static" / "checklist.pdf"

# Register DejaVu (Cyrillic-friendly) font shipped with reportlab/matplotlib if available
_DEJAVU_REGULAR_CANDIDATES = [
    "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    "/usr/share/fonts/dejavu/DejaVuSans.ttf",
]
_DEJAVU_BOLD_CANDIDATES = [
    "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
    "/usr/share/fonts/dejavu/DejaVuSans-Bold.ttf",
]

FONT_NAME = "DejaVu"
FONT_BOLD = "DejaVu-Bold"


def _register_fonts():
    reg = next((p for p in _DEJAVU_REGULAR_CANDIDATES if os.path.exists(p)), None)
    bold = next((p for p in _DEJAVU_BOLD_CANDIDATES if os.path.exists(p)), None)
    if reg:
        pdfmetrics.registerFont(TTFont(FONT_NAME, reg))
    if bold:
        pdfmetrics.registerFont(TTFont(FONT_BOLD, bold))
    return reg is not None, bold is not None


MISTAKES = [
    {
        "title": "Выбор подрядчика только по цене",
        "text": "Самое дешёвое предложение часто означает экономию на металле, сварке или антикоррозийной обработке. Проверяйте состав сметы, марку стали и наличие собственного производства.",
    },
    {
        "title": "Отсутствие разделов КМ и КМД",
        "text": "Без полноценной рабочей документации (КМ и КМД) изготовление превращается в импровизацию. Это приводит к переделкам, простоям и удорожанию объекта на 15–30%.",
    },
    {
        "title": "Игнорирование расчётов на ветровую и снеговую нагрузку",
        "text": "В Краснодарском крае ветровые нагрузки — до 38 кгс/м². Без расчётов конструкция может не пройти экспертизу или, что хуже, не выдержать первой же зимы.",
    },
    {
        "title": "Закупка металлопроката без сертификатов",
        "text": "Сталь без паспорта и сертификата завода — это рулетка. Просите оригинал сертификата качества на каждую партию и сверяйте маркировку.",
    },
    {
        "title": "Сварщики без аттестации НАКС",
        "text": "Швы — самое слабое место любой металлоконструкции. Аттестация НАКС, ультразвуковой контроль или рентген — обязательное требование для ответственных объектов.",
    },
    {
        "title": "Отсутствие штрафов за срыв сроков в договоре",
        "text": "Без чёткой фиксации сроков и санкций за их нарушение подрядчик не имеет финансовой мотивации сдавать объект вовремя. Прописывайте пени 0,1–0,3% в день.",
    },
    {
        "title": "Экономия на антикоррозийной защите",
        "text": "Грунтовка одним слоем вместо системы покрытий по ГОСТ 9.402 сокращает срок службы конструкции в 2–3 раза. Особенно критично у моря и в агрессивных средах.",
    },
    {
        "title": "Разрозненные подрядчики на проект, производство и монтаж",
        "text": "Когда три разные компании отвечают за свой кусок, любая ошибка превращается в перекладывание ответственности. Берите подрядчика полного цикла.",
    },
    {
        "title": "Нет авторского надзора при монтаже",
        "text": "Инженер-проектировщик должен сопровождать монтаж, особенно на сложных узлах. Это страхует от ошибок и ускоряет приёмку.",
    },
    {
        "title": "Не оговорена логистика и схема доставки",
        "text": "Крупногабаритные конструкции требуют согласования маршрутов, спецтехники и разгрузки. Игнорирование этого пункта приводит к простою бригад и аренде кранов «в воздух».",
    },
]


def build_pdf(force: bool = False) -> Path:
    """Generate the lead-magnet PDF if missing. Returns absolute path."""
    PDF_PATH.parent.mkdir(parents=True, exist_ok=True)
    if PDF_PATH.exists() and not force:
        return PDF_PATH

    has_regular, has_bold = _register_fonts()
    body_font = FONT_NAME if has_regular else "Helvetica"
    bold_font = FONT_BOLD if has_bold else "Helvetica-Bold"

    deep_blue = HexColor("#0A2540")
    steel = HexColor("#64748B")
    silver = HexColor("#94A3B8")

    doc = SimpleDocTemplate(
        str(PDF_PATH),
        pagesize=A4,
        leftMargin=20 * mm,
        rightMargin=20 * mm,
        topMargin=20 * mm,
        bottomMargin=20 * mm,
        title="10 ошибок при заказе металлоконструкций",
        author="КраснодарСталь Проект",
    )

    styles = getSampleStyleSheet()
    overline = ParagraphStyle(
        "overline", parent=styles["Normal"], fontName=bold_font, fontSize=8,
        textColor=steel, spaceAfter=8, leading=10,
    )
    h1 = ParagraphStyle(
        "h1", parent=styles["Title"], fontName=bold_font, fontSize=28,
        textColor=deep_blue, leading=32, alignment=TA_LEFT, spaceAfter=12,
    )
    intro = ParagraphStyle(
        "intro", parent=styles["Normal"], fontName=body_font, fontSize=11,
        textColor=HexColor("#334155"), leading=16, spaceAfter=14,
    )
    item_num = ParagraphStyle(
        "num", parent=styles["Normal"], fontName=bold_font, fontSize=16,
        textColor=silver, leading=18,
    )
    item_title = ParagraphStyle(
        "title", parent=styles["Normal"], fontName=bold_font, fontSize=13,
        textColor=deep_blue, leading=18, spaceAfter=4,
    )
    item_text = ParagraphStyle(
        "text", parent=styles["Normal"], fontName=body_font, fontSize=10.5,
        textColor=HexColor("#475569"), leading=15, spaceAfter=12,
    )
    cta_h = ParagraphStyle(
        "ctah", parent=styles["Normal"], fontName=bold_font, fontSize=14,
        textColor=HexColor("#FFFFFF"), leading=18,
    )
    cta_p = ParagraphStyle(
        "ctap", parent=styles["Normal"], fontName=body_font, fontSize=10,
        textColor=HexColor("#CBD5E1"), leading=14,
    )

    story = []

    story.append(Paragraph("ЧЕКЛИСТ · КРАСНОДАРСТАЛЬ ПРОЕКТ", overline))
    story.append(Paragraph("10 ошибок при заказе<br/>металлоконструкций", h1))
    story.append(Paragraph(
        "Эти ошибки повторяются на 8 из 10 объектов. Каждая из них стоит заказчику от 5% "
        "до 30% бюджета, нервов и месяцев простоя. Используйте чеклист, прежде чем "
        "подписать договор с подрядчиком.",
        intro,
    ))
    story.append(Spacer(1, 8))

    for i, m in enumerate(MISTAKES, 1):
        num = Paragraph(f"{i:02d}", item_num)
        body = [
            Paragraph(m["title"], item_title),
            Paragraph(m["text"], item_text),
        ]
        tbl = Table(
            [[num, body]],
            colWidths=[18 * mm, 142 * mm],
            style=TableStyle([
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ("LEFTPADDING", (0, 0), (-1, -1), 0),
                ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                ("TOPPADDING", (0, 0), (-1, -1), 0),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
            ]),
        )
        story.append(tbl)

    story.append(Spacer(1, 16))
    cta_tbl = Table(
        [[
            [
                Paragraph("Нужен надёжный подрядчик?", cta_h),
                Spacer(1, 4),
                Paragraph(
                    "КраснодарСталь Проект — производство, проектирование и монтаж полного цикла. "
                    "С 1997 года в металле. Цех в Анапе, завод в Краснодаре. Гарантия 5 лет.<br/>"
                    "Телефоны: +7 (988) 336-75-67 · +7 (988) 332-88-86<br/>"
                    "Email: krdstal.project@gmail.com",
                    cta_p,
                ),
            ]
        ]],
        colWidths=[170 * mm],
        style=TableStyle([
            ("BACKGROUND", (0, 0), (-1, -1), deep_blue),
            ("LEFTPADDING", (0, 0), (-1, -1), 14),
            ("RIGHTPADDING", (0, 0), (-1, -1), 14),
            ("TOPPADDING", (0, 0), (-1, -1), 14),
            ("BOTTOMPADDING", (0, 0), (-1, -1), 14),
            ("LINEABOVE", (0, 0), (-1, 0), 2, silver),
        ]),
    )
    story.append(cta_tbl)

    doc.build(story)
    return PDF_PATH


if __name__ == "__main__":
    p = build_pdf(force=True)
    print(f"Built: {p}")

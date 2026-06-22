# КраснодарСталь Проект — PRD

## Original problem statement
Корпоративный сайт для российской компании "КраснодарСталь Проект" (Краснодар) — производство, проектирование, монтаж металлоконструкций и продажа металлопроката. Полный список секций: hero, услуги, преимущества, портфолио с фильтрами и лайтбоксом, калькулятор стоимости, отзывы, контактная форма + карта, WhatsApp-кнопка. Адаптивный дизайн, индустриальный стиль, русский язык.

## User personas
- Промышленные заказчики и агрохолдинги: ищут проверенного подрядчика на крупные объекты.
- Девелоперы / архитекторы: нужны проектные расчёты и КМ/КМД.
- Частные заказчики: ангары, навесы, лестницы — короткие сроки.
- Внутренний админ: отслеживает входящие заявки.

## Architecture
- Backend: FastAPI + MongoDB. Все маршруты под /api.
  - POST /api/leads — создание заявки (publish endpoint)
  - GET /api/leads, PATCH /api/leads/{id}, DELETE /api/leads/{id}, GET /api/leads/stats — admin only (X-Admin-Token header)
  - POST /api/admin/login — авторизация по паролю из ENV
- Frontend: React 19 + react-router-dom v7 + Tailwind + shadcn/ui + sonner + lucide-react.
  - Layout: Header (sticky) + Outlet + Footer + WhatsAppButton.
  - Pages: Home, Services, Projects, About, Contacts, AdminLogin, AdminDashboard.
- ENV: ADMIN_PASSWORD=krasnodar2025 (backend/.env).

## Implemented (2026-06-22)
- ✅ Hero с CTA "Заказать проект" и "Рассчитать стоимость", trust-блок (15+, 540+, 280+, 320к м²)
- ✅ 4 услуги (производство, проектирование, монтаж, металлопрокат) + детальная страница /services
- ✅ Раздел преимуществ (6 пунктов)
- ✅ Портфолио (8 проектов, 4 категории, фильтр, lightbox с навигацией клавиатурой)
- ✅ Калькулятор: тип × материал × объём услуг × тоннаж → ориентировочная цена; заявка сохраняется с calc_data
- ✅ Отзывы (3 кейса B2B, переключение)
- ✅ Контактная форма + карта Яндекс + WhatsApp + телефон 8 988 336-75-67
- ✅ Footer с навигацией и контактами
- ✅ Sticky-header с мобильным меню
- ✅ Admin-панель: логин, список заявок, фильтр по статусу, изменение статуса (новая/в работе/закрыта), удаление, статистика
- ✅ Все формы записывают в БД (коллекция `leads`) с `source` (hero/quote/calculator/contact/services)
- ✅ Все интерактивные элементы имеют data-testid
- ✅ 100% pytest + e2e (16/16 backend, все frontend flows зелёные)

## Backlog (P1/P2)
- P1: Реальный email-уведомитель новых заявок (Resend / SendGrid)
- P1: Telegram-бот для уведомлений
- P1: SEO: sitemap.xml, robots.txt, OG-теги, JSON-LD (Organization, LocalBusiness)
- P2: Сертификаты/лицензии (страница с PDF)
- P2: Блог / новости компании
- P2: Личный кабинет клиента для отслеживания этапов
- P2: Интеграция с CRM (Битрикс24/amoCRM)
- P2: Многоязычность (EN для экспортных контрактов)
- P2: AlertDialog (shadcn) вместо window.confirm в админке
- P2: JWT-токен вместо bearer=password в админке

## Next tasks
1. Подключить SEO-разметку (sitemap, robots, JSON-LD)
2. Добавить email-нотификации админу при новой заявке
3. Загрузка реальных фото объектов клиента

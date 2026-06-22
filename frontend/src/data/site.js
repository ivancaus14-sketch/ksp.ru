// Site-wide static data
export const COMPANY = {
    name: "КраснодарСталь Проект",
    short: "КС Проект",
    phone: "+7 (988) 336-75-67",
    phoneRaw: "89883367567",
    whatsapp: "79883367567",
    email: "krdstal.project@gmail.com",
    address: "г. Краснодар, ст. Новотиторовская, ул. Крайняя, 2",
    addresses: [
        { city: "Краснодар", line: "ст. Новотиторовская, ул. Крайняя, 2" },
        { city: "Анапа", line: "Усатова Балка, ул. Маяковского, 1Б" },
    ],
    workHours: "Пн–Пт: 8:00 – 19:00, Сб: 9:00 – 15:00",
    years: 15,
    projects: 540,
    clients: 280,
    sqm: 320000,
};

export const NAV = [
    { path: "/", label: "Главная" },
    { path: "/services", label: "Услуги" },
    { path: "/projects", label: "Проекты" },
    { path: "/about", label: "О компании" },
    { path: "/contacts", label: "Контакты" },
];

export const SERVICES = [
    {
        id: "manufacturing",
        title: "Производство металлоконструкций",
        short: "Изготовление металлоконструкций любой сложности на собственной производственной базе.",
        full: "Собственный цех с современным сварочным и металлообрабатывающим оборудованием. Изготавливаем балки, фермы, колонны, опоры, лестницы, эстакады, ограждения и нестандартные изделия по чертежам заказчика. Контроль качества на каждом этапе, сертифицированные сварщики, отгрузка партиями любого объёма.",
        image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHw0fHxzdGVlbCUyMG1hbnVmYWN0dXJpbmclMjB3ZWxkaW5nfGVufDB8fHx8MTc4MjEzNDI3NHww&ixlib=rb-4.1.0&q=85",
        bullets: ["Балки, фермы, колонны", "Лестницы и площадки", "Резервуары и силосы", "Нестандартные изделия"],
    },
    {
        id: "design",
        title: "Проектирование",
        short: "Разработка КМ и КМД, рабочей документации и расчёты на прочность.",
        full: "Опытные инженеры-конструкторы выполняют разделы КМ и КМД в соответствии с СП 16.13330. Расчёты на прочность и устойчивость, BIM-моделирование, согласование с заказчиком и экспертизой. Передаём готовый комплект документации в производство — без потерь и переделок.",
        image: "https://images.pexels.com/photos/31197870/pexels-photo-31197870.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
        bullets: ["Разделы КМ и КМД", "BIM-моделирование", "Расчёты на прочность", "Авторский надзор"],
    },
    {
        id: "installation",
        title: "Производство + Монтаж",
        short: "Полный цикл: от чертежа до сданного объекта с гарантией.",
        full: "Берём на себя весь цикл работ: проектирование, изготовление, доставка, монтаж, окраска и сдача объекта. Собственные монтажные бригады и спецтехника. Работаем по Краснодарскому краю и всей России. Сдаём объекты в срок по договору.",
        image: "https://images.unsplash.com/photo-1508450859948-4e04fabaa4ea?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njl8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBpbmR1c3RyaWFsJTIwYnVpbGRpbmclMjBjb25zdHJ1Y3Rpb258ZW58MHx8fHwxNzgyMTM0Mjc0fDA&ixlib=rb-4.1.0&q=85",
        bullets: ["Производственно-складские здания", "Ангары и навесы", "Промышленные комплексы", "Сложные конструкции"],
    },
    {
        id: "rolled-metal",
        title: "Продажа металлопроката",
        short: "Прокат чёрных и оцинкованных металлов со склада в Краснодаре.",
        full: "Балка двутавровая, швеллер, уголок, труба профильная и круглая, лист горячекатаный и оцинкованный, арматура. Поставка со склада или под заказ. Резка в размер, доставка по югу России. Документы качества от заводов-производителей.",
        image: "https://images.unsplash.com/photo-1697698532634-ea59b636ccea?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA0MTJ8MHwxfHNlYXJjaHwxfHxyb2xsZWQlMjBtZXRhbCUyMHN0ZWVsJTIwZmFjdG9yeXxlbnwwfHx8fDE3ODIxMzQyNzd8MA&ixlib=rb-4.1.0&q=85",
        bullets: ["Балка, швеллер, уголок", "Лист и арматура", "Трубы профильные", "Резка и доставка"],
    },
];

export const PROJECTS = [
    {
        id: 1,
        title: "Производственный комплекс «АгроЮг»",
        category: "industrial",
        categoryLabel: "Промышленные",
        area: "12 400 м²",
        year: 2024,
        location: "Краснодарский край, ст. Динская",
        image: "https://images.unsplash.com/photo-1601074231509-dce351c05199?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njl8MHwxfHNlYXJjaHwzfHxtb2Rlcm4lMjBpbmR1c3RyaWFsJTIwYnVpbGRpbmclMjBjb25zdHJ1Y3Rpb258ZW58MHx8fHwxNzgyMTM0Mjc0fDA&ixlib=rb-4.1.0&q=85",
        description: "Каркас производственного цеха пролётом 36 м, грузоподъёмные краны 16 т.",
    },
    {
        id: 2,
        title: "Зерновой терминал в порту",
        category: "agricultural",
        categoryLabel: "АПК",
        area: "8 200 м²",
        year: 2024,
        location: "г. Новороссийск",
        image: "https://images.pexels.com/photos/34968698/pexels-photo-34968698.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
        description: "Металлокаркас зернового терминала и эстакады транспортёров.",
    },
    {
        id: 3,
        title: "Цех металлообработки",
        category: "industrial",
        categoryLabel: "Промышленные",
        area: "4 700 м²",
        year: 2023,
        location: "г. Краснодар",
        image: "https://images.unsplash.com/photo-1455165814004-1126a7199f9b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwyfHxzdGVlbCUyMG1hbnVmYWN0dXJpbmclMjB3ZWxkaW5nfGVufDB8fHx8MTc4MjEzNDI3NHww&ixlib=rb-4.1.0&q=85",
        description: "Производство и монтаж каркаса цеха с антресольным этажом.",
    },
    {
        id: 4,
        title: "Логистический центр «Юг-Транзит»",
        category: "commercial",
        categoryLabel: "Коммерческие",
        area: "21 000 м²",
        year: 2023,
        location: "г. Краснодар",
        image: "https://images.unsplash.com/photo-1563391017873-6e6beab67fed?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njl8MHwxfHNlYXJjaHw0fHxtb2Rlcm4lMjBpbmR1c3RyaWFsJTIwYnVpbGRpbmclMjBjb25zdHJ1Y3Rpb258ZW58MHx8fHwxNzgyMTM0Mjc0fDA&ixlib=rb-4.1.0&q=85",
        description: "Складской комплекс класса А: каркас, кровля, фасады, ворота.",
    },
    {
        id: 5,
        title: "Тепличный комплекс «Кубань-Агро»",
        category: "agricultural",
        categoryLabel: "АПК",
        area: "15 600 м²",
        year: 2022,
        location: "ст. Васюринская",
        image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=1200&auto=format&fit=crop&q=80",
        description: "Металлоконструкции теплиц 5-го поколения, опоры и фермы.",
    },
    {
        id: 6,
        title: "Торговый центр «Стальной»",
        category: "commercial",
        categoryLabel: "Коммерческие",
        area: "6 800 м²",
        year: 2024,
        location: "г. Армавир",
        image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&auto=format&fit=crop&q=80",
        description: "Каркас ТЦ с большими пролётами, остекление фасада.",
    },
    {
        id: 7,
        title: "Ангар сельхозтехники",
        category: "agricultural",
        categoryLabel: "АПК",
        area: "2 300 м²",
        year: 2023,
        location: "Краснодарский край",
        image: "https://images.unsplash.com/photo-1581094288338-2314dddb7ece?w=1200&auto=format&fit=crop&q=80",
        description: "Быстровозводимый ангар арочного типа под ключ.",
    },
    {
        id: 8,
        title: "Эстакада технологическая",
        category: "industrial",
        categoryLabel: "Промышленные",
        area: "1 800 п.м.",
        year: 2022,
        location: "г. Туапсе",
        image: "https://images.unsplash.com/photo-1567789884554-0b844b597180?w=1200&auto=format&fit=crop&q=80",
        description: "Технологические эстакады трубопроводов протяжённостью 1,8 км.",
    },
];

export const CATEGORIES = [
    { id: "all", label: "Все проекты" },
    { id: "industrial", label: "Промышленные" },
    { id: "agricultural", label: "АПК" },
    { id: "commercial", label: "Коммерческие" },
];

export const ADVANTAGES = [
    { num: "01", title: "Собственное производство", text: "Цех 4 800 м² в Краснодаре. Контроль качества от заготовки до отгрузки." },
    { num: "02", title: "Сроки по договору", text: "Фиксируем сроки и штрафы за их нарушение. За 15 лет не сорвали ни одного объекта." },
    { num: "03", title: "Полный цикл «под ключ»", text: "Проект → производство → монтаж → сдача. Один договор, один ответственный." },
    { num: "04", title: "Гарантия 5 лет", text: "Письменная гарантия на все металлоконструкции и монтажные работы." },
    { num: "05", title: "Аттестованные сварщики", text: "НАКС, контроль швов ультразвуком и рентгеном. Качество — основа всего." },
    { num: "06", title: "Работа по всей России", text: "База в Краснодаре, объекты от Калининграда до Дальнего Востока." },
];

export const TESTIMONIALS = [
    { company: "АО «АгроЮг»", role: "Главный инженер", name: "Сергей Бондаренко", text: "Сдали производственный комплекс на месяц раньше срока. Качество металлоконструкций безупречное — ни одного замечания при экспертизе." },
    { company: "ООО «Юг-Транзит»", role: "Технический директор", name: "Елена Котова", text: "Работали с КраснодарСталь Проект по логистическому центру 21 000 м². Команда профессионалов от КМ до сдачи объекта. Будем сотрудничать дальше." },
    { company: "ГК «Кубань-Агро»", role: "Руководитель проекта", name: "Дмитрий Орлов", text: "Сложный проект тепличного комплекса. Инженеры сами предложили решения, которые сэкономили нам 11% бюджета без потери надёжности." },
];

export const CALCULATOR_OPTIONS = {
    types: [
        { id: "frame", label: "Каркас здания / ангар", coef: 1.0 },
        { id: "beam", label: "Балки и колонны", coef: 0.9 },
        { id: "truss", label: "Фермы и перекрытия", coef: 1.15 },
        { id: "stairs", label: "Лестницы и площадки", coef: 1.25 },
        { id: "tank", label: "Резервуары и силосы", coef: 1.35 },
        { id: "other", label: "Нестандартная конструкция", coef: 1.4 },
    ],
    materials: [
        { id: "carbon", label: "Углеродистая сталь (Ст3)", coef: 1.0 },
        { id: "lowalloy", label: "Низколегированная (09Г2С)", coef: 1.12 },
        { id: "galvanized", label: "Оцинкованная сталь", coef: 1.28 },
        { id: "stainless", label: "Нержавеющая сталь", coef: 2.1 },
    ],
    services: [
        { id: "manufacture", label: "Только изготовление", coef: 1.0 },
        { id: "full", label: "Изготовление + монтаж", coef: 1.45 },
        { id: "design_full", label: "Проект + изготовление + монтаж", coef: 1.65 },
    ],
    // Base price per ton (RUB)
    basePricePerTon: 98000,
};

// Site-wide static data
export const COMPANY = {
    name: "КраснодарСталь Проект",
    legalName: 'ООО «Краснодарстальпроект»',
    short: "КС Проект",
    // Primary contact
    phone: "+7 (988) 336-75-67",
    phoneRaw: "89883367567",
    whatsapp: "79883367567",
    // Backup contact
    phone2: "+7 (988) 332-88-86",
    phone2Raw: "89883328886",
    email: "krdstal.project@gmail.com",
    address: "г. Краснодар, ст. Новотиторовская, ул. Крайняя, 2",
    addresses: [
        { city: "Краснодар", line: "ст. Новотиторовская, ул. Крайняя, 2", lat: 45.234, lon: 38.971 },
        { city: "Анапа", line: "Усатова Балка, ул. Маяковского, 1Б", lat: 44.929, lon: 37.380 },
    ],
    workHours: "Пн–Пт: 8:00 – 19:00, Сб: 9:00 – 15:00",
    years: 30,
    since: 1997,
    clients: 280,
};

export const LEGAL = {
    legalName: 'ООО «Краснодарстальпроект»',
    inn: "2301119229",
    ogrn: "1262300004185",
    legalAddress: "353454, Краснодарский край, г. Анапа, ул. Промышленная, д. 2, кв. 180",
    registeredDate: "4 февраля 2026 года",
    registeredCity: "г. Анапа (Краснодарский край)",
    director: "Чаус Иван Иванович",
    directorInn: "230110090749",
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
        full: "Собственный цех в Анапе и завод в Краснодаре с современным сварочным и металлообрабатывающим оборудованием. Изготавливаем балки, фермы, колонны, опоры, лестницы, эстакады, ограждения и нестандартные изделия по чертежам заказчика. Контроль качества на каждом этапе, сертифицированные сварщики, отгрузка партиями любого объёма.",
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
        full: "Берём на себя весь цикл работ: проектирование, изготовление, доставка, монтаж, окраска и сдача объекта. Собственные монтажные бригады и спецтехника. Работаем по Краснодарскому краю, Крыму и всей России. Сдаём объекты в срок по договору.",
        image: "https://images.unsplash.com/photo-1508450859948-4e04fabaa4ea?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njl8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBpbmR1c3RyaWFsJTIwYnVpbGRpbmclMjBjb25zdHJ1Y3Rpb258ZW58MHx8fHwxNzgyMTM0Mjc0fDA&ixlib=rb-4.1.0&q=85",
        bullets: ["Производственно-складские здания", "Ангары и навесы", "Промышленные комплексы", "Сложные конструкции"],
    },
    {
        id: "rolled-metal",
        title: "Продажа металлопроката",
        short: "Прокат чёрных и оцинкованных металлов со склада в Краснодаре и Анапе.",
        full: "Балка двутавровая, швеллер, уголок, труба профильная и круглая, лист горячекатаный и оцинкованный, арматура. Поставка со склада или под заказ. Резка в размер, доставка по югу России. Документы качества от заводов-производителей.",
        image: "https://images.unsplash.com/photo-1697698532634-ea59b636ccea?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA0MTJ8MHwxfHNlYXJjaHwxfHxyb2xsZWQlMjBtZXRhbCUyMHN0ZWVsJTIwZmFjdG9yeXxlbnwwfHx8fDE3ODIxMzQyNzd8MA&ixlib=rb-4.1.0&q=85",
        bullets: ["Балка, швеллер, уголок", "Лист и арматура", "Трубы профильные", "Резка и доставка"],
    },
];

export const PROJECTS = [
    {
        id: 1,
        title: "ЖК «Два Капитана»",
        category: "residential",
        categoryLabel: "Жилые",
        year: 2015,
        area: "20 000 м²",
        location: "г. Анапа",
        image: "https://customer-assets.emergentagent.com/job_industrial-metal-krd/artifacts/ifwwthzt_%D0%B6%D0%BA%20%D0%B4%D0%B2%D0%B0%20%D0%BA%D0%B0%D0%BF%D0%B8%D1%82%D0%B0%D0%BD%D0%B0.jpeg",
        involvement: ["Проектирование", "Расчёт металлических конструкций", "Строительство"],
        description: "Многоэтажный жилой комплекс «Два Капитана». Разработка проектной документации, расчёт несущих металлических конструкций и строительство объекта.",
    },
    {
        id: 2,
        title: "Часовня. Купол и звонница",
        category: "special",
        categoryLabel: "Особые объекты",
        year: 2009,
        location: "Краснодарский край",
        image: "https://customer-assets.emergentagent.com/job_industrial-metal-krd/artifacts/7p7iytfw_%D1%87%D0%B0%D1%81%D0%BE%D0%B2%D0%BD%D1%8F.jpeg",
        involvement: ["Проектирование", "Строительство", "Ввод в эксплуатацию"],
        description: "Полный цикл работ по часовне: проектирование, изготовление и монтаж металлоконструкций купола и звонницы, сдача объекта в эксплуатацию.",
    },
    {
        id: 3,
        title: "Отель «Жемчужина». Игровая зона",
        category: "commercial",
        categoryLabel: "Коммерческие",
        year: 2011,
        location: "г. Анапа",
        image: "https://customer-assets.emergentagent.com/job_industrial-metal-krd/artifacts/1083509w_%D1%80%D0%B0%D1%81%D1%87%D0%B5%D1%82%20%D0%BC%D0%B5%D1%82%D0%B0%D0%B0%D0%BB%D0%BB%20%D0%BA%D0%BE%D0%BD%D1%81%D1%82%D1%80%20%D0%B8%20%D1%8D%D0%BA%D1%81%D0%BF%D0%B5%D1%80%D1%82%D0%B8%D0%B7%D0%B0%20%D1%81%D0%BE%D1%80%D1%82%D0%B0%D0%BC%D0%B5%D0%BD%D1%82%D0%B0%20%D0%BC%D0%B5%D1%82%D0%B0%D0%BB%D0%BB%D0%B0%20%D0%BE%D1%82%D0%B5%D0%BB%D1%8C%20%D0%B6%D0%B5%D0%BC%D1%87%D1%83%D0%B6%D0%B8%D0%BD%D0%B0%20%D0%B8%D0%B3%D1%80%D0%BE%D0%B2%D0%B0%D1%8F%20%D0%B7%D0%BE%D0%BD%D0%B0%20%D0%B0%D0%BD%D0%B0%D0%BF%D0%B0.jpeg",
        involvement: ["Расчёт металлических конструкций", "Экспертиза сортамента металла"],
        description: "Расчёт несущих металлических конструкций отельного комплекса «Жемчужина» с игровой зоной. Экспертиза сортамента металлопроката.",
    },
    {
        id: 4,
        title: "Общественное здание с металлокаркасом",
        category: "commercial",
        categoryLabel: "Коммерческие",
        year: 2015,
        area: "450 м²",
        location: "г. Анапа",
        image: "https://customer-assets.emergentagent.com/job_industrial-metal-krd/artifacts/n1nnhs54_%D0%BF%D1%80%D0%BE%D0%B5%D0%BA%D1%82%D0%B8%D1%80%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D0%B5%20%D1%81%D1%82%D1%80%D0%BE%D0%B8%D1%82%D0%B5%D0%BB%D1%8C%D1%81%D1%82%D0%B2%D0%BE%20%D0%B2%D0%B2%D0%BE%D0%B4%20%D0%B2%20%D1%8D%D0%BA%D1%81%D0%BF%D0%BB%D1%83%D0%B0%D1%82%D0%B0%D1%86%D0%B8%D1%8E.jpeg",
        involvement: ["Проектирование", "Строительство", "Ввод в эксплуатацию"],
        description: "Полный цикл работ: проектирование, изготовление и монтаж металлокаркаса, сдача двухэтажного общественного здания в эксплуатацию.",
    },
    {
        id: 5,
        slug: "yacht-club-ushakov",
        title: "Яхт-клуб им. Адмирала Ушакова",
        category: "commercial",
        categoryLabel: "Коммерческие",
        year: 2015,
        area: "630 м²",
        location: "г. Анапа",
        image: "https://customer-assets.emergentagent.com/job_industrial-metal-krd/artifacts/jhdfa9jy_%D0%BF%D1%80%D0%BE%D0%B5%D0%BA%D1%82%D0%B8%D1%80%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D0%B5.jpeg",
        gallery: [
            "https://customer-assets.emergentagent.com/job_industrial-metal-krd/artifacts/jhdfa9jy_%D0%BF%D1%80%D0%BE%D0%B5%D0%BA%D1%82%D0%B8%D1%80%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D0%B5.jpeg",
            "https://customer-assets.emergentagent.com/job_industrial-metal-krd/artifacts/dffmrl8t_%D1%8F%D1%85%D1%82%20%D0%BA%D0%BB%D1%83%D0%B1%202.jpeg",
            "https://customer-assets.emergentagent.com/job_industrial-metal-krd/artifacts/nmlggk2i_%D1%8F%D1%85%D1%82%20%D0%BA%D0%BB%D1%83%D0%B1%201.jpeg",
            "https://customer-assets.emergentagent.com/job_industrial-metal-krd/artifacts/01s95c07_%D1%8F%D1%85%D1%82%20%D0%BA%D0%BB%D1%83%D0%B1%203.jpeg",
        ],
        involvement: ["Проектирование", "Расчёт металлических конструкций", "Изготовление металлоконструкций"],
        description: "Разработка проектной документации яхт-клуба им. Адмирала Ушакова — здания с металлокаркасом, панорамным остеклением и инфраструктурой береговой линии.",
        challenge: "Объект расположен непосредственно на песчаном пляже Анапы — это означало повышенные требования к коррозионной стойкости металлоконструкций (морской воздух) и фундаменту (нестабильное песчаное основание). Дополнительная сложность — большие пролёты остекления верхнего этажа и сложная геометрия восьмигранного «маяка» над крышей.",
        solution: "Запроектировали металлокаркас из низколегированной стали 09Г2С с расширенной системой антикоррозийной защиты (горячая оцинковка + двухкомпонентная полиуретановая эмаль). Сложный узел сходящихся балок «звёздочкой» в центре восьмигранника позволил перекрыть пролёт без промежуточных опор и сохранить чистоту интерьера. Все расчёты выполнены с запасом по ветровой нагрузке для морского побережья.",
        results: [
            "Полная проектная документация передана заказчику в срок",
            "Расчёт металлоконструкций под морскую агрессивную среду",
            "Узел восьмигранника без промежуточных опор",
            "Объект эксплуатируется с 2015 года без замечаний по металлу",
        ],
    },
    {
        id: 6,
        slug: "agoy-park",
        title: "ЖК «Агой Парк»",
        category: "residential",
        categoryLabel: "Жилые",
        year: 2013,
        area: "50 000 м²",
        location: "Туапсинский район, с. Агой",
        image: "https://customer-assets.emergentagent.com/job_industrial-metal-krd/artifacts/l197qsxm_%D0%BF%D1%80%D0%BE%D0%B5%D0%BA%D1%82%20%D0%B6%D0%BA%20%D0%B0%D0%B3%D0%BE%D0%B9%20%D0%BF%D0%B0%D1%80%D0%BA.jpeg",
        gallery: [
            "https://customer-assets.emergentagent.com/job_industrial-metal-krd/artifacts/l197qsxm_%D0%BF%D1%80%D0%BE%D0%B5%D0%BA%D1%82%20%D0%B6%D0%BA%20%D0%B0%D0%B3%D0%BE%D0%B9%20%D0%BF%D0%B0%D1%80%D0%BA.jpeg",
            "https://customer-assets.emergentagent.com/job_industrial-metal-krd/artifacts/moabnwg2_%D0%BF%D1%80%D0%BE%D0%B5%D0%BA%D1%82%20%D0%B6%D0%BA%20%D0%B0%D0%B3%D0%BE%D0%B9%20%D0%BF%D0%B0%D1%80%D0%BA%202.jpeg",
        ],
        involvement: ["Проектирование", "Расчёт металлических конструкций"],
        description: "Крупный жилой комплекс в Туапсинском районе на побережье Чёрного моря: 9 многоэтажных корпусов на 50 000 м², внутренняя инфраструктура с парком, бассейном и парковкой.",
        challenge: "Сейсмическая зона побережья Краснодарского края (до 8 баллов по шкале MSK-64), сложный горный рельеф с перепадами высот, морской климат с повышенной агрессивной средой. Требовалось обеспечить высокую сейсмостойкость многоэтажных корпусов без удорожания конструкций.",
        solution: "Разработана проектная документация на 9 жилых корпусов 11–16 этажей. Выполнен полный расчёт металлических узлов и связей с учётом сейсмики и ветровых нагрузок побережья. Архитектурное решение — Сигачев О.К., Сигачев В.О. КраснодарСталь Проект — раздел КМ, расчёт металлоконструкций.",
        results: [
            "Проектная документация на 9 корпусов общей площадью 50 000 м²",
            "Расчёты на сейсмостойкость до 8 баллов",
            "Полностью адаптировано под условия побережья",
            "Согласование с экспертизой пройдено с первого раза",
        ],
    },
];

export const CATEGORIES = [
    { id: "all", label: "Все проекты" },
    { id: "residential", label: "Жилые" },
    { id: "commercial", label: "Коммерческие" },
    { id: "special", label: "Особые объекты" },
];

export const ADVANTAGES = [
    { num: "01", title: "Собственное производство", text: "Цех в Анапе и завод в Краснодаре. Контроль качества от заготовки до отгрузки." },
    { num: "02", title: "Сроки по договору", text: "Фиксируем сроки и штрафы за их нарушение. С 1997 года не сорвали ни одного объекта." },
    { num: "03", title: "Полный цикл «под ключ»", text: "Проект → производство → монтаж → сдача. Один договор, один ответственный." },
    { num: "04", title: "Гарантия 5 лет", text: "Письменная гарантия на все металлоконструкции и монтажные работы." },
    { num: "05", title: "Аттестованные сварщики", text: "НАКС, контроль швов ультразвуком и рентгеном. Качество — основа всего." },
    { num: "06", title: "Краснодарский край и Крым", text: "Две производственные базы — в Краснодаре и Анапе. Работаем по всему югу России." },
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

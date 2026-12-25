/**
 * MARKAZLASHGAN LOYIHALAR RO'YXATI
 *
 * Yangi loyiha qo'shish uchun:
 * 1. (Ixtiyoriy) Loyiha rasmini `public/images/projects/` papkasiga tashlang (masalan: `my-app.jpg`).
 * 2. Quyidagi `projectsData` massiviga bitta yangi obyekt qo'shing:
 *
 * {
 *   id: "yangi-loyiha",
 *   index: "11",
 *   title: "Loyiha Nomi",
 *   category: "saas", // "saas" | "marketplace" | "backend" | "concept"
 *   featured: false,
 *   theme: "dark", // "dark" | "beige"
 *   image: "/images/projects/my-app.jpg", // ixtiyoriy (bo'lmasa null qoldiring)
 *   liveUrl: "https://example.vercel.app", // yoki null
 *   domainSlot: null, // masalan: "myproject.uz" yoki null
 *   botHandle: null, // masalan: "@my_bot" yoki null
 *   botUrl: null,
 *   year: "2026",
 *   role: { uz: "Full-Stack Dasturchi", ru: "Full-Stack разработчик", en: "Full-Stack Developer" },
 *   status: { uz: "Jonli · Startup", ru: "Онлайн · Startup", en: "Live · Startup" },
 *   tagline: { uz: "Qisqa tavsif.", ru: "Краткое описание.", en: "Short description." },
 *   description: { uz: "To'liq tavsif.", ru: "Полное описание.", en: "Full description." },
 *   highlights: { uz: ["Afzallik 1"], ru: ["Преимущество 1"], en: ["Highlight 1"] },
 *   stack: ["Next.js", "Tailwind CSS", "Supabase"],
 * }
 */

export const projectsData = [
  {
    id: "solargrid",
    index: "01",
    title: "SolarGrid",
    category: "saas",
    featured: true,
    theme: "beige",
    image: null,
    liveUrl: "https://solargrid-uz.vercel.app",
    domainSlot: "solargrid.uz",
    botHandle: "@solargridpro_bot",
    botUrl: "https://t.me/solargridpro_bot",
    year: "2025",
    role: {
      uz: "Full-Stack Dasturchi & Muallif",
      ru: "Full-Stack разработчик и автор",
      en: "Full-Stack Developer & Builder",
    },
    status: {
      uz: "Jonli · Startup Pitch",
      ru: "Онлайн · Startup Pitch",
      en: "Live · Startup Pitch",
    },
    tagline: {
      uz: "Tomda 3D quyosh panellarini rejalashtirish va energiya hisoblash platformasi.",
      ru: "3D-планировщик солнечных панелей на крыше и расчёт выработки энергии.",
      en: "3D solar panel roof-planning & energy estimation web platform.",
    },
    description: {
      uz: "Foydalanuvchilar tom yuzasiga quyosh panellarini 3D muhitda joylashtirishi, quvvat va tejamkorlikni real vaqtda hisoblashi hamda @solargridpro_bot orqali Pro obunani faollashtirishi mumkin bo'lgan startup loyiha.",
      ru: "Стартап-проект, позволяющий размещать солнечные панели на 3D-модели крыши, рассчитывать мощность и экономию, а также подключать Pro-подписку через @solargridpro_bot.",
      en: "Startup pitch web app enabling interactive 3D solar array placement on rooftops, real-time output and ROI estimation, paired with the @solargridpro_bot Telegram Pro subscription engine.",
    },
    highlights: {
      uz: [
        "Interaktiv 3D tom konfiguratori va avtomatik panel joylashuvi",
        "Supabase autentifikatsiya, ma'lumotlar bazasi va loyihalarni saqlash",
        "Telegram @solargridpro_bot orqali Pro obuna va to'lov oqimi",
      ],
      ru: [
        "Интерактивный 3D-конфигуратор крыши и расстановка панелей",
        "Supabase авторизация, база данных и сохранение расчётов",
        "Telegram-бот @solargridpro_bot для Pro-подписки и управления",
      ],
      en: [
        "Interactive 3D rooftop layout planner and output estimator",
        "Supabase auth, persistent storage, and real-time project saving",
        "Integrated @solargridpro_bot Telegram Pro subscription ecosystem",
      ],
    },
    stack: ["Next.js", "React", "Tailwind CSS", "Supabase", "Telegram Bot"],
  },
  {
    id: "mentorai",
    index: "02",
    title: "MentorAI",
    category: "saas",
    featured: true,
    theme: "dark",
    image: null,
    liveUrl: "https://mentoraiuz.vercel.app",
    domainSlot: null,
    botHandle: null,
    year: "2025",
    role: {
      uz: "Full-Stack Arxitektor",
      ru: "Full-Stack архитектор",
      en: "Full-Stack Architect",
    },
    status: {
      uz: "Jonli · EdTech Platforma",
      ru: "Онлайн · EdTech платформа",
      en: "Live · EdTech Platform",
    },
    tagline: {
      uz: "Litsey abituriyentlari uchun raqamli darslik va ko'p ovozli AI repetitor.",
      ru: "Платформа подготовки к лицею с цифровыми учебниками и многоголосым ИИ-тьютором.",
      en: "Exam prep platform with digital textbook readers & multi-voice AI tutoring.",
    },
    description: {
      uz: "Litseylarga tayyorlanayotgan o'quvchilar uchun interaktiv testlar, raqamli darslik o'quvchisi va bir nechta ovozli AI repetitor rejimlarini birlashtirgan zamonaviy ta'lim tizimi.",
      ru: "Интерактивная платформа подготовки к поступлению в лицеи с цифровым ридером учебников, тестированием и многоголосым ИИ-наставником.",
      en: "Interactive exam preparation ecosystem tailored for lyceum applicants, combining digital textbook readers, structured practice modules, and multi-voice AI tutoring.",
    },
    highlights: {
      uz: [
        "Tezkor raqamli darslik o'quvchi va boblar bo'yicha navigatsiya",
        "Ko'p ovozli AI repetitor yordamida mavzularni ovozli tushuntirish",
        "Minimalist, chalg'itmaydigan responsiv o'quv interfeysi",
      ],
      ru: [
        "Удобный цифровой ридер учебников с навигацией по главам",
        "Многоголосый ИИ-тьютор для живого объяснения сложных тем",
        "Минималистичный адаптивный интерфейс без лишнего шума",
      ],
      en: [
        "Clean digital textbook reader with instant chapter navigation",
        "Multi-voice AI tutoring experience for guided concept mastery",
        "Distraction-free, mobile-first editorial learning UI",
      ],
    },
    stack: ["Next.js", "React", "Tailwind CSS", "AI Voice", "REST API"],
  },
  {
    id: "fitarena-ai",
    index: "03",
    title: "FitArena AI",
    category: "saas",
    featured: true,
    theme: "dark",
    image: null,
    liveUrl: "https://fitarena-sigma.vercel.app",
    domainSlot: null,
    botHandle: null,
    year: "2025",
    role: {
      uz: "Full-Stack & Product Builder",
      ru: "Full-Stack и продукт-билдер",
      en: "Full-Stack & Product Builder",
    },
    status: {
      uz: "Jonli · Xakaton Pitch",
      ru: "Онлайн · Хакатон Pitch",
      en: "Live · Hackathon Pitch",
    },
    tagline: {
      uz: "Kamera orqali AI mashq sanagich va 1v1 sport duellari platformasi.",
      ru: "ИИ-счётчик упражнений через камеру и 1v1 фитнес-дуэли с рейтингами.",
      en: "Camera-based AI exercise counter & 1v1 duel platform with leaderboards.",
    },
    description: {
      uz: "Real vaqtda kamera orqali harakatlarni aniqlovchi AI sanagich, do'stlar bilan 1v1 bellashuvlar, hududiy reytinglar va mashg'ulot rejalarini o'z ichiga olgan xakaton saralash loyihasi.",
      ru: "Хакатон-проект: подсчёт повторений в реальном времени через камеру, онлайн-дуэли 1v1, региональные таблицы лидеров и планирование тренировок.",
      en: "Hackathon qualification pitch combining real-time camera-based AI rep counting, competitive 1v1 duels, regional leaderboards, and structured workout planning.",
    },
    highlights: {
      uz: [
        "Brauzer kamerasi orqali real vaqtda takrorlarni avtomatik sanash",
        "1v1 duel mexanikasi va hududiy leaderboard tizimi",
        "Shaxsiy mashg'ulot rejalari va natijalarni kuzatish paneli",
      ],
      ru: [
        "Автоматический подсчёт упражнений через камеру браузера",
        "Механика дуэлей 1v1 и региональная таблица лидеров",
        "Планирование тренировок и трекинг прогресса",
      ],
      en: [
        "Real-time browser camera rep counting with computer vision",
        "1v1 duel arena with live scoring and regional leaderboards",
        "Integrated workout planning and performance tracking",
      ],
    },
    stack: ["Next.js", "React", "Vision API", "Tailwind CSS", "Node.js"],
  },
  {
    id: "ustago",
    index: "04",
    title: "UstaGo",
    category: "marketplace",
    featured: true,
    theme: "beige",
    image: null,
    liveUrl: "https://ustago-drab.vercel.app",
    domainSlot: null,
    botHandle: "@UstaGo_pro_bot",
    botUrl: "https://t.me/UstaGo_pro_bot",
    year: "2025",
    role: {
      uz: "Full-Stack & Admin Arxitektor",
      ru: "Full-Stack и архитектор админ-панели",
      en: "Full-Stack & Admin Architect",
    },
    status: {
      uz: "Jonli · UZ / RU / EN",
      ru: "Онлайн · UZ / RU / EN",
      en: "Live · UZ / RU / EN",
    },
    tagline: {
      uz: "Super Admin panel va @UstaGo_pro_bot bilan uch tilli ustalar marketpleysi.",
      ru: "Трёхъязычный маркетплейс мастеров с Super Admin панелью и @UstaGo_pro_bot.",
      en: "Trilingual local tradespeople marketplace with Super Admin & Telegram bot.",
    },
    description: {
      uz: "O'zbek, rus va ingliz tillarida ishlovchi mahalliy ustalar marketpleysi. Supabase backend, Super Admin boshqaruv paneli va @UstaGo_pro_bot orqali buyurtma hamda Pro obuna jarayonlari avtomatlashtirilgan.",
      ru: "Маркетплейс проверенных мастеров на трёх языках (UZ/RU/EN). Supabase-бэкенд, Super Admin панель и интеграция с @UstaGo_pro_bot для управления заявками.",
      en: "Trilingual (UZ/RU/EN) local services marketplace engineered on Supabase with a full Super Admin moderation panel and @UstaGo_pro_bot integration.",
    },
    highlights: {
      uz: [
        "To'liq UZ / RU / EN lokalizatsiya va qulay qidiruv filtrlari",
        "Ustalarni tasdiqlash va tizimni nazorat qilish uchun Super Admin panel",
        "Supabase bazasi hamda @UstaGo_pro_bot bildirishnoma tizimi",
      ],
      ru: [
        "Полная локализация UZ / RU / EN и фильтрация по категориям",
        "Super Admin панель для модерации мастеров и заказов",
        "Supabase бэкенд и автоматизация через @UstaGo_pro_bot",
      ],
      en: [
        "Complete UZ / RU / EN localization with fast category filtering",
        "Super Admin dashboard for verification, metrics, and moderation",
        "Supabase backend paired with @UstaGo_pro_bot automation",
      ],
    },
    stack: ["Next.js", "Supabase", "Tailwind CSS", "Telegram Bot", "i18n"],
  },
  {
    id: "topflow",
    index: "05",
    title: "TopFlow",
    category: "marketplace",
    featured: true,
    theme: "dark",
    image: null,
    liveUrl: null,
    domainSlot: "topflow.uz",
    botHandle: null,
    year: "2025",
    role: {
      uz: "Asoschi & Full-Stack Dasturchi",
      ru: "Основатель и Full-Stack разработчик",
      en: "Founder & Full-Stack Developer",
    },
    status: {
      uz: "Ishlab chiqilmoqda · NFC + QR",
      ru: "В разработке · NFC + QR",
      en: "In Build · NFC + QR",
    },
    tagline: {
      uz: "Toshkent barbershop va kafelari uchun ko'p-tenantli NFC + QR platforma.",
      ru: "Мультитенантная NFC + QR система для барбершопов и кафе Ташкента.",
      en: "Multi-tenant NFC + QR landing system for Tashkent barbershops & cafés.",
    },
    description: {
      uz: "NTAG215 NFC kartalari va QR stikerlar bilan ishlaydigan multi-tenant Supabase veb-ilova hamda Super Admin panel. Bizneslar bir necha soniyada o'z sahifasi, menyusi va ijtimoiy tarmoq havolalarini boshqaradi.",
      ru: "Мультитенантное Supabase-приложение и Super Admin панель для NTAG215 NFC-карт и QR-стикеров в барбершопах и кафе Ташкента.",
      en: "Multi-tenant Supabase web platform and super-admin console paired with physical NTAG215 NFC cards and QR stickers built for Tashkent hospitality venues.",
    },
    highlights: {
      uz: [
        "NTAG215 NFC kartalar va QR stikerlarga biriktiriladigan tezkor sahifalar",
        "Har bir biznes uchun izolyatsiyalangan multi-tenant arxitektura",
        "Super Admin boshqaruv paneli va topflow.uz domen slot",
      ],
      ru: [
        "Мгновенные лендинги для NTAG215 NFC-карт и QR-стикеров",
        "Мультитенантная архитектура для сотен заведений",
        "Super Admin панель и зарезервированный домен topflow.uz",
      ],
      en: [
        "Instant landing experiences mapped to NTAG215 NFC cards & QR stickers",
        "Multi-tenant Supabase schema with venue-level isolation",
        "Super-admin console with reserved topflow.uz domain slot",
      ],
    },
    stack: ["Next.js", "Supabase", "NFC / NTAG215", "QR Engine", "Multi-Tenant"],
  },
  {
    id: "kompyuterxona",
    index: "06",
    title: "Kompyuterxona OS",
    category: "backend",
    featured: false,
    theme: "dark",
    image: null,
    liveUrl: "https://kampyuter.vercel.app",
    domainSlot: null,
    botHandle: null,
    year: "2024",
    role: {
      uz: "Full-Stack Dasturchi",
      ru: "Full-Stack разработчик",
      en: "Full-Stack Developer",
    },
    status: {
      uz: "Jonli · Boshqaruv Tizimi",
      ru: "Онлайн · Система учёта",
      en: "Live · Operations System",
    },
    tagline: {
      uz: "Kompyuterxona va gaming klublar uchun seans hamda kassa boshqaruv tizimi.",
      ru: "Система управления сессиями и операциями для игровых клубов.",
      en: "Operations & session management web system for gaming clubs.",
    },
    description: {
      uz: "Gaming klub va kompyuterxonalarda kompyuter bandligini, vaqt tariflarini, mijoz seanslarini va kunlik hisobotlarni tezkor boshqarishga mo'ljallangan veb-tizim.",
      ru: "Веб-система для контроля занятости ПК, тарифов по времени, клиентских сессий и ежедневной статистики компьютерных клубов.",
      en: "Web operations dashboard engineered for gaming clubs to manage station status, timed sessions, billing tiers, and daily operational analytics.",
    },
    highlights: {
      uz: [
        "Real vaqtga yaqin kompyuter holati va tarif taymerlari",
        "Administratorlar uchun qulay va tezkor klaviatura boshqaruvi",
        "Kunlik daromad va seanslar statistikasi",
      ],
      ru: [
        "Мониторинг занятости столов и таймеры тарифов",
        "Быстрый интерфейс для администраторов зала",
        "Учёт сессий и ежедневная сводка выручки",
      ],
      en: [
        "Live-feel station occupancy grid and session timers",
        "Fast operator workflow designed for club front-desks",
        "Daily revenue and session reporting views",
      ],
    },
    stack: ["React", "Next.js", "Tailwind CSS", "JavaScript", "Vercel"],
  },
  {
    id: "yurtim-catalog",
    index: "07",
    title: "Yurtim Catalog & Admin",
    category: "marketplace",
    featured: false,
    theme: "dark",
    image: null,
    liveUrl: null,
    domainSlot: null,
    botHandle: null,
    year: "2024",
    role: {
      uz: "Full-Stack Dasturchi",
      ru: "Full-Stack разработчик",
      en: "Full-Stack Developer",
    },
    status: {
      uz: "Yakunlangan · Full-Stack",
      ru: "Завершён · Full-Stack",
      en: "Completed · Full-Stack",
    },
    tagline: {
      uz: "Ichimliklar brendi uchun to'liq katalog va mahsulot boshqaruv paneli.",
      ru: "Full-Stack каталог напитков и административная панель управления.",
      en: "Full-stack product catalog and admin dashboard for beverages.",
    },
    description: {
      uz: "Mahsulotlarni toifalarga ajratish, tezkor ko'rib chiqish va administrator paneli orqali yangi pozitsiyalarni qo'shish/tahrirlash imkoniyatiga ega biznes katalog tizimi.",
      ru: "Каталог продукции с фильтрацией по категориям и защищённой админ-панелью для добавления, обновления и публикации позиций.",
      en: "Commercial beverage catalog paired with a full CRUD administration dashboard for managing SKUs, categories, media assets, and availability.",
    },
    highlights: {
      uz: [
        "Kategoriyalar bo'yicha toza va tezkor mahsulot vitrinasi",
        "To'liq CRUD admin paneli va rasm yuklash oqimi",
        "Mobil va desktop qurilmalar uchun moslashtirilgan dizayn",
      ],
      ru: [
        "Чистая витрина с быстрой фильтрацией по категориям",
        "Полноценная CRUD-админка и загрузка изображений",
        "Адаптивная вёрстка для мобильных и десктопа",
      ],
      en: [
        "Refined storefront catalog with instant category filtering",
        "Complete CRUD admin dashboard with media uploads",
        "Responsive layout optimized for wholesale & retail buyers",
      ],
    },
    stack: ["React", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
  },
  {
    id: "smartsavdo",
    index: "08",
    title: "SmartSavdo",
    category: "marketplace",
    featured: false,
    theme: "dark",
    image: null,
    liveUrl: null,
    domainSlot: null,
    botHandle: null,
    year: "2024",
    role: {
      uz: "Frontend & Full-Stack",
      ru: "Frontend и Full-Stack",
      en: "Frontend & Full-Stack",
    },
    status: {
      uz: "Yakunlangan · E-Commerce",
      ru: "Завершён · E-Commerce",
      en: "Completed · E-Commerce",
    },
    tagline: {
      uz: "Filtrlar, savat, mavzu almashtirish va CRUD adminli zamonaviy do'kon.",
      ru: "Интернет-магазин на React и Tailwind с фильтрами, корзиной и CRUD-админкой.",
      en: "React & Tailwind storefront with filtering, cart, themes & CRUD admin.",
    },
    description: {
      uz: "Zamonaviy e-commerce interfeysi: dinamik mahsulot filtrlari, savat boshqaruvi, yorug'/qorong'u mavzu rejimi va mahsulotlarni boshqarish uchun CRUD paneli.",
      ru: "Современная e-commerce витрина с динамической фильтрацией, корзиной, переключением тем оформления и CRUD-панелью администратора.",
      en: "Modern e-commerce web app featuring dynamic multi-criteria filtering, interactive cart state, light/dark theme switching, and a built-in CRUD admin panel.",
    },
    highlights: {
      uz: [
        "Narx va kategoriya bo'yicha bir zumda filtrlash",
        "Savat holatini saqlash va buyurtma jarayoni",
        "Theme switcher hamda mahsulotlar CRUD boshqaruv paneli",
      ],
      ru: [
        "Мгновенная фильтрация по категориям и цене",
        "Управление корзиной с сохранением состояния",
        "Переключение тем и встроенная CRUD-панель",
      ],
      en: [
        "Instant filtering across categories, pricing, and search",
        "Persistent shopping cart and streamlined checkout UI",
        "Light/dark theme switching plus CRUD inventory panel",
      ],
    },
    stack: ["React", "Tailwind CSS", "JavaScript", "State Mgmt", "CRUD"],
  },
  {
    id: "eduhub-backend",
    index: "09",
    title: "EduHub Backend",
    category: "backend",
    featured: false,
    theme: "dark",
    image: null,
    liveUrl: null,
    domainSlot: null,
    botHandle: null,
    year: "2024",
    role: {
      uz: "Backend Arxitektor",
      ru: "Backend архитектор",
      en: "Backend Architect",
    },
    status: {
      uz: "Arxitektura · REST API",
      ru: "Архитектура · REST API",
      en: "Architecture · REST API",
    },
    tagline: {
      uz: "JWT, RBAC, sessiyalar va Multer bilan himoyalangan Express.js + MongoDB API.",
      ru: "Защищённый Express.js + MongoDB бэкенд с JWT, RBAC, сессиями и Multer.",
      en: "Express.js + MongoDB API with JWT auth, RBAC, sessions & Multer uploads.",
    },
    description: {
      uz: "Xavfsizlik va kengaytiriluvchanlikka qaratilgan backend tizimi: Access/Refresh JWT tokenlar, rollarga asoslangan ruxsatlar (RBAC), sessiya va dark-mode cookie'lar, Helmet, CORS, bcrypt va Multer fayl yuklash.",
      ru: "Надёжная серверная архитектура с Access/Refresh JWT, ролевой моделью доступа (RBAC), сессиями, cookie для темы, Helmet, CORS, bcrypt и загрузкой файлов через Multer.",
      en: "Security-hardened Express.js & MongoDB backend featuring Access/Refresh JWT authentication, role-based access control (RBAC), sessions, dark-mode cookies, CRUD endpoints, and Multer file uploads.",
    },
    highlights: {
      uz: [
        "JWT Access & Refresh token aylanishi hamda bcrypt parol xeshlash",
        "RBAC rollar (Admin / O'qituvchi / O'quvchi) va sessiya boshqaruvi",
        "Helmet, CORS, dark-mode cookie va Multer fayl yuklash moduli",
      ],
      ru: [
        "JWT Access/Refresh токены и безопасное хеширование bcrypt",
        "RBAC разграничение ролей и управление сессиями",
        "Helmet, CORS, cookie темы и загрузка медиа через Multer",
      ],
      en: [
        "JWT Access & Refresh token rotation with bcrypt password hashing",
        "Granular RBAC permissions alongside session & cookie state",
        "Hardened with Helmet, CORS, and Multer upload pipelines",
      ],
    },
    stack: ["Node.js", "Express.js", "MongoDB", "JWT / RBAC", "Multer"],
  },
  {
    id: "phone-reseller-3d",
    index: "10",
    title: "3D Phone Reseller Simulator",
    category: "concept",
    featured: false,
    theme: "dark",
    image: null,
    liveUrl: null,
    domainSlot: null,
    botHandle: null,
    year: "2025",
    role: {
      uz: "Konsept & 3D Dasturchi",
      ru: "Концепт и 3D-разработчик",
      en: "Concept & 3D Developer",
    },
    status: {
      uz: "Konsept · Dev Showcase",
      ru: "Концепт · Dev Showcase",
      en: "Concept · Dev Showcase",
    },
    tagline: {
      uz: "Birinchi shaxs va mobil qurilmalarga mos 3D telefon savdosi simulyatori.",
      ru: "Концепт 3D-симулятора перепродажи смартфонов от первого лица.",
      en: "3D first-person & mobile-friendly simulation game concept.",
    },
    description: {
      uz: "Mobil qurilmalarda silliq ishlashga yo'naltirilgan birinchi shaxs ko'rinishidagi 3D simulyator konsepti — telefonlarni baholash, savdolashish va do'konni rivojlantirish mexanikasi.",
      ru: "Игровой концепт 3D-симулятора перепродажи смартфонов с видом от первого лица, оптимизированный для мобильных устройств и браузера.",
      en: "First-person 3D simulation game concept engineered for mobile-friendly performance, modeling device inspection, negotiation, and inventory growth.",
    },
    highlights: {
      uz: [
        "Brauzer va mobil qurilmalarga mos yengil 3D sahna arxitekturasi",
        "Birinchi shaxs kamera boshqaruvi va interaktiv buyum inspeksiyasi",
        "Iqtisodiy sikl: sotib olish, ta'mirlash, baholash va qayta sotish",
      ],
      ru: [
        "Лёгкая 3D-сцена для плавной работы в браузере и на смартфонах",
        "Камера от первого лица и интерактивный осмотр устройств",
        "Игровая экономика: покупка, оценка и перепродажа",
      ],
      en: [
        "Lightweight WebGL scene optimized for mobile & desktop browsers",
        "First-person camera controls and interactive item inspection",
        "Core reseller loop: sourcing, grading, pricing, and resale",
      ],
    },
    stack: ["Three.js", "JavaScript", "WebGL", "Game Loop", "Mobile UX"],
  },
];

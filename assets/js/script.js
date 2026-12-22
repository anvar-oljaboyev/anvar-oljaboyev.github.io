"use strict";

/* =====================================================================
   #script.js — ANVAR O'LJABOYEV | AI DEVELOPER PORTFOLIO (2027)
   =====================================================================
   Ushbu fayl quyidagi funksiyalarni bajaradi:
   1. 4 tilli (UZ, EN, RU, TJ) tarjima tizimi va localStorage da saqlash.
   2. Bo'limlar (About, Resume, Portfolio, Blog, Contact) orasida o'tish.
   3. Mobil sidebar va til tanlash menyusini ochish/yopish.
   4. Loyihalarni massivdan chizish va kategoriya bo'yicha filtrlash.
   5. Blog (hozircha bo'sh) va sertifikatlar bo'limlarini boshqarish.
   6. Nusxa olish (Copy) tugmalari va toast bildirishnomalar.
   7. Aloqa formasini tekshirish (validatsiya) va email qoralamasini tayyorlash.
   ===================================================================== */


/* =====================================================================
   1. SOZLAMALAR VA DOIMIY MA'LUMOTLAR
   ===================================================================== */

// localStorage kaliti — tanlangan tilni brauzerda eslab qolish uchun
const STORAGE_LANG_KEY = "anvar_portfolio_lang";

// Standart (asosiy) til — o'zbek tili
const DEFAULT_LANG = "uz";

// Aloqa uchun asosiy email manzil
const CONTACT_EMAIL = "anvaroljaboyev05@gmail.com";


/* =====================================================================
   2. LOYIHALAR RO'YXATI (YANGI LOYIHA QO'SHISH UCHUN SHU MASSIVGA QO'SHING)
   =====================================================================
   Har bir obyekt maydonlari:
   - id: loyihaning takrorlanmas nomi
   - category: "ai" yoki "bot" (filtrlash uchun)
   - status: "completed" (tayyor) yoki "in-progress" (deyarli tayyor)
   - image: rasm yo'li (masalan: "./assets/images/ziyo-ai.png"). Bo'sh bo'lsa grafik preview chiqadi.
   - tags: texnologiya teglari
   - githubUrl: GitHub havolasi (bo'sh bo'lsa tugma "tez orada" holatida ko'rinadi)
   - demoUrl: Live Demo havolasi (bo'sh bo'lsa tugma "tez orada" holatida ko'rinadi)
   - title / description: 4 tildagi nomi va tavsifi
*/
const PROJECTS = [
  {
    id: "ai-bot",
    category: "bot",
    status: "completed",
    image: "",
    tags: ["AI", "Python", "Bot"],
    githubUrl: "",
    demoUrl: "",
    previewLabel: "AI • BOT",
    title: {
      uz: "AI-Bot",
      en: "AI-Bot",
      ru: "AI-Bot",
      tj: "AI-Bot",
    },
    description: {
      uz: "To'liq ishlaydigan sun'iy intellektga asoslangan bot loyihasi. Foydalanuvchilar bilan qulay muloqot va vazifalarni avtomatlashtirish uchun yaratilgan.",
      en: "A fully working AI-powered bot project designed for convenient user interaction and practical task automation.",
      ru: "Полностью рабочий проект бота на базе искусственного интеллекта для удобного взаимодействия и автоматизации задач.",
      tj: "Лоиҳаи пурра фаъоли бот дар асоси зеҳни сунъӣ, ки барои муоширати қулай ва автоматикунонии вазифаҳо сохта шудааст.",
    },
  },
  {
    id: "ziyo-ai",
    category: "ai",
    status: "in-progress",
    image: "",
    tags: ["AI", "Python", "Machine Learning"],
    githubUrl: "",
    demoUrl: "",
    previewLabel: "ZIYO • AI",
    title: {
      uz: "ZIYO-AI",
      en: "ZIYO-AI",
      ru: "ZIYO-AI",
      tj: "ZIYO-AI",
    },
    description: {
      uz: "Deyarli yakunlangan sun'iy intellekt loyihasi. Zamonaviy AI texnologiyalari orqali foydali va amaliy yechim taqdim etishga qaratilgan.",
      en: "An almost completed artificial intelligence project focused on delivering practical and useful AI-driven solutions.",
      ru: "Почти завершённый проект в области искусственного интеллекта, направленный на создание практичных и полезных решений.",
      tj: "Лоиҳаи қариб анҷомёфтаи зеҳни сунъӣ, ки ба пешниҳоди роҳҳои амалӣ ва муфид тавассути технологияҳои муосири AI равона шудааст.",
    },
  },
];


/* =====================================================================
   3. BLOG MAQOLALARI (HOZIRCHA BUTUNLAY BO'SH)
   =====================================================================
   Kelajakda maqola qo'shish uchun shu massiv ichiga obyekt qo'shing:
   {
     date: "2027-01-15",
     tag: "AI",
     url: "https://...",
     title: { uz: "...", en: "...", ru: "...", tj: "..." },
     excerpt: { uz: "...", en: "...", ru: "...", tj: "..." }
   }
*/
const BLOG_POSTS = [];


/* =====================================================================
   4. SERTIFIKATLAR VA YUTUQLAR (KEYINCHALIK SHU YERGA QO'SHILADI)
   =====================================================================
   Misol:
   {
     year: "2026",
     issuer: "Platforma nomi",
     title: { uz: "...", en: "...", ru: "...", tj: "..." }
   }
*/
const CERTIFICATES = [];


/* =====================================================================
   5. MARKAZLASHTIRILGAN TARJIMALAR LUG'ATI (UZ, EN, RU, TJ)
   ===================================================================== */
const translations = {
  // ---------------- O'ZBEK TILI (ASOSIY) ----------------
  uz: {
    meta_title: "Anvar O'ljaboyev | Aspiring AI Developer",
    meta_description:
      "Anvar O'ljaboyev — Aspiring AI Developer portfoliysi. Python, Machine Learning, Deep Learning, Data Science va Software Engineering.",
    aria_lang_btn: "Tilni tanlash",

    role_title: "Aspiring AI Developer",
    status_label: "SamDU • 3-kurs talabasi",
    show_contacts: "Aloqalarni ko'rsatish",
    hide_contacts: "Aloqalarni yopish",
    label_email: "Email",
    label_phone: "Telefon",
    label_location: "Yashash joyi",
    location_value: "Jizzax viloyati, O'zbekiston",

    nav_about: "Men haqimda",
    nav_resume: "Rezyume",
    nav_portfolio: "Loyihalar",
    nav_blog: "Blog",
    nav_contact: "Aloqa",

    about_eyebrow: "// 01 — PROFIL",
    about_title: "Men haqimda",
    bio_p1:
      "Men sun’iy intellekt va dasturiy ta’minot ishlab chiqishga qiziquvchi, doimiy o‘rganish va rivojlanishga intiluvchi dasturchiman. Asosiy e’tiborim Python, Machine Learning, Deep Learning va AI texnologiyalariga qaratilgan.",
    bio_p2:
      "Amaliy loyihalar yaratish orqali bilimlarimni mustahkamlab, zamonaviy va foydali AI yechimlarini ishlab chiqishni maqsad qilganman.",

    stat_edu_val: "3-kurs",
    stat_edu_lbl: "SamDU • Dasturiy injiniring",
    stat_proj_val: "2 ta",
    stat_proj_lbl: "Asosiy AI loyiha",
    stat_lang_val: "3 ta",
    stat_lang_lbl: "Dasturlash tili (Python, C++, SQL)",

    services_title: "Nimalar bilan shug'ullanaman",
    serv_ai_title: "AI & Machine Learning",
    serv_ai_desc:
      "Sun'iy intellekt va mashinani o'rganish asoslarini chuqur o'rganib, amaliy AI yechimlar yaratish.",
    serv_dl_title: "Deep Learning",
    serv_dl_desc:
      "Neyron tarmoqlar va chuqur o'rganish yondashuvlari ustida izlanish va bilimni bosqichma-bosqich rivojlantirish.",
    serv_python_title: "Python & Data Science",
    serv_python_desc:
      "Python yordamida foydali skriptlar, botlar, avtomatlashtirish va ma'lumotlar bilan ishlash.",
    serv_backend_title: "Backend Development",
    serv_backend_desc:
      "SQL va dasturiy injiniring asoslariga tayanib, tartibli va ishonchli server qismini o'rganish va qurish.",

    interests_title: "Texnologiyalar va qiziqishlar",
    goals_title: "Kelajakdagi maqsad",
    goals_desc:
      "Professional AI Developer bo'lish, Python va sun'iy intellekt texnologiyalarini chuqur o'rganish, Machine Learning va Deep Learning bo'yicha bilimlarni rivojlantirish hamda amaliy va foydali AI loyihalar yaratish.",

    resume_eyebrow: "// 02 — REZYUME",
    resume_title: "Rezyume",
    education_title: "Ta'lim",
    edu_samdu: "Samarqand davlat universiteti (SamDU)",
    edu_samdu_year: "Hozirgi vaqt — 3-kurs talabasi",
    edu_samdu_desc:
      "Dasturiy injiniring (Software Engineering) yo'nalishi bo'yicha tahsil olayapman.",

    journey_title: "O'rganish yo'li va amaliyot",
    journey_ai_title: "AI va Machine Learning bo'yicha mustaqil rivojlanish",
    journey_ai_period: "Davom etmoqda",
    journey_ai_desc:
      "Python, Machine Learning, Deep Learning va Data Science yo'nalishlarini amaliy loyihalar (AI-Bot, ZIYO-AI) orqali mustahkamlash.",
    journey_se_title: "Dasturlash asoslari va ma'lumotlar bazalari",
    journey_se_period: "Universitet va amaliy mashg'ulotlar",
    journey_se_desc:
      "C++, Python va SQL tillarida algoritmlar, ma'lumotlar tuzilmalari va dasturiy ta'minot muhandisligi asoslari.",

    skills_title: "Dasturlash tillari",
    level_intermediate: "O'rtacha",
    focus_title: "Asosiy qiziqish va rivojlanish yo'nalishlari",
    certs_title: "Sertifikatlar va yutuqlar",
    certs_empty_text:
      "Sertifikatlar va yutuqlar mavjud — tez orada ushbu bo'limga qo'shiladi.",

    portfolio_eyebrow: "// 03 — LOYIHALAR",
    portfolio_title: "Loyihalar",
    filter_all: "Barchasi",
    filter_ai: "AI Loyihalar",
    filter_bot: "Botlar",
    status_completed: "To'liq ishlaydi",
    status_in_progress: "Deyarli yakunlangan",
    btn_github: "GitHub",
    btn_demo: "Live Demo",
    link_pending_title: "Havola keyinchalik qo'shiladi",
    more_projects_title: "Yangi loyihalar tez kunda",
    more_projects_desc:
      "Keyingi AI va dasturiy ta'minot loyihalari tayyor bo'lishi bilan shu yerda e'lon qilinadi.",

    blog_eyebrow: "// 04 — BLOG",
    blog_title: "Blog",
    empty_blog_badge: "Hozircha bo'sh",
    empty_blog_title: "Maqolalar tez orada joylanadi",
    empty_blog_desc:
      "Hozircha bu bo'limda maqolalar yo'q. Tez orada sun'iy intellekt, Python, Machine Learning va dasturlash tajribalarim haqida foydali maqolalar bilan bo'lishaman.",
    read_more: "O'qish",

    contact_eyebrow: "// 05 — ALOQA",
    contact_title: "Aloqa",
    contact_intro:
      "Loyiha, hamkorlik yoki o'rganish bo'yicha savollaringiz bo'lsa, quyidagi kanallar orqali bog'lanishingiz mumkin.",
    btn_copy: "Nusxa olish",
    copied_toast: "Nusxa olindi!",
    copy_fail_toast: "Nusxa olib bo'lmadi.",

    form_title: "Xabar yuborish",
    label_name: "Ismingiz",
    ph_name: "Masalan: Sardor",
    label_email_input: "Email manzilingiz",
    ph_email: "siz@example.com",
    label_message: "Xabaringiz",
    ph_message: "Xabaringizni shu yerga yozing...",
    btn_send: "Yuborish",
    btn_sending: "Yuborilmoqda...",
    form_ok: "Xabaringiz yuborildi!",
    form_err: "Xabar yuborilmadi. Internetni tekshirib qayta urinib ko'ring yoki emailga yozing:",

    err_name_required: "Iltimos, ismingizni kiriting.",
    err_name_short: "Ism kamida 2 ta belgidan iborat bo'lsin.",
    err_email_required: "Iltimos, email manzilingizni kiriting.",
    err_email_invalid: "Email manzili noto'g'ri formatda.",
    err_msg_required: "Iltimos, xabar matnini kiriting.",
    err_msg_short: "Xabar kamida 10 ta belgidan iborat bo'lsin.",

    form_ready_title: "Xabar tekshiruvdan o'tdi!",
    form_ready_desc:
      "Backend hali ulanmagani sababli xabar avtomatik yuborilmadi. Uni quyidagi tugma orqali o'z email dasturingizda tayyor holda ochib yuborishingiz mumkin.",
    btn_open_email: "Email dasturida ochish",
    mail_subject_prefix: "Portfolio orqali xabar:",

    footer_note: "Aspiring AI Developer",
    lang_changed_toast: "Til o'zgartirildi: O'zbekcha",
  },

  // ---------------- INGLIZ TILI (ENGLISH) ----------------
  en: {
    meta_title: "Anvar O'ljaboyev | Aspiring AI Developer",
    meta_description:
      "Portfolio of Anvar O'ljaboyev — Aspiring AI Developer focused on Python, Machine Learning, Deep Learning, Data Science, and Software Engineering.",
    aria_lang_btn: "Select language",

    role_title: "Aspiring AI Developer",
    status_label: "SamSU • 3rd-Year Student",
    show_contacts: "Show Contacts",
    hide_contacts: "Hide Contacts",
    label_email: "Email",
    label_phone: "Phone",
    label_location: "Location",
    location_value: "Jizzakh Region, Uzbekistan",

    nav_about: "About",
    nav_resume: "Resume",
    nav_portfolio: "Portfolio",
    nav_blog: "Blog",
    nav_contact: "Contact",

    about_eyebrow: "// 01 — PROFILE",
    about_title: "About Me",
    bio_p1:
      "I am a developer passionate about artificial intelligence and software engineering, committed to continuous learning and growth. My primary focus is on Python, Machine Learning, Deep Learning, and modern AI technologies.",
    bio_p2:
      "By building practical projects, I aim to strengthen my foundations and develop useful, modern AI solutions.",

    stat_edu_val: "3rd Year",
    stat_edu_lbl: "SamSU • Software Engineering",
    stat_proj_val: "2",
    stat_proj_lbl: "Core AI projects",
    stat_lang_val: "3",
    stat_lang_lbl: "Languages (Python, C++, SQL)",

    services_title: "What I Do",
    serv_ai_title: "AI & Machine Learning",
    serv_ai_desc:
      "Exploring artificial intelligence and machine learning fundamentals to build practical AI-powered tools.",
    serv_dl_title: "Deep Learning",
    serv_dl_desc:
      "Studying neural networks and deep learning concepts while steadily improving applied skills.",
    serv_python_title: "Python & Data Science",
    serv_python_desc:
      "Using Python to develop practical scripts, bots, automation workflows, and data-driven solutions.",
    serv_backend_title: "Backend Development",
    serv_backend_desc:
      "Learning and building clean, reliable server-side logic backed by SQL and software engineering principles.",

    interests_title: "Technologies & Interests",
    goals_title: "Future Goal",
    goals_desc:
      "To become a professional AI Developer, deepen my expertise in Python and artificial intelligence, advance in Machine Learning and Deep Learning, and create impactful real-world AI projects.",

    resume_eyebrow: "// 02 — RESUME",
    resume_title: "Resume",
    education_title: "Education",
    edu_samdu: "Samarkand State University (SamSU)",
    edu_samdu_year: "Present — 3rd-Year Student",
    edu_samdu_desc:
      "Pursuing a degree in Software Engineering.",

    journey_title: "Learning Journey & Practice",
    journey_ai_title: "Independent Growth in AI & Machine Learning",
    journey_ai_period: "Ongoing",
    journey_ai_desc:
      "Strengthening Python, Machine Learning, Deep Learning, and Data Science skills through hands-on projects such as AI-Bot and ZIYO-AI.",
    journey_se_title: "Programming Foundations & Databases",
    journey_se_period: "University & Practical Study",
    journey_se_desc:
      "Building strong fundamentals in algorithms, data structures, and software engineering using C++, Python, and SQL.",

    skills_title: "Programming Languages",
    level_intermediate: "Intermediate",
    focus_title: "Core Focus & Growth Areas",
    certs_title: "Certificates & Achievements",
    certs_empty_text:
      "Certificates and achievements are available and will be added here soon.",

    portfolio_eyebrow: "// 03 — PROJECTS",
    portfolio_title: "Portfolio",
    filter_all: "All",
    filter_ai: "AI Projects",
    filter_bot: "Bots",
    status_completed: "Fully Working",
    status_in_progress: "Almost Completed",
    btn_github: "GitHub",
    btn_demo: "Live Demo",
    link_pending_title: "Link will be added soon",
    more_projects_title: "More Projects Coming Soon",
    more_projects_desc:
      "Upcoming AI and software engineering projects will be published here once ready.",

    blog_eyebrow: "// 04 — BLOG",
    blog_title: "Blog",
    empty_blog_badge: "Currently Empty",
    empty_blog_title: "Articles Coming Soon",
    empty_blog_desc:
      "There are no published articles yet. I will soon share practical notes on AI, Python, Machine Learning, and software development.",
    read_more: "Read",

    contact_eyebrow: "// 05 — CONTACT",
    contact_title: "Contact",
    contact_intro:
      "If you have questions about a project, collaboration, or learning, feel free to reach out through the channels below.",
    btn_copy: "Copy",
    copied_toast: "Copied to clipboard!",
    copy_fail_toast: "Could not copy text.",

    form_title: "Send a Message",
    label_name: "Your Name",
    ph_name: "e.g., Alex",
    label_email_input: "Your Email",
    ph_email: "you@example.com",
    label_message: "Message",
    ph_message: "Write your message here...",
    btn_send: "Send Message",
    btn_sending: "Sending...",
    form_ok: "Your message has been sent!",
    form_err: "Message not sent. Check your connection and try again, or email:",

    err_name_required: "Please enter your name.",
    err_name_short: "Name must be at least 2 characters.",
    err_email_required: "Please enter your email address.",
    err_email_invalid: "Please enter a valid email address.",
    err_msg_required: "Please enter your message.",
    err_msg_short: "Message must be at least 10 characters.",

    form_ready_title: "Message validated!",
    form_ready_desc:
      "Because no backend is connected yet, the message was not sent automatically. Click below to open it ready-to-send in your email app.",
    btn_open_email: "Open in Email App",
    mail_subject_prefix: "Portfolio message from:",

    footer_note: "Aspiring AI Developer",
    lang_changed_toast: "Language changed: English",
  },

  // ---------------- RUS TILI (РУССКИЙ) ----------------
  ru: {
    meta_title: "Анвар Улжабоев | Aspiring AI Developer",
    meta_description:
      "Портфолио Анвара Улжабоева — начинающего AI-разработчика. Python, Machine Learning, Deep Learning, Data Science и программная инженерия.",
    aria_lang_btn: "Выбрать язык",

    role_title: "Aspiring AI Developer",
    status_label: "СамГУ • студент 3-го курса",
    show_contacts: "Показать контакты",
    hide_contacts: "Скрыть контакты",
    label_email: "Email",
    label_phone: "Телефон",
    label_location: "Местоположение",
    location_value: "Джизакская область, Узбекистан",

    nav_about: "Обо мне",
    nav_resume: "Резюме",
    nav_portfolio: "Проекты",
    nav_blog: "Блог",
    nav_contact: "Контакты",

    about_eyebrow: "// 01 — ПРОФИЛЬ",
    about_title: "Обо мне",
    bio_p1:
      "Я разработчик, увлечённый искусственным интеллектом и созданием программного обеспечения, стремящийся к постоянному обучению и росту. Мой основной фокус — Python, Machine Learning, Deep Learning и технологии ИИ.",
    bio_p2:
      "Создавая практические проекты, я укрепляю свои знания и стремлюсь разрабатывать современные и полезные AI-решения.",

    stat_edu_val: "3 курс",
    stat_edu_lbl: "СамГУ • Программная инженерия",
    stat_proj_val: "2",
    stat_proj_lbl: "Основных AI-проекта",
    stat_lang_val: "3",
    stat_lang_lbl: "Языка (Python, C++, SQL)",

    services_title: "Чем я занимаюсь",
    serv_ai_title: "AI и Machine Learning",
    serv_ai_desc:
      "Изучаю основы искусственного интеллекта и машинного обучения для создания практичных AI-решений.",
    serv_dl_title: "Deep Learning",
    serv_dl_desc:
      "Исследую нейронные сети и подходы глубокого обучения, последовательно развивая практические навыки.",
    serv_python_title: "Python и Data Science",
    serv_python_desc:
      "Разработка полезных скриптов, ботов, инструментов автоматизации и работа с данными на Python.",
    serv_backend_title: "Backend-разработка",
    serv_backend_desc:
      "Изучение и построение аккуратной, надёжной серверной логики с опорой на SQL и инженерные принципы.",

    interests_title: "Технологии и интересы",
    goals_title: "Цель на будущее",
    goals_desc:
      "Стать профессиональным AI-разработчиком, глубоко освоить Python и технологии искусственного интеллекта, развиваться в Machine Learning и Deep Learning, а также создавать практичные и полезные AI-проекты.",

    resume_eyebrow: "// 02 — РЕЗЮМЕ",
    resume_title: "Резюме",
    education_title: "Образование",
    edu_samdu: "Самаркандский государственный университет (СамГУ)",
    edu_samdu_year: "Настоящее время — студент 3-го курса",
    edu_samdu_desc:
      "Обучаюсь по направлению «Программная инженерия» (Software Engineering).",

    journey_title: "Путь обучения и практика",
    journey_ai_title: "Самостоятельное развитие в AI и Machine Learning",
    journey_ai_period: "Продолжается",
    journey_ai_desc:
      "Укрепление знаний в Python, Machine Learning, Deep Learning и Data Science через практические проекты (AI-Bot, ZIYO-AI).",
    journey_se_title: "Основы программирования и базы данных",
    journey_se_period: "Университет и практика",
    journey_se_desc:
      "Освоение алгоритмов, структур данных и основ программной инженерии на C++, Python и SQL.",

    skills_title: "Языки программирования",
    level_intermediate: "Средний",
    focus_title: "Основные направления развития",
    certs_title: "Сертификаты и достижения",
    certs_empty_text:
      "Сертификаты и достижения есть — они будут добавлены в этот раздел в ближайшее время.",

    portfolio_eyebrow: "// 03 — ПРОЕКТЫ",
    portfolio_title: "Проекты",
    filter_all: "Все",
    filter_ai: "AI-проекты",
    filter_bot: "Боты",
    status_completed: "Полностью работает",
    status_in_progress: "Почти завершён",
    btn_github: "GitHub",
    btn_demo: "Демо",
    link_pending_title: "Ссылка будет добавлена позже",
    more_projects_title: "Новые проекты скоро",
    more_projects_desc:
      "Следующие проекты в сфере ИИ и разработки появятся здесь по мере готовности.",

    blog_eyebrow: "// 04 — БЛОГ",
    blog_title: "Блог",
    empty_blog_badge: "Пока пусто",
    empty_blog_title: "Статьи скоро появятся",
    empty_blog_desc:
      "В этом разделе пока нет публикаций. Скоро здесь появятся полезные статьи об искусственном интеллекте, Python, Machine Learning и разработке.",
    read_more: "Читать",

    contact_eyebrow: "// 05 — КОНТАКТЫ",
    contact_title: "Контакты",
    contact_intro:
      "Если у вас есть вопросы по проекту, сотрудничеству или обучению, свяжитесь со мной удобным способом.",
    btn_copy: "Копировать",
    copied_toast: "Скопировано!",
    copy_fail_toast: "Не удалось скопировать.",

    form_title: "Отправить сообщение",
    label_name: "Ваше имя",
    ph_name: "Например: Алексей",
    label_email_input: "Ваш Email",
    ph_email: "vy@example.com",
    label_message: "Сообщение",
    ph_message: "Напишите ваше сообщение...",
    btn_send: "Отправить",
    btn_sending: "Отправка...",
    form_ok: "Ваше сообщение отправлено!",
    form_err: "Сообщение не отправлено. Проверьте интернет и повторите или напишите на почту:",

    err_name_required: "Пожалуйста, введите ваше имя.",
    err_name_short: "Имя должно содержать не менее 2 символов.",
    err_email_required: "Пожалуйста, введите email.",
    err_email_invalid: "Некорректный формат email.",
    err_msg_required: "Пожалуйста, введите текст сообщения.",
    err_msg_short: "Сообщение должно содержать не менее 10 символов.",

    form_ready_title: "Сообщение прошло проверку!",
    form_ready_desc:
      "Так как backend ещё не подключён, письмо не отправлено автоматически. Нажмите кнопку ниже, чтобы открыть его в вашем почтовом клиенте.",
    btn_open_email: "Открыть в почте",
    mail_subject_prefix: "Сообщение с портфолио:",

    footer_note: "Aspiring AI Developer",
    lang_changed_toast: "Язык изменён: Русский",
  },

  // ---------------- TOJIK TILI (ТОҶИКӢ — KIRILL) ----------------
  tj: {
    meta_title: "Анвар Ӯлҷабоев | Aspiring AI Developer",
    meta_description:
      "Портфолиои Анвар Ӯлҷабоев — барномасози ояндадори зеҳни сунъӣ (AI). Python, Machine Learning, Deep Learning, Data Science ва муҳандисии нармафзор.",
    aria_lang_btn: "Интихоби забон",

    role_title: "Aspiring AI Developer",
    status_label: "СамДУ • донишҷӯи курси 3",
    show_contacts: "Нишон додани тамосҳо",
    hide_contacts: "Пинҳон кардани тамосҳо",
    label_email: "Почтаи электронӣ",
    label_phone: "Телефон",
    label_location: "Ҷойи зист",
    location_value: "Вилояти Ҷиззах, Ӯзбекистон",

    nav_about: "Дар бораи ман",
    nav_resume: "Резюме",
    nav_portfolio: "Лоиҳаҳо",
    nav_blog: "Блог",
    nav_contact: "Тамос",

    about_eyebrow: "// 01 — ПРОФИЛ",
    about_title: "Дар бораи ман",
    bio_p1:
      "Ман барномасозе ҳастам, ки ба зеҳни сунъӣ ва таҳияи нармафзор шавқи зиёд дорам ва пайваста ба омӯзишу рушд мекӯшам. Таваҷҷуҳи асосии ман ба Python, Machine Learning, Deep Learning ва технологияҳои AI равона шудааст.",
    bio_p2:
      "Тавассути сохтани лоиҳаҳои амалӣ дониши худро мустаҳкам намуда, ҳадаф дорам роҳҳои муосир ва муфиди AI-ро таҳия кунам.",

    stat_edu_val: "Курси 3",
    stat_edu_lbl: "СамДУ • Муҳандисии нармафзор",
    stat_proj_val: "2",
    stat_proj_lbl: "Лоиҳаи асосии AI",
    stat_lang_val: "3",
    stat_lang_lbl: "Забон (Python, C++, SQL)",

    services_title: "Самтҳои фаъолият",
    serv_ai_title: "AI ва Machine Learning",
    serv_ai_desc:
      "Омӯзиши амиқи асосҳои зеҳни сунъӣ ва омӯзиши мошинӣ барои сохтани ҳалли амалии AI.",
    serv_dl_title: "Deep Learning",
    serv_dl_desc:
      "Таҳқиқи шабакаҳои нейронӣ ва усулҳои омӯзиши амиқ бо рушди пайдарпайи малакаҳои амалӣ.",
    serv_python_title: "Python ва Data Science",
    serv_python_desc:
      "Бо ёрии Python сохтани скриптҳои муфид, ботҳо, автоматикунонӣ ва кор бо додаҳо.",
    serv_backend_title: "Backend Development",
    serv_backend_desc:
      "Омӯзиш ва бунёди қисми серверӣ бо такя ба SQL ва усулҳои муҳандисии нармафзор.",

    interests_title: "Технологияҳо ва шавқу рағбат",
    goals_title: "Ҳадафи оянда",
    goals_desc:
      "Шудан ба мутахассиси касбии AI Developer, омӯзиши амиқи Python ва технологияҳои зеҳни сунъӣ, рушд дар самти Machine Learning ва Deep Learning ва эҷоди лоиҳаҳои амаливу муфиди AI.",

    resume_eyebrow: "// 02 — РЕЗЮМЕ",
    resume_title: "Резюме",
    education_title: "Таҳсил",
    edu_samdu: "Донишгоҳи давлатии Самарқанд (СамДУ)",
    edu_samdu_year: "Ҳозира — донишҷӯи курси 3",
    edu_samdu_desc:
      "Аз рӯйи ихтисоси муҳандисии нармафзор (Software Engineering) таҳсил мекунам.",

    journey_title: "Роҳи омӯзиш ва амалия",
    journey_ai_title: "Рушди мустақилона дар AI ва Machine Learning",
    journey_ai_period: "Идома дорад",
    journey_ai_desc:
      "Тақвияти дониш дар Python, Machine Learning, Deep Learning ва Data Science тавассути лоиҳаҳои амалии AI-Bot ва ZIYO-AI.",
    journey_se_title: "Асосҳои барномасозӣ ва пойгоҳи додаҳо",
    journey_se_period: "Донишгоҳ ва машғулиятҳои амалӣ",
    journey_se_desc:
      "Омӯзиши алгоритмҳо, сохторҳои додаҳо ва асосҳои муҳандисии нармафзор бо C++, Python ва SQL.",

    skills_title: "Забонҳои барномасозӣ",
    level_intermediate: "Миёна",
    focus_title: "Самтҳои асосии шавқ ва рушд",
    certs_title: "Шаҳодатномаҳо ва дастовардҳо",
    certs_empty_text:
      "Шаҳодатномаҳо ва дастовардҳо мавҷуданд — ба наздикӣ ба ин бахш илова карда мешаванд.",

    portfolio_eyebrow: "// 03 — ЛОИҲАҲО",
    portfolio_title: "Лоиҳаҳо",
    filter_all: "Ҳама",
    filter_ai: "Лоиҳаҳои AI",
    filter_bot: "Ботҳо",
    status_completed: "Пурра фаъол",
    status_in_progress: "Қариб анҷомёфта",
    btn_github: "GitHub",
    btn_demo: "Намоиш",
    link_pending_title: "Пайванд ба зудӣ илова мешавад",
    more_projects_title: "Лоиҳаҳои нав ба зудӣ",
    more_projects_desc:
      "Лоиҳаҳои навбатии зеҳни сунъӣ ва барномасозӣ пас аз омода шудан дар ин ҷо нашр мешаванд.",

    blog_eyebrow: "// 04 — БЛОГ",
    blog_title: "Блог",
    empty_blog_badge: "Ҳоло холӣ аст",
    empty_blog_title: "Мақолаҳо ба зудӣ нашр мешаванд",
    empty_blog_desc:
      "Ҳоло дар ин бахш мақола нест. Ба наздикӣ дар бораи зеҳни сунъӣ, Python, Machine Learning ва таҷрибаи барномасозӣ мақолаҳои муфид менависам.",
    read_more: "Хондан",

    contact_eyebrow: "// 05 — ТАМОС",
    contact_title: "Тамос",
    contact_intro:
      "Агар оид ба лоиҳа, ҳамкорӣ ё омӯзиш савол дошта бошед, тавассути роҳҳои зерин метавонед бо ман тамос гиред.",
    btn_copy: "Нусхабардорӣ",
    copied_toast: "Нусхабардорӣ шуд!",
    copy_fail_toast: "Нусхабардорӣ нашуд.",

    form_title: "Фиристодани паём",
    label_name: "Номи шумо",
    ph_name: "Масалан: Саид",
    label_email_input: "Почтаи электронии шумо",
    ph_email: "shumo@example.com",
    label_message: "Паёми шумо",
    ph_message: "Паёми худро ин ҷо нависед...",
    btn_send: "Фиристодан",
    btn_sending: "Фиристода мешавад...",
    form_ok: "Паёми шумо фиристода шуд!",
    form_err: "Паём фиристода нашуд. Интернетро санҷед ва аз нав кӯшиш кунед ё ба почта нависед:",

    err_name_required: "Лутфан, номи худро ворид кунед.",
    err_name_short: "Ном бояд ҳадди аққал 2 ҳарф бошад.",
    err_email_required: "Лутфан, почтаи электрониро ворид кунед.",
    err_email_invalid: "Шакли почтаи электронӣ нодуруст аст.",
    err_msg_required: "Лутфан, матни паёмро ворид кунед.",
    err_msg_short: "Паём бояд ҳадди аққал 10 ҳарф бошад.",

    form_ready_title: "Паём санҷида шуд!",
    form_ready_desc:
      "Азбаски backend ҳоло пайваст нест, паём худкор фиристода нашуд. Тугмаи зерро пахш карда, онро дар барномаи почтаи худ бикушоед.",
    btn_open_email: "Дар почта кушодан",
    mail_subject_prefix: "Паём аз портфолио:",

    footer_note: "Aspiring AI Developer",
    lang_changed_toast: "Забон иваз шуд: Тоҷикӣ",
  },
};


/* =====================================================================
   6. JORIY HOLAT (STATE)
   ===================================================================== */
let currentLang = getSavedLanguage();
let activeFilter = "all";
let toastTimer = null;


/* =====================================================================
   7. YORDAMCHI FUNKSIYALAR
   ===================================================================== */

// localStorage dan tilni xavfsiz o'qish (ba'zi brauzerlarda bloklangan bo'lishi mumkin)
function getSavedLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_LANG_KEY);
    if (saved && translations[saved]) return saved;
  } catch (_) {
    // localStorage mavjud bo'lmasa standart til ishlatiladi
  }
  return DEFAULT_LANG;
}

// Tanlangan tilni xavfsiz saqlash
function saveLanguage(lang) {
  try {
    localStorage.setItem(STORAGE_LANG_KEY, lang);
  } catch (_) {
    // Maxfiy rejimda xatolik bermasligi uchun jim o'tkazib yuboramiz
  }
}

// Kalit bo'yicha joriy tildagi matnni olish
function t(key) {
  const dict = translations[currentLang] || translations[DEFAULT_LANG];
  return dict[key] || translations[DEFAULT_LANG][key] || key;
}

// XSS xavfini oldini olish uchun HTML belgilarini xavfsiz qilish
function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = String(text ?? "");
  return div.innerHTML;
}

// Qisqa bildirishnoma (toast) ko'rsatish
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2400);
}


/* =====================================================================
   8. DINAMIK BO'LIMLARNI CHIZISH (PROJECTS, BLOG, CERTIFICATES)
   ===================================================================== */

// Loyiha ikonkasini kategoriya bo'yicha qaytarish (inline SVG)
function getProjectIconSvg(category) {
  if (category === "bot") {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="3" y="11" width="18" height="10" rx="2"></rect>
      <circle cx="12" cy="5" r="2"></circle>
      <path d="M12 7v4"></path>
      <line x1="8" y1="16" x2="8.01" y2="16"></line>
      <line x1="16" y1="16" x2="16.01" y2="16"></line>
    </svg>`;
  }
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M12 2a4 4 0 0 1 4 4v1a3 3 0 0 1 3 3 3 3 0 0 1-1 2.24V15a4 4 0 0 1-4 4h-1"></path>
    <path d="M12 2a4 4 0 0 0-4 4v1a3 3 0 0 0-3 3 3 3 0 0 0 1 2.24V15a4 4 0 0 0 4 4h1"></path>
    <path d="M12 2v20"></path>
  </svg>`;
}

// Loyiha havola tugmasini yasash (havola bo'lsa <a>, bo'lmasa disabled <button>)
function buildProjectButton(url, label, isPrimary, iconSvg) {
  const cls = `proj-btn${isPrimary ? " primary" : ""}`;

  if (url && url.trim() !== "") {
    return `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer" class="${cls}">
      ${iconSvg}
      <span>${escapeHtml(label)}</span>
    </a>`;
  }

  return `<button type="button" class="${cls} disabled" disabled title="${escapeHtml(t("link_pending_title"))}">
    ${iconSvg}
    <span>${escapeHtml(label)}</span>
  </button>`;
}

// Loyihalarni tanlangan til va filtr bo'yicha chizish
function renderProjects() {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;

  // Filtrga mos loyihalarni ajratib olish
  const filtered = PROJECTS.filter(
    (proj) => activeFilter === "all" || proj.category === activeFilter
  );

  const githubSvg = `<svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"></path></svg>`;
  const demoSvg = `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>`;

  const cardsHtml = filtered
    .map((proj) => {
      const title = proj.title[currentLang] || proj.title.uz;
      const desc = proj.description[currentLang] || proj.description.uz;
      const statusText =
        proj.status === "completed"
          ? t("status_completed")
          : t("status_in_progress");

      const previewContent = proj.image
        ? `<img src="${escapeHtml(proj.image)}" alt="${escapeHtml(title)}" class="project-preview-img" loading="lazy">`
        : `<div class="preview-placeholder">
            <div class="preview-icon">${getProjectIconSvg(proj.category)}</div>
            <span class="preview-label">${escapeHtml(proj.previewLabel || proj.category)}</span>
          </div>`;

      const tagsHtml = proj.tags
        .map((tag) => `<li class="project-tag">${escapeHtml(tag)}</li>`)
        .join("");

      return `
        <li class="project-card" data-category="${escapeHtml(proj.category)}">
          <div class="project-preview ${proj.category === "ai" ? "preview-ai" : ""}">
            <span class="project-status ${escapeHtml(proj.status)}">${escapeHtml(statusText)}</span>
            ${previewContent}
          </div>
          <div class="project-body">
            <h3 class="project-title">${escapeHtml(title)}</h3>
            <p class="project-desc">${escapeHtml(desc)}</p>
            <ul class="project-tags">${tagsHtml}</ul>
            <div class="project-actions">
              ${buildProjectButton(proj.githubUrl, t("btn_github"), false, githubSvg)}
              ${buildProjectButton(proj.demoUrl, t("btn_demo"), true, demoSvg)}
            </div>
          </div>
        </li>
      `;
    })
    .join("");

  // "Barchasi" filtrida kelajakdagi loyihalar uchun chiziqli eslatma kartasi
  const moreCardHtml =
    activeFilter === "all"
      ? `
        <li class="project-card project-card-more">
          <div class="more-icon" aria-hidden="true">
            <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
          </div>
          <h3 class="more-title">${escapeHtml(t("more_projects_title"))}</h3>
          <p class="more-desc">${escapeHtml(t("more_projects_desc"))}</p>
        </li>
      `
      : "";

  grid.innerHTML = cardsHtml + moreCardHtml;
}

// Blog bo'limini chizish (hozircha BLOG_POSTS bo'sh — empty-state chiqadi)
function renderBlog() {
  const container = document.getElementById("blog-container");
  if (!container) return;

  if (BLOG_POSTS.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon-wrap" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
            <polyline points="14 2 14 8 20 8"></polyline>
            <line x1="8" y1="13" x2="16" y2="13"></line>
            <line x1="8" y1="17" x2="13" y2="17"></line>
          </svg>
        </div>
        <span class="empty-state-badge">${escapeHtml(t("empty_blog_badge"))}</span>
        <h3 class="h3">${escapeHtml(t("empty_blog_title"))}</h3>
        <p class="empty-state-desc">${escapeHtml(t("empty_blog_desc"))}</p>
      </div>
    `;
    return;
  }

  // Kelajakda maqolalar qo'shilganda avtomatik ro'yxat holatida ko'rsatish
  const itemsHtml = BLOG_POSTS.map((post) => {
    const title = post.title[currentLang] || post.title.uz;
    const excerpt = post.excerpt[currentLang] || post.excerpt.uz;
    return `
      <article class="blog-card">
        <span class="project-tag">${escapeHtml(post.tag || "AI")}</span>
        <h3 class="h4">${escapeHtml(title)}</h3>
        <p class="project-desc">${escapeHtml(excerpt)}</p>
        <div class="project-actions">
          <span class="timeline-date">${escapeHtml(post.date || "")}</span>
          ${post.url ? `<a href="${escapeHtml(post.url)}" target="_blank" rel="noopener noreferrer" class="proj-btn primary">${escapeHtml(t("read_more"))}</a>` : ""}
        </div>
      </article>
    `;
  }).join("");

  container.innerHTML = `<div class="blog-grid">${itemsHtml}</div>`;
}

// Sertifikatlar bo'limini chizish
function renderCertificates() {
  const container = document.getElementById("certificates-container");
  if (!container) return;

  if (CERTIFICATES.length === 0) {
    container.innerHTML = `
      <div class="certs-empty">
        <div class="icon-box" aria-hidden="true">
          <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="8" r="6"></circle>
            <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"></path>
          </svg>
        </div>
        <p>${escapeHtml(t("certs_empty_text"))}</p>
      </div>
    `;
    return;
  }

  const cardsHtml = CERTIFICATES.map((cert) => {
    const title = cert.title[currentLang] || cert.title.uz;
    return `
      <div class="cert-card">
        <h4 class="h4">${escapeHtml(title)}</h4>
        <p class="cert-card-meta">${escapeHtml(cert.issuer || "")}${cert.year ? " · " + escapeHtml(cert.year) : ""}</p>
      </div>
    `;
  }).join("");

  container.innerHTML = `<div class="certs-grid">${cardsHtml}</div>`;
}


/* =====================================================================
   9. TILNI ALMASHTIRISH TIZIMI
   ===================================================================== */

// Tanlangan tilni sahifaning barcha qismlariga qo'llash
function applyLanguage(lang, notify = false) {
  if (!translations[lang]) lang = DEFAULT_LANG;
  currentLang = lang;
  saveLanguage(lang);

  // <html lang="..."> atributini yangilash
  document.documentElement.lang = lang;

  // Brauzer sarlavhasi va SEO description ni yangilash
  document.title = t("meta_title");
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", t("meta_description"));

  // Joriy til tugmasidagi kodni va aria-label ni yangilash
  const currentLangLabel = document.getElementById("current-lang");
  const langToggleBtn = document.getElementById("lang-toggle-btn");
  if (currentLangLabel) currentLangLabel.textContent = lang.toUpperCase();
  if (langToggleBtn) langToggleBtn.setAttribute("aria-label", t("aria_lang_btn"));

  // Til menyusidagi active holatini belgilash
  document.querySelectorAll("[data-lang]").forEach((opt) => {
    opt.classList.toggle("active", opt.getAttribute("data-lang") === lang);
  });

  // Barcha data-i18n elementlarini tarjima qilish
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    el.textContent = t(key);
  });

  // Barcha input/textarea placeholderlarini tarjima qilish
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    el.setAttribute("placeholder", t(key));
  });

  // Sidebar tugmasi matnini ochiq/yopiq holatga moslash
  updateSidebarBtnLabel();

  // Mobil filtr select matnini joriy filtrga moslash
  updateFilterSelectLabel();

  // Dinamik bo'limlarni yangi tilda qayta chizish
  renderProjects();
  renderBlog();
  renderCertificates();

  // Agar formadagi eski xabar ko'rinib turgan bo'lsa, tozalash
  clearFormFeedback();

  if (notify) {
    showToast(t("lang_changed_toast"));
  }
}

// Sidebar ochish/yopish tugmasi matnini yangilash
function updateSidebarBtnLabel() {
  const sidebar = document.querySelector("[data-sidebar]");
  const sidebarBtnSpan = document.querySelector("[data-sidebar-btn] span");
  if (!sidebar || !sidebarBtnSpan) return;

  const isOpen = sidebar.classList.contains("active");
  sidebarBtnSpan.textContent = isOpen ? t("hide_contacts") : t("show_contacts");
}

// Mobil filtr dropdown matnini joriy activeFilter ga moslash
function updateFilterSelectLabel() {
  const selectValue = document.querySelector("[data-select-value]");
  if (!selectValue) return;

  const keyMap = {
    all: "filter_all",
    ai: "filter_ai",
    bot: "filter_bot",
  };
  selectValue.textContent = t(keyMap[activeFilter] || "filter_all");
}


/* =====================================================================
   10. HODISALAR (EVENTS) — NAVIGATSIYA, SIDEBAR, DROPDOWN, FILTR
   ===================================================================== */

// Til tanlash menyusini boshqarish
function setupLanguageSelector() {
  const selector = document.querySelector("[data-lang-selector]");
  const toggleBtn = document.getElementById("lang-toggle-btn");
  const options = document.querySelectorAll("[data-lang]");
  if (!selector || !toggleBtn) return;

  const closeMenu = () => {
    selector.classList.remove("open");
    toggleBtn.setAttribute("aria-expanded", "false");
  };

  toggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const willOpen = !selector.classList.contains("open");
    selector.classList.toggle("open", willOpen);
    toggleBtn.setAttribute("aria-expanded", String(willOpen));
  });

  options.forEach((opt) => {
    opt.addEventListener("click", () => {
      const selected = opt.getAttribute("data-lang");
      closeMenu();
      if (selected && selected !== currentLang) {
        applyLanguage(selected, true);
      }
    });
  });

  // Tashqariga bosilganda menyuni yopish
  document.addEventListener("click", (e) => {
    if (!selector.contains(e.target)) closeMenu();
  });

  // Escape tugmasi bosilganda yopish
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });
}

// Mobil sidebar ochish/yopish
function setupSidebarToggle() {
  const sidebar = document.querySelector("[data-sidebar]");
  const btn = document.querySelector("[data-sidebar-btn]");
  if (!sidebar || !btn) return;

  btn.addEventListener("click", () => {
    const isActive = sidebar.classList.toggle("active");
    btn.setAttribute("aria-expanded", String(isActive));
    updateSidebarBtnLabel();
  });
}

// Bo'limlar (sahifalar) orasida o'tish
function setupNavigation() {
  const navLinks = document.querySelectorAll("[data-nav-link]");
  const pages = document.querySelectorAll("[data-page]");
  if (!navLinks.length || !pages.length) return;

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const target = link.getAttribute("data-nav-link");

      navLinks.forEach((item) => {
        const isCurrent = item.getAttribute("data-nav-link") === target;
        item.classList.toggle("active", isCurrent);
        item.setAttribute("aria-selected", String(isCurrent));
      });

      pages.forEach((page) => {
        page.classList.toggle("active", page.dataset.page === target);
      });

      // Yangi bo'limga o'tganda sahifa boshiga yumshoq ko'tarilish
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });
}

// Loyiha filtrlari (desktop tugmalar + mobil dropdown)
function setupProjectFilters() {
  const filterBtns = document.querySelectorAll("[data-filter-btn]");
  const selectBtn = document.querySelector("[data-select]");
  const selectItems = document.querySelectorAll("[data-select-item]");

  const applyFilter = (category) => {
    activeFilter = category || "all";

    filterBtns.forEach((btn) => {
      btn.classList.toggle(
        "active",
        btn.getAttribute("data-filter-btn") === activeFilter
      );
    });

    updateFilterSelectLabel();
    renderProjects();
  };

  // Desktop tugmalari
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      applyFilter(btn.getAttribute("data-filter-btn"));
    });
  });

  // Mobil dropdown tugmasi
  if (selectBtn) {
    selectBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = !selectBtn.classList.contains("active");
      selectBtn.classList.toggle("active", willOpen);
      selectBtn.setAttribute("aria-expanded", String(willOpen));
    });

    document.addEventListener("click", (e) => {
      if (!selectBtn.contains(e.target)) {
        selectBtn.classList.remove("active");
        selectBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Mobil dropdown variantlari
  selectItems.forEach((item) => {
    item.addEventListener("click", () => {
      applyFilter(item.getAttribute("data-select-item"));
      if (selectBtn) {
        selectBtn.classList.remove("active");
        selectBtn.setAttribute("aria-expanded", "false");
      }
    });
  });
}

// Nusxa olish tugmalari (Email va Telefon)
function setupCopyButtons() {
  const buttons = document.querySelectorAll("[data-copy]");

  buttons.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy");
      if (!value) return;

      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(value);
        } else {
          // Zaxira usuli (http yoki eski brauzerlar uchun)
          const tempInput = document.createElement("textarea");
          tempInput.value = value;
          tempInput.style.position = "fixed";
          tempInput.style.opacity = "0";
          document.body.appendChild(tempInput);
          tempInput.select();
          document.execCommand("copy");
          document.body.removeChild(tempInput);
        }
        showToast(t("copied_toast"));
      } catch (_) {
        showToast(t("copy_fail_toast"));
      }
    });
  });
}


/* =====================================================================
   11. ALOQA FORMASI — VALIDATSIYA VA YUBORISH
   ===================================================================== */

// Forma xabarini va xatolik matnlarini tozalash
function clearFormFeedback() {
  const feedback = document.getElementById("form-feedback");
  if (feedback) {
    feedback.hidden = true;
    feedback.innerHTML = "";
    feedback.className = "form-feedback";
  }

  ["fullname", "email", "message"].forEach((id) => {
    const input = document.getElementById(id);
    const err = document.getElementById(`error-${id}`);
    if (input) input.classList.remove("is-invalid");
    if (err) err.textContent = "";
  });
}

// Maydon bo'yicha xatolikni ko'rsatish
function setFieldError(fieldId, errorKey) {
  const input = document.getElementById(fieldId);
  const err = document.getElementById(`error-${fieldId}`);
  if (input) input.classList.toggle("is-invalid", Boolean(errorKey));
  if (err) err.textContent = errorKey ? t(errorKey) : "";
}

// Oddiy va ishonchli email format tekshiruvi
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

// Telegramga yuboradigan Cloudflare Worker manzili
const WORKER_URL = "https://anvar-portfolio-bot.anvaroljaboyev05.workers.dev";

// Aloqa formasini ishga tushirish
function setupContactForm() {
  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");
  if (!form || !feedback) return;

  // Foydalanuvchi yozishni boshlaganda o'sha maydon xatoligini darrov olib tashlash
  ["fullname", "email", "message"].forEach((id) => {
    const input = document.getElementById(id);
    if (!input) return;
    input.addEventListener("input", () => {
      setFieldError(id, "");
    });
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nameVal = (document.getElementById("fullname")?.value || "").trim();
    const emailVal = (document.getElementById("email")?.value || "").trim();
    const messageVal = (document.getElementById("message")?.value || "").trim();

    let hasError = false;

    // Ism tekshiruvi
    if (!nameVal) {
      setFieldError("fullname", "err_name_required");
      hasError = true;
    } else if (nameVal.length < 2) {
      setFieldError("fullname", "err_name_short");
      hasError = true;
    } else {
      setFieldError("fullname", "");
    }

    // Email tekshiruvi
    if (!emailVal) {
      setFieldError("email", "err_email_required");
      hasError = true;
    } else if (!isValidEmail(emailVal)) {
      setFieldError("email", "err_email_invalid");
      hasError = true;
    } else {
      setFieldError("email", "");
    }

    // Xabar tekshiruvi
    if (!messageVal) {
      setFieldError("message", "err_msg_required");
      hasError = true;
    } else if (messageVal.length < 10) {
      setFieldError("message", "err_msg_short");
      hasError = true;
    } else {
      setFieldError("message", "");
    }

    if (hasError) {
      feedback.hidden = true;
      return;
    }

    const button = form.querySelector("[data-form-btn]");
    const label = button.querySelector("[data-i18n]");
    const show = (type, text) => {
      feedback.hidden = false;
      feedback.className = "form-feedback " + type;
      feedback.textContent = text;
    };

    button.disabled = true;
    label.textContent = t("btn_sending");
    feedback.hidden = true;
    try {
      const res = await fetch(WORKER_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: nameVal,
          email: emailVal,
          message: messageVal,
          website: form.elements.website?.value || "",
        }),
        signal: AbortSignal.timeout(15000),
      });
      const result = await res.json();
      if (!res.ok || !result.ok) throw new Error("send failed");
      form.reset();
      show("success", t("form_ok"));
    } catch {
      show("info", t("form_err") + " " + CONTACT_EMAIL);
    } finally {
      button.disabled = false;
      label.textContent = t("btn_send");
    }
  });
}


/* =====================================================================
   12. ISHGA TUSHIRISH (INITIALIZATION)
   ===================================================================== */
function init() {
  // Footer yilini avtomatik yangilash
  const footerYear = document.getElementById("footer-year");
  if (footerYear) footerYear.textContent = String(new Date().getFullYear());

  // Barcha interaktiv modullarni yoqish
  setupLanguageSelector();
  setupSidebarToggle();
  setupNavigation();
  setupProjectFilters();
  setupCopyButtons();
  setupContactForm();

  // Saqlangan yoki standart (UZ) tilni darhol qo'llash
  applyLanguage(currentLang, false);
}

// DOM tayyor bo'lganda init() ni ishga tushirish
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}

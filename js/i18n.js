// ── ПЕРЕВОДЫ ──
// Добавляй новые ключи в оба объекта (ru и en) одновременно

const i18n = {
  ru: {
    pdf:'Скачать PDF', theme_dark:'Тёмная', theme_light:'Светлая',
    role:'Инженер · Техническая поддержка · Junior Java · Путь в DevOps',
    summary:'Инженер с 8+ годами опыта в IT- и инженерных позициях: от обслуживания компьютерной техники и оргтехники в государственных и коммерческих организациях до проектирования в САПР и работы с клиентами в Яндексе и Тинькофф Банке. Развиваюсь в Java-разработке (Netology, ЮФУ) и ищу позицию техподдержки L1/L2 с ростом в сторону разработки или DevOps.',
    'location-lbl':'Локация', 'location-val':'Ставрополь, Россия',
    'phone-lbl':'Телефон',
    open:'Открыт к предложениям',

    't-about':'О себе',
    about:'Спокойно работаю с запросами пользователей, ищу причину проблемы и довожу решение до результата. За 8 лет инженерной работы прошёл путь от лаборанта и регулировщика РЭА до ведущего инженера и представителя банка. Хорошо чувствую связку поддержки и инженерного подхода: от диагностики оборудования и электронного документооборота до автоматизации рутинных задач.',

    't-exp':'Опыт работы — 8 лет 3 месяца',
    'exp1-title':'Ведущий инженер',
    'exp1-date':'Январь 2024 — Июнь 2024',
    'exp1-sub':'Невинномысский филиал ФГБУ «Управление „Ставропольмелиоводхоз“»',
    'exp1-1':'Составление отчётной документации.',
    'exp1-2':'Электронный документооборот.',
    'exp1-3':'Обслуживание компьютерной техники и оргтехники.',

    'exp2-title':'Оператор 1 категории · поддержка бизнеса',
    'exp2-date':'Август 2021 — Октябрь 2021',
    'exp2-sub':'ООО «Яндекс» — Группа операторов России (B2B)',
    'exp2-1':'Привлечение новых B2B-клиентов.',
    'exp2-2':'Работа в системе тикетов и трекинге задач.',
    'exp2-3':'Работа по совместительству.',

    'exp3-title':'Представитель банка',
    'exp3-date':'Июнь 2019 — Май 2021',
    'exp3-sub':'Тинькофф Банк, Невинномысск',
    'exp3-1':'Командировки по Ставропольскому и Краснодарскому краю.',
    'exp3-2':'Встречи с клиентами, доставка продукции компании.',
    'exp3-3':'Консультирование клиентов по вопросам продуктов банка.',
    'exp3-4':'Подключение дополнительных услуг.',

    'exp4-title':'Инженер-конструктор',
    'exp4-date':'Декабрь 2015 — Май 2017',
    'exp4-sub':'ОАО «Невинномысский электромеханический завод»',
    'exp4-1':'Проектирование деталей и сборочных единиц технологического оборудования.',
    'exp4-2':'Проектирование технологической оснастки (штампы, приспособления).',
    'exp4-3':'3D-моделирование в САПР T-FLEX CAD.',

    'exp5-title':'Инженер отделения профилактики пожаров',
    'exp5-date':'Сентябрь 2014 — Сентябрь 2015',
    'exp5-sub':'ФГКУ «4 отряд федеральной противопожарной службы по Ставропольскому краю»',
    'exp5-1':'Составление отчётных документов и электронный документооборот.',
    'exp5-2':'Обслуживание компьютерной техники и оргтехники.',
    'exp5-3':'Установка систем записи телефонных разговоров и ВКС.',

    'exp6-title':'Оператор ЭВМ, программист',
    'exp6-date':'Июль 2012 — Февраль 2014',
    'exp6-sub':'МБУЗ Стоматологическая поликлиника, Невинномысск',
    'exp6-1':'Формирование базы данных пациентов.',
    'exp6-2':'Сопровождение «электронной регистратуры».',
    'exp6-3':'Обслуживание компьютерной техники и оргтехники.',

    'exp7-title':'Регулировщик РЭА и приборов',
    'exp7-date':'2008, 2011 — 2012',
    'exp7-sub':'Концерн «Энергомера», Невинномысск',
    'exp7-1':'Электрическая регулировка, проверка и испытание сборочных единиц электромеханических приборов.',
    'exp7-2':'Программирование микроконтроллеров.',
    'exp7-3':'Ремонт электромеханических приборов.',

    't-proj':'Проекты',
    proj1:'Учебный backend-проект с CRUD-операциями, документной моделью User и обработкой ошибок через GlobalExceptionHandler.',
    'proj2-title': 'TODO App — CI/CD',
    'proj2': 'REST API для управления задачами с полным CI/CD пайплайном: сборка Maven, публикация образа в Docker Hub и автодеплой на VM по SSH через GitHub Actions.',
    proj3:'Лендинг, свёрстанный с нуля без UI-фреймворков, с адаптацией под разные размеры экрана.',
    'proj4-title': 'Monitoring Stack',
    proj4: 'Стек мониторинга Spring Boot приложения: метрики через Prometheus, визуализация в Grafana, поднимается одной командой через docker-compose.',

    't-goal':'Карьерный фокус',
    goal:'Ищу позицию техподдержки L1/L2 или support engineer, где смогу приносить пользу уже сейчас за счёт инженерного бэкграунда и параллельно усиливать стек: Java, Spring Boot, Docker, Linux, SQL и автоматизацию.',
    s1:'Support L1/L2', s2:'Junior Developer', s3:'Java / DevOps',

    't-contact':'Связаться со мной',
    'f-name':'Имя','f-subj':'Тема','f-msg':'Сообщение','f-send':'Отправить',

    't-skills':'Навыки',
    'sk-dev':'Разработка','sk-tools':'Инструменты','sk-sup':'Поддержка и офис',
    'tag-diag':'Диагностика','tag-doc':'Электронный документооборот',
    'tag-tts':'Системы трекинга задач','tag-orgt':'Работа с оргтехникой',

    't-edu':'Образование',
    'edu1-org':'Южный федеральный университет',
    edu1:'Институт компьютерных технологий и информационной безопасности · 09.03.01 «Информатика и вычислительная техника»',
    'edu1-date':'Окончание — 2029, заочно',
    edu2:'Курс «Java-разработчик»',
    'edu3-org':'Ставропольский государственный аграрный университет',
    edu3:'Разработка веб-приложений по стандарту WorldSkills «Веб-дизайн и разработка»',
    'edu4-org':'Северо-Кавказский федеральный университет',
    edu4:'Электропривод и автоматика промышленных установок',
    present:'настоящее время',

    't-lang':'Языки',
    l1n:'Русский', l1l:'Родной',
    l2n:'Английский', l2l:'A2 — элементарный, чтение технической документации',

    't-soft':'Личные качества',
    soft1:'Коммуникабельность',soft2:'Самообучение',soft3:'Ответственность',
    soft4:'Внимательность к деталям',soft5:'Многозадачность',soft6:'Терпение с пользователями',

    't-blog':'Блог',
    'blog-loading':'Загрузка...',

    footer:'© 2026 Андрей Шинкарев'
  },
  en: {
    pdf:'Download PDF', theme_dark:'Dark', theme_light:'Light',
    role:'Engineer · Tech Support · Junior Java · Growing into DevOps',
    summary:'Engineer with 8+ years of experience across IT and engineering roles — from PC and office equipment maintenance in public-sector and commercial organisations to CAD design and B2B/customer-facing work at Yandex and Tinkoff Bank. Currently developing my Java stack (Netology, Southern Federal University) and looking for an L1/L2 support role with a growth path into development or DevOps.',
    'location-lbl':'Location', 'location-val':'Stavropol, Russia',
    'phone-lbl':'Phone',
    open:'Open to opportunities',

    't-about':'About',
    about:'I stay calm under pressure, track down root causes and see problems through to resolution. Over 8 years I have moved from lab assistant and electronics technician to lead engineer and bank representative. I bridge the support and engineering mindset — from hardware diagnostics and electronic document workflows to automating repetitive tasks.',

    't-exp':'Experience — 8 years 3 months',
    'exp1-title':'Lead Engineer',
    'exp1-date':'January 2024 — June 2024',
    'exp1-sub':'Nevinnomyssk branch of Stavropolmeliovodkhoz (state water-management authority)',
    'exp1-1':'Reporting and official documentation.',
    'exp1-2':'Electronic document workflow.',
    'exp1-3':'Maintenance of PCs and office equipment.',

    'exp2-title':'B2B Support Operator (Tier 1)',
    'exp2-date':'August 2021 — October 2021',
    'exp2-sub':'Yandex LLC — Russian operators group (Business support)',
    'exp2-1':'Onboarding new B2B clients.',
    'exp2-2':'Worked in ticketing and task-tracking systems.',
    'exp2-3':'Part-time / secondary employment.',

    'exp3-title':'Bank Representative',
    'exp3-date':'June 2019 — May 2021',
    'exp3-sub':'Tinkoff Bank, Nevinnomyssk',
    'exp3-1':'Field trips across Stavropol and Krasnodar regions.',
    'exp3-2':'Customer meetings and product delivery.',
    'exp3-3':'Customer consulting on banking products.',
    'exp3-4':'Cross-selling additional services.',

    'exp4-title':'Design Engineer',
    'exp4-date':'December 2015 — May 2017',
    'exp4-sub':'Nevinnomyssk Electromechanical Plant',
    'exp4-1':'Designed parts and assemblies for industrial equipment.',
    'exp4-2':'Designed tooling (stamps and fixtures).',
    'exp4-3':'3D modelling in T-FLEX CAD.',

    'exp5-title':'Fire-Prevention Engineer',
    'exp5-date':'September 2014 — September 2015',
    'exp5-sub':'Federal Fire Service, Stavropol Region (Unit 4)',
    'exp5-1':'Reporting and electronic document workflow.',
    'exp5-2':'Maintenance of PCs and office equipment.',
    'exp5-3':'Installed call-recording and video-conferencing systems.',

    'exp6-title':'Computer Operator / Programmer',
    'exp6-date':'July 2012 — February 2014',
    'exp6-sub':'Municipal Dental Clinic, Nevinnomyssk',
    'exp6-1':'Maintained the patient database.',
    'exp6-2':'Supported the "electronic registry" application.',
    'exp6-3':'Maintenance of PCs and office equipment.',

    'exp7-title':'Electronics Technician',
    'exp7-date':'2008, 2011 — 2012',
    'exp7-sub':'Energomera Concern, Nevinnomyssk',
    'exp7-1':'Tuning, testing and validation of electromechanical instrument assemblies.',
    'exp7-2':'Microcontroller programming.',
    'exp7-3':'Repair of electromechanical devices.',

    't-proj':'Projects',
    proj1:'Academic backend project with CRUD operations, a User document model and error handling via GlobalExceptionHandler.',
    'proj2-title': 'TODO App — CI/CD',
    proj2: 'REST API for task management with a full CI/CD pipeline: Maven build, Docker Hub image publishing and automated SSH deploy to a VM via GitHub Actions.',
    'proj3':'Responsive landing page built from scratch without any CSS framework.',
    'proj4-title': 'Monitoring Stack',
    proj4: 'Spring Boot monitoring stack: metrics via Prometheus, dashboards in Grafana, launched with a single docker-compose command.',

    't-goal':'Career Focus',
    goal:'Looking for an L1/L2 support or support engineer role where I can deliver value immediately thanks to my engineering background while strengthening my stack: Java, Spring Boot, Docker, Linux, SQL and automation.',
    s1:'Support L1/L2', s2:'Junior Developer', s3:'Java / DevOps',

    't-contact':'Contact Me',
    'f-name':'Name','f-subj':'Subject','f-msg':'Message','f-send':'Send Message',

    't-skills':'Skills',
    'sk-dev':'Development','sk-tools':'Tools','sk-sup':'Support & Office',
    'tag-diag':'Diagnostics','tag-doc':'Electronic document workflow',
    'tag-tts':'Task tracking systems','tag-orgt':'Office equipment',

    't-edu':'Education',
    'edu1-org':'Southern Federal University',
    edu1:'Institute of Computer Technologies and Information Security · 09.03.01 Computer Science and Engineering',
    'edu1-date':'Expected graduation — 2029, part-time',
    edu2:'Java Developer Course',
    'edu3-org':'Stavropol State Agrarian University',
    edu3:'Web development per WorldSkills "Web Design and Development" standard',
    'edu4-org':'North-Caucasus Federal University',
    edu4:'Electric Drive and Automation of Industrial Installations',
    present:'present',

    't-lang':'Languages',
    l1n:'Russian', l1l:'Native',
    l2n:'English', l2l:'A2 — elementary, technical reading',

    't-soft':'Soft Skills',
    soft1:'Communication',soft2:'Self-learning',soft3:'Responsibility',
    soft4:'Attention to detail',soft5:'Multitasking',soft6:'Patience with users',

    't-blog':'Blog',
    'blog-loading':'Loading...',
    
    footer:'© 2026 Andrey Shinkarev'
    // footer:'© 2026 Andrey Shinkarev · Hand-built, sources on GitHub.'
  }
};

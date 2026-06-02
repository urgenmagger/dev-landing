import mobileImg from '../assets/projects/mobile.png';
import webImg from '../assets/projects/web.png';
import fullstackImg from '../assets/projects/fullstack.png';

export interface StackItem {
  id: string;
  icon: 'smartphone' | 'code' | 'sparkles';
  title: string;
  description: string;
}

export interface WorkflowStep {
  step: string;
  title: string;
  description: string;
}

export interface CaseItem {
  id: string;
  title: string;
  description: string;
  tags: string[];
  image?: string;
  imageAlt?: string;
}

export interface AiCard {
  number: string;
  title: string;
  description: string;
}

export interface LinkItem {
  label: string;
  url: string;
}

export interface FieldDef {
  label: string;
  placeholder: string;
}

export interface LandingContent {
  brand: { name: string };

  nav: {
    stack: string;
    howIWork: string;
    projects: string;
    aiApproach: string;
    contactMe: string;
    techStack: string;
    featuredProjects: string;
    toggleMenu: string;
  };

  hero: {
    title: string;
    titleHighlight: string;
    titleSuffix: string;
    subtitle: string;
    ctaPrimary: string;
    ctaOutline: string;
    availability: string;
    badges: string[];
  };

  stack: {
    title: string;
    titleHighlight: string;
    subtitle: string;
    cards: StackItem[];
  };

  howIWork: {
    title: string;
    subtitle: string;
    steps: WorkflowStep[];
  };

  projects: {
    title: string;
    subtitle: string;
    items: CaseItem[];
  };

  aiApproach: {
    title: string;
    titleHighlight: string;
    subtitle: string;
    cards: AiCard[];
  };

  contacts: {
    title: string;
    subtitle: string;
    links: LinkItem[];
  };

  contactForm: {
    title: string;
    titleHighlight: string;
    subtitle: string;
    fields: {
      name: FieldDef;
      phone: FieldDef;
      email: FieldDef;
      comment: FieldDef;
    };
    validation: {
      nameMin: string;
      nameMax: string;
      phoneMin: string;
      phoneMax: string;
      emailInvalid: string;
      commentMin: string;
      commentMax: string;
    };
    submit: string;
    submitting: string;
    success: { title: string; detail: string };
    error: { default: string };
    aiImprove: string;
    aiImproving: string;
    aiError: string;
  };

  footer: {
    copyright: string;
    techFootnote: string;
    links: LinkItem[];
  };
}

export const CONTENT: LandingContent = {
  brand: {
    name: 'Evgen Magger',
  },

  nav: {
    stack: 'Стек',
    howIWork: 'Как я работаю',
    projects: 'Проекты',
    aiApproach: 'AI подход',
    contactMe: 'Связаться',
    techStack: 'Технологии',
    featuredProjects: 'Проекты',
    toggleMenu: 'Меню',
  },

  hero: {
    title: 'React Native и Frontend-разработчик, который делает ',
    titleHighlight: 'готовые к продукту',
    titleSuffix: ' интерфейсы',
    subtitle:
      'Я разрабатываю мобильные и веб-интерфейсы, интегрирую API, работаю с формами, медиа, видео, производительностью и использую AI-инструменты, чтобы быстрее находить решения без потери качества.',
    ctaPrimary: 'Обсудить проект',
    ctaOutline: 'Посмотреть кейсы',
    availability: 'Доступен для удалённой работы',
    badges: [
      'React Native / React / TypeScript',
      'API-интеграции',
      'Производительность мобильных приложений',
      'AI-assisted development',
    ],
  },

  stack: {
    title: 'Инженерный ',
    titleHighlight: 'стек',
    subtitle: 'Основные технологии, которые я использую для разработки мобильных и веб-приложений.',
    cards: [
      {
        id: 'stack-rn',
        title: 'React Native',
        description:
          'Кроссплатформенные мобильные приложения с нативными модулями, работой с медиа, камерой, видео и производительностью.',
        icon: 'smartphone',
      },
      {
        id: 'stack-ts',
        title: 'TypeScript',
        description:
          'Строгая типизация, понятные контракты данных и поддерживаемый код.',
        icon: 'code',
      },
      {
        id: 'stack-api',
        title: 'API-интеграции',
        description:
          'Подключение frontend к backend API, обработка loading/success/error состояний, валидация и работа с формами.',
        icon: 'code',
      },
      {
        id: 'stack-ai',
        title: 'AI-инструменты',
        description:
          'Использую AI для анализа задач, черновиков решений, ревью кода и поиска edge cases, но финальные решения проверяю вручную.',
        icon: 'sparkles',
      },
    ],
  },

  howIWork: {
    title: 'Как я работаю',
    subtitle:
      'Мой подход к разработке: сначала понять задачу и ограничения, затем спроектировать контракт, реализовать и проверить результат.',
    steps: [
      {
        step: '01',
        title: 'Понимание задачи',
        description:
          'Разбираю цель продукта, пользовательский сценарий, ограничения API и возможные edge cases до начала реализации.',
      },
      {
        step: '02',
        title: 'Контракт',
        description:
          'Определяю структуру данных, API-запросы, DTO, состояния интерфейса и обработку ошибок.',
      },
      {
        step: '03',
        title: 'Реализация',
        description:
          'Пишу интерфейс итеративно: сначала рабочий сценарий, затем улучшение структуры, UX, адаптивности и обработки состояний.',
      },
      {
        step: '04',
        title: 'Проверка с AI и вручную',
        description:
          'Использую AI как дополнительное ревью, но каждое предложение проверяю сам: код, типы, сборку, API и поведение в браузере.',
      },
    ],
  },

  projects: {
    title: 'Проекты и опыт',
    subtitle:
      'Реальный коммерческий опыт разработки в трёх направлениях: мобильные приложения, веб-интерфейсы и серверная логика.',
    items: [
      {
        id: 'case-mobile',
        title: 'React Native / Mobile',
        description:
          'Разрабатывал и поддерживал production-приложения на React Native: архитектура, медиа-пайплайн, кеширование, нативные модули iOS/Android и подготовка стабильных релизов.',
        tags: ['React Native', 'TypeScript', 'iOS / Android', 'Native Modules', 'Performance'],
        image: mobileImg,
        imageAlt: 'Мобильная разработка на React Native',
      },
      {
        id: 'case-web',
        title: 'Web / React',
        description:
          'Участвовал в разработке CRM и web-интерфейсов на React: формы, таблицы, Material UI, Redux/React Query, интеграция с REST/GraphQL API.',
        tags: ['React', 'TypeScript', 'Material UI', 'Redux', 'React Query'],
        image: webImg,
        imageAlt: 'Веб-разработка на React',
      },
      {
        id: 'case-fullstack',
        title: 'Fullstack / API',
        description:
          'Работал с backend-частью проектов: REST API, Rails/Node.js, PostgreSQL, JWT/Devise-авторизация, валидация данных и интеграция frontend с серверной логикой.',
        tags: ['REST API', 'Node.js', 'Rails', 'PostgreSQL', 'Auth'],
        image: fullstackImg,
        imageAlt: 'Fullstack и серверная разработка',
      },
    ],
  },

  aiApproach: {
    title: 'Как я использую ',
    titleHighlight: 'AI',
    subtitle:
      'AI ускоряет работу, но не заменяет инженерную проверку. Я использую его как помощника для анализа, генерации черновиков и ревью.',
    cards: [
      {
        number: '01',
        title: 'Анализ и черновики',
        description:
          'Использую AI, чтобы быстрее разложить задачу, сравнить варианты реализации и подготовить первый план.',
      },
      {
        number: '02',
        title: 'Code review и поиск ошибок',
        description:
          'Проверяю код через AI, чтобы найти потенциальные edge cases, проблемы с типами, состояниями и обработкой ошибок.',
      },
      {
        number: '03',
        title: 'Scaffolding и boilerplate',
        description:
          'Рутинные части вроде форм, схем валидации, API-клиентов и README можно быстрее подготовить с AI, а затем вручную адаптировать под проект.',
      },
      {
        number: '04',
        title: 'Ручная проверка',
        description:
          'Финальное решение всегда проверяю сам: сборка, типы, curl-запросы, поведение формы и пользовательские состояния.',
      },
    ],
  },

  contacts: {
    title: 'Контакты',
    subtitle:
      'Можно связаться со мной для обсуждения проекта, сотрудничества или технической задачи.',
    links: [
      { label: 'GitHub', url: 'https://github.com/urgenmagger' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/evgen-megger-5aa783125/' },
      { label: 'Telegram', url: 'https://t.me/Magger_Urgen' },
      { label: 'Email', url: 'mailto:evgen.magger@gmail.com' },
    ],
  },

  contactForm: {
    title: 'Давайте обсудим ',
    titleHighlight: 'задачу',
    subtitle:
      'Опишите проект или идею. Я посмотрю сообщение и вернусь с ответом.',
    fields: {
      name: { label: 'Имя', placeholder: 'Ваше имя' },
      phone: { label: 'Телефон', placeholder: '+7 999 000-00-00' },
      email: { label: 'Email', placeholder: 'you@example.com' },
      comment: {
        label: 'Комментарий',
        placeholder: 'Опишите проект, сроки и что нужно сделать...',
      },
    },
    validation: {
      nameMin: 'Имя должно быть не короче 2 символов',
      nameMax: 'Имя должно быть не длиннее 80 символов',
      phoneMin: 'Телефон должен быть не короче 6 символов',
      phoneMax: 'Телефон должен быть не длиннее 40 символов',
      emailInvalid: 'Введите корректный email',
      commentMin: 'Комментарий должен быть не короче 10 символов',
      commentMax: 'Комментарий должен быть не длиннее 2000 символов',
    },
    submit: 'Отправить сообщение',
    submitting: 'Отправка...',
    success: {
      title: 'Сообщение отправлено. Спасибо!',
      detail: 'Я посмотрю сообщение и вернусь с ответом.',
    },
    error: {
      default: 'Не удалось отправить сообщение. Попробуйте позже.',
    },
    aiImprove: 'Улучшить с AI',
    aiImproving: 'AI улучшает...',
    aiError: 'Не удалось улучшить текст. Попробуйте позже.',
  },

  footer: {
    copyright: '© 2024–2026. Собрано с вниманием к деталям и с помощью AI.',
    techFootnote: 'React, TypeScript, Node.js',
    links: [
      { label: 'GitHub', url: 'https://github.com/urgenmagger' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/evgen-megger-5aa783125/' },
      { label: 'Telegram', url: 'https://t.me/Magger_Urgen' },
      { label: 'Email', url: 'mailto:evgen.magger@gmail.com' },
    ],
  },
};

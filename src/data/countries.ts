import { Country } from '../types';

export const countries: Country[] = [
  {
    id: 'portugal',
    name: 'Portugal',
    nameRu: 'Португалия',
    flag: '🇵🇹',
    taxResidencyDays: 183,
    incomeTaxRate: { min: 14.5, max: 48 },
    freelanceTaxRate: 20,
    capitalGainsTax: 28,
    cryptoTax: 28,
    digitalNomadVisa: true,
    nhrProgram: true,
    description: 'Популярное направление для digital nomads с программой NHR, позволяющей значительно снизить налоги на 10 лет',
    pros: [
      'Программа NHR - налог 20% на доход из-за рубежа',
      'Digital Nomad Visa доступна',
      'Высокое качество жизни',
      'Мягкий климат',
      'Относительно низкая стоимость жизни в ЕС'
    ],
    cons: [
      'Высокая бюрократия',
      'NHR программу планируют изменить',
      'Португальский язык может быть барьером',
      'Медленный интернет в некоторых регионах'
    ],
    bestFor: ['Фрилансеры', 'Удаленные работники', 'Инвесторы', 'Пенсионеры']
  },
  {
    id: 'spain',
    name: 'Spain',
    nameRu: 'Испания',
    flag: '🇪🇸',
    taxResidencyDays: 183,
    incomeTaxRate: { min: 19, max: 47 },
    freelanceTaxRate: 30,
    capitalGainsTax: 23,
    cryptoTax: 23,
    digitalNomadVisa: true,
    nhrProgram: false,
    description: 'Испания предлагает новую визу для digital nomads с специальным налоговым режимом Beckham Law',
    pros: [
      'Beckham Law - фиксированный налог 24% для новых резидентов',
      'Digital Nomad Visa с 2023',
      'Отличный климат',
      'Развитая инфраструктура',
      'Большое международное сообщество'
    ],
    cons: [
      'Высокие налоги для обычных резидентов',
      'Дорогая недвижимость в крупных городах',
      'Сложная налоговая система',
      'Высокая стоимость жизни в Барселоне/Мадриде'
    ],
    bestFor: ['IT специалисты', 'Высокооплачиваемые профессионалы', 'Предприниматели']
  },
  {
    id: 'georgia',
    name: 'Georgia',
    nameRu: 'Грузия',
    flag: '🇬🇪',
    taxResidencyDays: 183,
    incomeTaxRate: { min: 20, max: 20 },
    freelanceTaxRate: 1,
    capitalGainsTax: 0,
    cryptoTax: 0,
    digitalNomadVisa: true,
    nhrProgram: false,
    description: 'Грузия - налоговый рай для IT фрилансеров с программой Virtual Zone и всего 1% налогом',
    pros: [
      'Virtual Zone - 1% налог для IT фрилансеров',
      'Нет налога на криптовалюту',
      'Нет налога на прирост капитала',
      'Очень низкая стоимость жизни',
      'Простое получение резидентства',
      'Безвизовый въезд для граждан РФ на 1 год'
    ],
    cons: [
      'Грузинский язык сложен для изучения',
      'Небольшой рынок труда',
      'Политическая нестабильность региона',
      'Ограниченное медицинское обслуживание'
    ],
    bestFor: ['IT фрилансеры', 'Криптотрейдеры', 'Стартаперы', 'Бюджетные путешественники']
  },
  {
    id: 'estonia',
    name: 'Estonia',
    nameRu: 'Эстония',
    flag: '🇪🇪',
    taxResidencyDays: 183,
    incomeTaxRate: { min: 20, max: 20 },
    freelanceTaxRate: 20,
    capitalGainsTax: 20,
    cryptoTax: 20,
    digitalNomadVisa: true,
    nhrProgram: false,
    description: 'Самая digital-friendly страна Европы с e-Residency программой',
    pros: [
      'E-Residency программа',
      'Налог платится только при выводе прибыли',
      'Цифровое правительство',
      'Простая налоговая система',
      'Член ЕС и НАТО'
    ],
    cons: [
      'Холодный климат',
      'Высокая стоимость жизни',
      'Маленькая страна с ограниченными возможностями',
      'Налог 20% при выплате дивидендов'
    ],
    bestFor: ['IT предприниматели', 'Владельцы онлайн-бизнесов', 'E-commerce']
  },
  {
    id: 'uae',
    name: 'United Arab Emirates',
    nameRu: 'ОАЭ',
    flag: '🇦🇪',
    taxResidencyDays: 183,
    incomeTaxRate: { min: 0, max: 0 },
    freelanceTaxRate: 0,
    capitalGainsTax: 0,
    cryptoTax: 0,
    digitalNomadVisa: true,
    nhrProgram: false,
    description: 'Дубай - налоговый рай с нулевым подоходным налогом и множеством возможностей',
    pros: [
      'Нет подоходного налога (0%)',
      'Отличная инфраструктура',
      'Безопасность',
      'Множество free zones для бизнеса',
      'Высокое качество жизни',
      'Международный бизнес-хаб'
    ],
    cons: [
      'Очень высокая стоимость жизни',
      'Жаркий климат',
      'Культурные ограничения',
      'Дорогая аренда',
      'Новый корпоративный налог 9% (с 2023)'
    ],
    bestFor: ['Высокооплачиваемые профессионалы', 'Предприниматели', 'Инвесторы', 'Криптотрейдеры']
  },
  {
    id: 'cyprus',
    name: 'Cyprus',
    nameRu: 'Кипр',
    flag: '🇨🇾',
    taxResidencyDays: 60,
    incomeTaxRate: { min: 0, max: 35 },
    freelanceTaxRate: 12.5,
    capitalGainsTax: 0,
    cryptoTax: 0,
    digitalNomadVisa: true,
    nhrProgram: false,
    description: 'Кипр предлагает один из самых низких порогов резидентства в ЕС - всего 60 дней',
    pros: [
      'Низкий порог резидентства - 60 дней',
      'Нет налога на криптовалюту',
      'Нет налога на дивиденды для нерезидентов',
      'Член ЕС',
      'Отличный климат',
      'Низкие налоги на бизнес (12.5%)'
    ],
    cons: [
      'Маленький рынок труда',
      'Зависимость от туризма',
      'Дорогая недвижимость',
      'Ограниченные возможности для роста карьеры'
    ],
    bestFor: ['Криптотрейдеры', 'Инвесторы', 'Владельцы компаний', 'Консультанты']
  },
  {
    id: 'croatia',
    name: 'Croatia',
    nameRu: 'Хорватия',
    flag: '🇭🇷',
    taxResidencyDays: 183,
    incomeTaxRate: { min: 20, max: 30 },
    freelanceTaxRate: 25,
    capitalGainsTax: 10,
    cryptoTax: 10,
    digitalNomadVisa: true,
    nhrProgram: false,
    description: 'Хорватия - отличный выбор для digital nomads с красивой природой и доступными ценами',
    pros: [
      'Digital Nomad Visa на 1 год',
      'Относительно низкие налоги',
      'Красивая природа и побережье',
      'Член ЕС',
      'Хорошее качество жизни'
    ],
    cons: [
      'Небольшой рынок труда',
      'Хорватский язык сложен',
      'Сезонная экономика (туризм)',
      'Ограниченные возможности для карьеры'
    ],
    bestFor: ['Digital nomads', 'Удаленные работники', 'Фрилансеры']
  },
  {
    id: 'thailand',
    name: 'Thailand',
    nameRu: 'Таиланд',
    flag: '🇹🇭',
    taxResidencyDays: 180,
    incomeTaxRate: { min: 0, max: 35 },
    freelanceTaxRate: 15,
    capitalGainsTax: 15,
    cryptoTax: 15,
    digitalNomadVisa: false,
    nhrProgram: false,
    description: 'Таиланд - популярное направление для digital nomads с низкой стоимостью жизни',
    pros: [
      'Очень низкая стоимость жизни',
      'Отличная еда',
      'Тропический климат',
      'Развитая инфраструктура',
      'Большое сообщество экспатов',
      'Налоги только на доход, полученный в Таиланде'
    ],
    cons: [
      'Нет официальной digital nomad визы',
      'Сложности с долгосрочной визой',
      'Языковой барьер',
      'Загрязнение воздуха в крупных городах'
    ],
    bestFor: ['Digital nomads', 'Фрилансеры', 'Пенсионеры', 'Бюджетные путешественники']
  },
  {
    id: 'germany',
    name: 'Germany',
    nameRu: 'Германия',
    flag: '🇩🇪',
    taxResidencyDays: 183,
    incomeTaxRate: { min: 0, max: 45 },
    freelanceTaxRate: 35,
    capitalGainsTax: 26.375,
    cryptoTax: 0,
    digitalNomadVisa: false,
    nhrProgram: false,
    description: 'Германия - сильная экономика с высокими налогами, но отличными социальными гарантиями',
    pros: [
      'Сильная экономика',
      'Отличное социальное обеспечение',
      'Высокое качество жизни',
      'Нет налога на криптовалюту (hold > 1 год)',
      'Множество возможностей для карьеры'
    ],
    cons: [
      'Очень высокие налоги (до 45%)',
      'Сложная налоговая система',
      'Высокая стоимость жизни',
      'Бюрократия',
      'Холодный климат'
    ],
    bestFor: ['Высококвалифицированные специалисты', 'IT сектор', 'Инженеры', 'Исследователи']
  },
  {
    id: 'poland',
    name: 'Poland',
    nameRu: 'Польша',
    flag: '🇵🇱',
    taxResidencyDays: 183,
    incomeTaxRate: { min: 12, max: 32 },
    freelanceTaxRate: 19,
    capitalGainsTax: 19,
    cryptoTax: 19,
    digitalNomadVisa: false,
    nhrProgram: false,
    description: 'Польша предлагает относительно низкие налоги в ЕС и быстро растущую IT-индустрию',
    pros: [
      'Низкие налоги по сравнению с другими странами ЕС',
      'Растущая IT-индустрия',
      'Относительно низкая стоимость жизни',
      'Член ЕС',
      'IP Box - 5% налог на доход от интеллектуальной собственности'
    ],
    cons: [
      'Холодный климат',
      'Языковой барьер',
      'Бюрократия',
      'Нестабильная политическая ситуация'
    ],
    bestFor: ['IT специалисты', 'Стартаперы', 'Фрилансеры']
  },
  {
    id: 'mexico',
    name: 'Mexico',
    nameRu: 'Мексика',
    flag: '🇲🇽',
    taxResidencyDays: 183,
    incomeTaxRate: { min: 1.92, max: 35 },
    freelanceTaxRate: 30,
    capitalGainsTax: 10,
    cryptoTax: 35,
    digitalNomadVisa: true,
    nhrProgram: false,
    description: 'Мексика - популярное направление для американских digital nomads с хорошим климатом',
    pros: [
      'Temporary Resident Visa для remote workers',
      'Низкая стоимость жизни',
      'Отличный климат',
      'Близость к США',
      'Развитая инфраструктура в крупных городах',
      'Большое сообщество экспатов'
    ],
    cons: [
      'Проблемы с безопасностью в некоторых регионах',
      'Нестабильная экономика',
      'Сложная налоговая система',
      'Коррупция'
    ],
    bestFor: ['Digital nomads', 'Remote workers', 'Американские экспаты']
  },
  {
    id: 'netherlands',
    name: 'Netherlands',
    nameRu: 'Нидерланды',
    flag: '🇳🇱',
    taxResidencyDays: 183,
    incomeTaxRate: { min: 9.28, max: 49.5 },
    freelanceTaxRate: 40,
    capitalGainsTax: 31,
    cryptoTax: 31,
    digitalNomadVisa: false,
    nhrProgram: false,
    description: 'Нидерланды предлагают 30% ruling для высококвалифицированных иностранных работников',
    pros: [
      '30% ruling - 30% дохода не облагается налогом (для квалифицированных иностранцев)',
      'Отличная инфраструктура',
      'Высокое качество жизни',
      'Английский язык широко распространен',
      'Член ЕС'
    ],
    cons: [
      'Очень высокая стоимость жизни',
      'Высокие налоги без 30% ruling',
      'Дождливый климат',
      'Дорогое жилье'
    ],
    bestFor: ['Высококвалифицированные специалисты', 'IT сектор', 'Международные компании']
  },
  {
    id: 'switzerland',
    name: 'Switzerland',
    nameRu: 'Швейцария',
    flag: '🇨🇭',
    taxResidencyDays: 90,
    incomeTaxRate: { min: 0, max: 40 },
    freelanceTaxRate: 15,
    capitalGainsTax: 0,
    cryptoTax: 0,
    digitalNomadVisa: false,
    nhrProgram: false,
    description: 'Швейцария - налоговый рай с высоким качеством жизни, но очень дорогая',
    pros: [
      'Низкие налоги в некоторых кантонах',
      'Нет налога на прирост капитала для частных лиц',
      'Нет налога на криптовалюту',
      'Высочайшее качество жизни',
      'Политическая стабильность',
      'Отличная инфраструктура'
    ],
    cons: [
      'Очень высокая стоимость жизни (самая дорогая в мире)',
      'Сложно получить разрешение на работу',
      'Языковой барьер (4 официальных языка)',
      'Высокие требования к иммигрантам'
    ],
    bestFor: ['Состоятельные инвесторы', 'Криптотрейдеры', 'Международные бизнесмены']
  },
  {
    id: 'singapore',
    name: 'Singapore',
    nameRu: 'Сингапур',
    flag: '🇸🇬',
    taxResidencyDays: 183,
    incomeTaxRate: { min: 0, max: 22 },
    freelanceTaxRate: 17,
    capitalGainsTax: 0,
    cryptoTax: 0,
    digitalNomadVisa: false,
    nhrProgram: false,
    description: 'Сингапур - финансовый центр Азии с низкими налогами и отличной инфраструктурой',
    pros: [
      'Низкие налоги (максимум 22%)',
      'Нет налога на прирост капитала',
      'Нет налога на криптовалюту',
      'Отличная инфраструктура',
      'Безопасность',
      'Английский язык'
    ],
    cons: [
      'Очень высокая стоимость жизни',
      'Строгие законы',
      'Влажный климат',
      'Маленькая территория',
      'Дорогое жилье'
    ],
    bestFor: ['Финансовые специалисты', 'Криптотрейдеры', 'Стартаперы', 'Международный бизнес']
  },
  {
    id: 'malaysia',
    name: 'Malaysia',
    nameRu: 'Малайзия',
    flag: '🇲🇾',
    taxResidencyDays: 182,
    incomeTaxRate: { min: 0, max: 30 },
    freelanceTaxRate: 24,
    capitalGainsTax: 0,
    cryptoTax: 0,
    digitalNomadVisa: true,
    nhrProgram: false,
    description: 'Малайзия - доступная страна в Азии с программой MM2H и хорошей инфраструктурой',
    pros: [
      'Digital Nomad Visa (DE Rantau)',
      'Программа MM2H для долгосрочного проживания',
      'Низкая стоимость жизни',
      'Нет налога на криптовалюту',
      'Налоги только на доход из Малайзии',
      'Английский язык распространен'
    ],
    cons: [
      'Влажный тропический климат',
      'Исламское законодательство в некоторых штатах',
      'Медленный интернет в некоторых регионах',
      'Бюрократия'
    ],
    bestFor: ['Digital nomads', 'Пенсионеры', 'Криптотрейдеры', 'Бюджетные путешественники']
  },
  {
    id: 'vietnam',
    name: 'Vietnam',
    nameRu: 'Вьетнам',
    flag: '🇻🇳',
    taxResidencyDays: 183,
    incomeTaxRate: { min: 5, max: 35 },
    freelanceTaxRate: 10,
    capitalGainsTax: 20,
    cryptoTax: 0,
    digitalNomadVisa: false,
    nhrProgram: false,
    description: 'Вьетнам - быстро развивающаяся страна с очень низкой стоимостью жизни',
    pros: [
      'Очень низкая стоимость жизни',
      'Быстрый интернет',
      'Отличная еда',
      'Безопасность',
      'Растущая экономика',
      'Большое сообщество digital nomads'
    ],
    cons: [
      'Нет официальной digital nomad визы',
      'Сложности с долгосрочной визой',
      'Языковой барьер',
      'Загрязнение в крупных городах',
      'Трафик'
    ],
    bestFor: ['Digital nomads', 'Фрилансеры', 'Бюджетные путешественники', 'Стартаперы']
  },
  {
    id: 'indonesia',
    name: 'Indonesia',
    nameRu: 'Индонезия',
    flag: '🇮🇩',
    taxResidencyDays: 183,
    incomeTaxRate: { min: 5, max: 35 },
    freelanceTaxRate: 30,
    capitalGainsTax: 0,
    cryptoTax: 0,
    digitalNomadVisa: false,
    nhrProgram: false,
    description: 'Индонезия (Бали) - рай для digital nomads с низкой стоимостью жизни',
    pros: [
      'Очень низкая стоимость жизни',
      'Отличный климат',
      'Красивая природа',
      'Большое сообщество digital nomads',
      'Йога и wellness культура',
      'Налоги только на доход из Индонезии'
    ],
    cons: [
      'Нет официальной digital nomad визы (работают над этим)',
      'Визовые ограничения',
      'Медленный интернет в некоторых местах',
      'Коррупция',
      'Стихийные бедствия'
    ],
    bestFor: ['Digital nomads', 'Фрилансеры', 'Серферы', 'Wellness энтузиасты']
  },
  {
    id: 'canada',
    name: 'Canada',
    nameRu: 'Канада',
    flag: '🇨🇦',
    taxResidencyDays: 183,
    incomeTaxRate: { min: 15, max: 33 },
    freelanceTaxRate: 26.5,
    capitalGainsTax: 13.25,
    cryptoTax: 13.25,
    digitalNomadVisa: false,
    nhrProgram: false,
    description: 'Канада - страна с высоким качеством жизни и развитой IT-индустрией',
    pros: [
      'Высокое качество жизни',
      'Развитая IT-индустрия',
      'Мультикультурализм',
      'Хорошее образование и медицина',
      'Политическая стабильность',
      'Близость к США'
    ],
    cons: [
      'Высокие налоги',
      'Высокая стоимость жизни',
      'Очень холодный климат',
      'Дорогое жилье в крупных городах',
      'Сложно получить разрешение на работу'
    ],
    bestFor: ['IT специалисты', 'Инженеры', 'Исследователи', 'Иммигранты']
  },
  {
    id: 'italy',
    name: 'Italy',
    nameRu: 'Италия',
    flag: '🇮🇹',
    taxResidencyDays: 183,
    incomeTaxRate: { min: 23, max: 43 },
    freelanceTaxRate: 35,
    capitalGainsTax: 26,
    cryptoTax: 26,
    digitalNomadVisa: true,
    nhrProgram: false,
    description: 'Италия предлагает программу для digital nomads и специальный режим для пенсионеров',
    pros: [
      'Digital Nomad Visa с 2024',
      'Flat tax 7% для пенсионеров на юге',
      'Отличный климат',
      'Богатая культура',
      'Качественная еда',
      'Член ЕС'
    ],
    cons: [
      'Высокие налоги для обычных резидентов',
      'Бюрократия',
      'Медленная экономика',
      'Высокая стоимость жизни в крупных городах',
      'Языковой барьер'
    ],
    bestFor: ['Digital nomads', 'Пенсионеры', 'Художники', 'Гурманы']
  },
  {
    id: 'norway',
    name: 'Norway',
    nameRu: 'Норвегия',
    flag: '🇳🇴',
    taxResidencyDays: 183,
    incomeTaxRate: { min: 22, max: 38.2 },
    freelanceTaxRate: 30,
    capitalGainsTax: 22,
    cryptoTax: 22,
    digitalNomadVisa: false,
    nhrProgram: false,
    description: 'Норвегия - страна с высочайшим качеством жизни, но высокими налогами',
    pros: [
      'Высочайшее качество жизни',
      'Отличное социальное обеспечение',
      'Политическая стабильность',
      'Красивая природа',
      'Высокие зарплаты',
      'Английский язык распространен'
    ],
    cons: [
      'Очень высокие налоги',
      'Очень высокая стоимость жизни',
      'Холодный климат',
      'Дорогое жилье',
      'Сложно получить разрешение на работу'
    ],
    bestFor: ['Высококвалифицированные специалисты', 'Инженеры нефтегазовой отрасли']
  }
];

export const getCountryById = (id: string): Country | undefined => {
  return countries.find(c => c.id === id);
};

export const getCountryByName = (name: string): Country | undefined => {
  return countries.find(c => c.name.toLowerCase() === name.toLowerCase() || c.nameRu.toLowerCase() === name.toLowerCase());
};

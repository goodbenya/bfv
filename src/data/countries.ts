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
  }
];

export const getCountryById = (id: string): Country | undefined => {
  return countries.find(c => c.id === id);
};

export const getCountryByName = (name: string): Country | undefined => {
  return countries.find(c => c.name.toLowerCase() === name.toLowerCase() || c.nameRu.toLowerCase() === name.toLowerCase());
};

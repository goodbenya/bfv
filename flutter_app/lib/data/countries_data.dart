import '../models/country.dart';

final List<Country> countries = [
  // Европа
  const Country(
    id: 'portugal',
    name: 'Portugal',
    nameRu: 'Португалия',
    flag: '🇵🇹',
    taxResidencyDays: 183,
    incomeTaxRate: TaxRate(min: 14.5, max: 48),
    freelanceTaxRate: 20,
    capitalGainsTax: 28,
    cryptoTax: 28,
    digitalNomadVisa: true,
    nhrProgram: true,
    description:
        'Популярное направление для digital nomads с программой NHR, позволяющей значительно снизить налоги на 10 лет',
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
    bestFor: ['Фрилансеры', 'Удаленные работники', 'Инвесторы', 'Пенсионеры'],
  ),
  const Country(
    id: 'spain',
    name: 'Spain',
    nameRu: 'Испания',
    flag: '🇪🇸',
    taxResidencyDays: 183,
    incomeTaxRate: TaxRate(min: 19, max: 47),
    freelanceTaxRate: 30,
    capitalGainsTax: 23,
    cryptoTax: 23,
    digitalNomadVisa: true,
    nhrProgram: false,
    description:
        'Испания предлагает новую визу для digital nomads с специальным налоговым режимом Beckham Law',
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
    bestFor: [
      'IT специалисты',
      'Высокооплачиваемые профессионалы',
      'Предприниматели'
    ],
  ),
  const Country(
    id: 'georgia',
    name: 'Georgia',
    nameRu: 'Грузия',
    flag: '🇬🇪',
    taxResidencyDays: 183,
    incomeTaxRate: TaxRate(min: 20, max: 20),
    freelanceTaxRate: 1,
    capitalGainsTax: 0,
    cryptoTax: 0,
    digitalNomadVisa: true,
    nhrProgram: false,
    description:
        'Грузия - налоговый рай для IT фрилансеров с программой Virtual Zone и всего 1% налогом',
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
    bestFor: [
      'IT фрилансеры',
      'Криптотрейдеры',
      'Стартаперы',
      'Бюджетные путешественники'
    ],
  ),
  const Country(
    id: 'estonia',
    name: 'Estonia',
    nameRu: 'Эстония',
    flag: '🇪🇪',
    taxResidencyDays: 183,
    incomeTaxRate: TaxRate(min: 20, max: 20),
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
    bestFor: [
      'IT предприниматели',
      'Владельцы онлайн-бизнесов',
      'E-commerce'
    ],
  ),
  const Country(
    id: 'uae',
    name: 'United Arab Emirates',
    nameRu: 'ОАЭ',
    flag: '🇦🇪',
    taxResidencyDays: 183,
    incomeTaxRate: TaxRate(min: 0, max: 0),
    freelanceTaxRate: 0,
    capitalGainsTax: 0,
    cryptoTax: 0,
    digitalNomadVisa: true,
    nhrProgram: false,
    description:
        'Дубай - налоговый рай с нулевым подоходным налогом и множеством возможностей',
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
    bestFor: [
      'Высокооплачиваемые профессионалы',
      'Предприниматели',
      'Инвесторы',
      'Криптотрейдеры'
    ],
  ),
  const Country(
    id: 'cyprus',
    name: 'Cyprus',
    nameRu: 'Кипр',
    flag: '🇨🇾',
    taxResidencyDays: 60,
    incomeTaxRate: TaxRate(min: 0, max: 35),
    freelanceTaxRate: 12.5,
    capitalGainsTax: 0,
    cryptoTax: 0,
    digitalNomadVisa: true,
    nhrProgram: false,
    description:
        'Кипр предлагает один из самых низких порогов резидентства в ЕС - всего 60 дней',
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
    bestFor: [
      'Криптотрейдеры',
      'Инвесторы',
      'Владельцы компаний',
      'Консультанты'
    ],
  ),
  const Country(
    id: 'croatia',
    name: 'Croatia',
    nameRu: 'Хорватия',
    flag: '🇭🇷',
    taxResidencyDays: 183,
    incomeTaxRate: TaxRate(min: 20, max: 30),
    freelanceTaxRate: 25,
    capitalGainsTax: 10,
    cryptoTax: 10,
    digitalNomadVisa: true,
    nhrProgram: false,
    description:
        'Хорватия - отличный выбор для digital nomads с красивой природой и доступными ценами',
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
    bestFor: ['Digital nomads', 'Удаленные работники', 'Фрилансеры'],
  ),
  const Country(
    id: 'germany',
    name: 'Germany',
    nameRu: 'Германия',
    flag: '🇩🇪',
    taxResidencyDays: 183,
    incomeTaxRate: TaxRate(min: 0, max: 45),
    freelanceTaxRate: 35,
    capitalGainsTax: 26.375,
    cryptoTax: 0,
    digitalNomadVisa: false,
    nhrProgram: false,
    description:
        'Германия - сильная экономика с высокими налогами, но отличными социальными гарантиями',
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
    bestFor: [
      'Высококвалифицированные специалисты',
      'IT сектор',
      'Инженеры',
      'Исследователи'
    ],
  ),
  const Country(
    id: 'italy',
    name: 'Italy',
    nameRu: 'Италия',
    flag: '🇮🇹',
    taxResidencyDays: 183,
    incomeTaxRate: TaxRate(min: 23, max: 43),
    freelanceTaxRate: 35,
    capitalGainsTax: 26,
    cryptoTax: 26,
    digitalNomadVisa: true,
    nhrProgram: false,
    description:
        'Италия предлагает специальные налоговые режимы для привлечения иностранных специалистов',
    pros: [
      'Специальный налоговый режим для иностранных работников',
      'Богатая культура и история',
      'Отличная кухня',
      'Высокое качество жизни',
      'Член ЕС'
    ],
    cons: [
      'Высокие налоги для обычных резидентов',
      'Бюрократия',
      'Медленная экономика',
      'Высокая стоимость жизни в крупных городах'
    ],
    bestFor: ['Специалисты с высокой квалификацией', 'Пенсионеры', 'Инвесторы'],
  ),
  const Country(
    id: 'poland',
    name: 'Poland',
    nameRu: 'Польша',
    flag: '🇵🇱',
    taxResidencyDays: 183,
    incomeTaxRate: TaxRate(min: 12, max: 32),
    freelanceTaxRate: 19,
    capitalGainsTax: 19,
    cryptoTax: 19,
    digitalNomadVisa: false,
    nhrProgram: false,
    description:
        'Польша - быстрорастущая экономика с разумными налогами и хорошим качеством жизни',
    pros: [
      'Умеренные налоги',
      'Растущая IT индустрия',
      'Относительно низкая стоимость жизни',
      'Член ЕС',
      'Хорошая инфраструктура'
    ],
    cons: [
      'Холодный климат',
      'Польский язык сложен',
      'Политическая напряженность',
      'Консервативное общество'
    ],
    bestFor: ['IT специалисты', 'Фрилансеры', 'Стартаперы'],
  ),
  const Country(
    id: 'czech',
    name: 'Czech Republic',
    nameRu: 'Чехия',
    flag: '🇨🇿',
    taxResidencyDays: 183,
    incomeTaxRate: TaxRate(min: 15, max: 23),
    freelanceTaxRate: 15,
    capitalGainsTax: 15,
    cryptoTax: 15,
    digitalNomadVisa: false,
    nhrProgram: false,
    description:
        'Чехия - привлекательная для IT специалистов страна с низкими налогами и центральным расположением',
    pros: [
      'Низкие налоги на доход',
      'Развитая IT индустрия',
      'Центр Европы',
      'Умеренная стоимость жизни',
      'Член ЕС'
    ],
    cons: [
      'Чешский язык сложен',
      'Небольшая страна',
      'Холодный климат зимой',
      'Ограниченные возможности за пределами Праги'
    ],
    bestFor: ['IT специалисты', 'Digital nomads', 'Фрилансеры'],
  ),

  // Азия
  const Country(
    id: 'thailand',
    name: 'Thailand',
    nameRu: 'Таиланд',
    flag: '🇹🇭',
    taxResidencyDays: 180,
    incomeTaxRate: TaxRate(min: 0, max: 35),
    freelanceTaxRate: 15,
    capitalGainsTax: 15,
    cryptoTax: 15,
    digitalNomadVisa: false,
    nhrProgram: false,
    description:
        'Таиланд - популярное направление для digital nomads с низкой стоимостью жизни',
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
    bestFor: [
      'Digital nomads',
      'Фрилансеры',
      'Пенсионеры',
      'Бюджетные путешественники'
    ],
  ),
  const Country(
    id: 'indonesia',
    name: 'Indonesia',
    nameRu: 'Индонезия',
    flag: '🇮🇩',
    taxResidencyDays: 183,
    incomeTaxRate: TaxRate(min: 5, max: 35),
    freelanceTaxRate: 25,
    capitalGainsTax: 25,
    cryptoTax: 0.1,
    digitalNomadVisa: true,
    nhrProgram: false,
    description:
        'Бали - рай для digital nomads с отличным климатом и низкими ценами',
    pros: [
      'Очень низкая стоимость жизни на Бали',
      'Digital Nomad Visa доступна',
      'Тропический климат',
      'Огромное сообщество digital nomads',
      'Отличные условия для серфинга и йоги',
      'Низкий налог на криптовалюту (0.1%)'
    ],
    cons: [
      'Плохой интернет в некоторых районах',
      'Сложности с визами',
      'Трафик в крупных городах',
      'Природные катаклизмы (вулканы, землетрясения)'
    ],
    bestFor: [
      'Digital nomads',
      'Фрилансеры',
      'Серферы',
      'Йога инструкторы'
    ],
  ),
  const Country(
    id: 'vietnam',
    name: 'Vietnam',
    nameRu: 'Вьетнам',
    flag: '🇻🇳',
    taxResidencyDays: 183,
    incomeTaxRate: TaxRate(min: 5, max: 35),
    freelanceTaxRate: 20,
    capitalGainsTax: 20,
    cryptoTax: 20,
    digitalNomadVisa: false,
    nhrProgram: false,
    description:
        'Вьетнам - быстрорастущая экономика с низкой стоимостью жизни и отличной едой',
    pros: [
      'Очень низкая стоимость жизни',
      'Безопасность',
      'Отличная кухня',
      'Быстрый интернет',
      'Растущая IT индустрия',
      'Красивая природа'
    ],
    cons: [
      'Нет digital nomad визы',
      'Языковой барьер',
      'Загрязнение в крупных городах',
      'Влажный климат'
    ],
    bestFor: [
      'Digital nomads',
      'Фрилансеры',
      'IT специалисты',
      'Бюджетные путешественники'
    ],
  ),
  const Country(
    id: 'singapore',
    name: 'Singapore',
    nameRu: 'Сингапур',
    flag: '🇸🇬',
    taxResidencyDays: 183,
    incomeTaxRate: TaxRate(min: 0, max: 22),
    freelanceTaxRate: 17,
    capitalGainsTax: 0,
    cryptoTax: 0,
    digitalNomadVisa: false,
    nhrProgram: false,
    description:
        'Сингапур - финансовый хаб Азии с низкими налогами и отличной инфраструктурой',
    pros: [
      'Низкие налоги (макс 22%)',
      'Нет налога на прирост капитала',
      'Нет налога на криптовалюту',
      'Отличная инфраструктура',
      'Безопасность',
      'Международный бизнес-центр'
    ],
    cons: [
      'Очень высокая стоимость жизни',
      'Жаркий и влажный климат',
      'Строгие законы',
      'Маленькая страна',
      'Дорогая недвижимость'
    ],
    bestFor: [
      'Высокооплачиваемые профессионалы',
      'Криптотрейдеры',
      'Финансисты',
      'Предприниматели'
    ],
  ),
  const Country(
    id: 'malaysia',
    name: 'Malaysia',
    nameRu: 'Малайзия',
    flag: '🇲🇾',
    taxResidencyDays: 182,
    incomeTaxRate: TaxRate(min: 0, max: 30),
    freelanceTaxRate: 24,
    capitalGainsTax: 0,
    cryptoTax: 0,
    digitalNomadVisa: true,
    nhrProgram: false,
    description:
        'Малайзия - отличный баланс между стоимостью жизни и качеством инфраструктуры',
    pros: [
      'Digital Nomad Visa доступна',
      'Нет налога на криптовалюту',
      'Нет налога на прирост капитала',
      'Низкая стоимость жизни',
      'Хорошая инфраструктура',
      'Многонациональное общество'
    ],
    cons: [
      'Жаркий и влажный климат',
      'Религиозные ограничения',
      'Загрязнение в Куала-Лумпуре',
      'Нестабильное качество интернета'
    ],
    bestFor: [
      'Digital nomads',
      'Криптотрейдеры',
      'Фрилансеры',
      'Пенсионеры'
    ],
  ),
  const Country(
    id: 'japan',
    name: 'Japan',
    nameRu: 'Япония',
    flag: '🇯🇵',
    taxResidencyDays: 183,
    incomeTaxRate: TaxRate(min: 5, max: 45),
    freelanceTaxRate: 35,
    capitalGainsTax: 20,
    cryptoTax: 55,
    digitalNomadVisa: false,
    nhrProgram: false,
    description:
        'Япония - высокотехнологичная страна с отличным качеством жизни и высокими налогами',
    pros: [
      'Высокое качество жизни',
      'Отличная инфраструктура',
      'Безопасность',
      'Передовые технологии',
      'Богатая культура'
    ],
    cons: [
      'Очень высокие налоги, особенно на крипто (до 55%)',
      'Высокая стоимость жизни',
      'Языковой барьер',
      'Сложно получить резидентство',
      'Консервативное общество'
    ],
    bestFor: [
      'Высококвалифицированные специалисты',
      'IT профессионалы',
      'Инженеры'
    ],
  ),

  // Латинская Америка
  const Country(
    id: 'mexico',
    name: 'Mexico',
    nameRu: 'Мексика',
    flag: '🇲🇽',
    taxResidencyDays: 183,
    incomeTaxRate: TaxRate(min: 1.92, max: 35),
    freelanceTaxRate: 30,
    capitalGainsTax: 10,
    cryptoTax: 35,
    digitalNomadVisa: false,
    nhrProgram: false,
    description:
        'Мексика - популярное направление для американских digital nomads с низкой стоимостью жизни',
    pros: [
      'Низкая стоимость жизни',
      'Близость к США',
      'Отличный климат',
      'Богатая культура',
      'Легко получить временное резидентство',
      'Большое сообщество экспатов'
    ],
    cons: [
      'Проблемы с безопасностью в некоторых регионах',
      'Нестабильная политическая ситуация',
      'Качество медицинского обслуживания варьируется',
      'Высокие налоги на криптовалюту'
    ],
    bestFor: [
      'Digital nomads',
      'Удаленные работники',
      'Пенсионеры',
      'Предприниматели'
    ],
  ),
  const Country(
    id: 'colombia',
    name: 'Colombia',
    nameRu: 'Колумбия',
    flag: '🇨🇴',
    taxResidencyDays: 183,
    incomeTaxRate: TaxRate(min: 0, max: 39),
    freelanceTaxRate: 33,
    capitalGainsTax: 15,
    cryptoTax: 15,
    digitalNomadVisa: true,
    nhrProgram: false,
    description:
        'Колумбия - быстрорастущее направление для digital nomads с отличным климатом',
    pros: [
      'Digital Nomad Visa доступна',
      'Низкая стоимость жизни',
      'Отличный климат в Медельине',
      'Растущее сообщество digital nomads',
      'Хорошая инфраструктура в крупных городах',
      'Дружелюбные люди'
    ],
    cons: [
      'Проблемы с безопасностью',
      'Нестабильная политическая ситуация',
      'Языковой барьер (испанский)',
      'Качество интернета варьируется'
    ],
    bestFor: ['Digital nomads', 'Фрилансеры', 'Предприниматели', 'IT специалисты'],
  ),
  const Country(
    id: 'argentina',
    name: 'Argentina',
    nameRu: 'Аргентина',
    flag: '🇦🇷',
    taxResidencyDays: 183,
    incomeTaxRate: TaxRate(min: 5, max: 35),
    freelanceTaxRate: 30,
    capitalGainsTax: 15,
    cryptoTax: 15,
    digitalNomadVisa: false,
    nhrProgram: false,
    description:
        'Аргентина - привлекательна благодаря слабой валюте и европейской культуре',
    pros: [
      'Очень низкая стоимость жизни (в долларах)',
      'Европейская культура',
      'Отличная еда и вино',
      'Красивая природа',
      'Хорошее образование',
      'Дружелюбные люди'
    ],
    cons: [
      'Экономическая нестабильность',
      'Высокая инфляция',
      'Валютный контроль',
      'Сложная налоговая система',
      'Ограниченные возможности для карьеры'
    ],
    bestFor: [
      'Digital nomads',
      'Фрилансеры',
      'Пенсионеры',
      'Любители вина'
    ],
  ),
  const Country(
    id: 'brazil',
    name: 'Brazil',
    nameRu: 'Бразилия',
    flag: '🇧🇷',
    taxResidencyDays: 183,
    incomeTaxRate: TaxRate(min: 0, max: 27.5),
    freelanceTaxRate: 25,
    capitalGainsTax: 15,
    cryptoTax: 15,
    digitalNomadVisa: false,
    nhrProgram: false,
    description:
        'Бразилия - крупнейшая экономика Латинской Америки с растущей IT индустрией',
    pros: [
      'Большой внутренний рынок',
      'Растущая IT индустрия',
      'Красивая природа',
      'Отличная еда',
      'Разнообразная культура',
      'Дружелюбные люди'
    ],
    cons: [
      'Проблемы с безопасностью',
      'Высокая бюрократия',
      'Сложная налоговая система',
      'Экономическая нестабильность',
      'Языковой барьер (португальский)'
    ],
    bestFor: ['IT специалисты', 'Предприниматели', 'Инвесторы'],
  ),

  // Другие
  const Country(
    id: 'malta',
    name: 'Malta',
    nameRu: 'Мальта',
    flag: '🇲🇹',
    taxResidencyDays: 183,
    incomeTaxRate: TaxRate(min: 0, max: 35),
    freelanceTaxRate: 15,
    capitalGainsTax: 0,
    cryptoTax: 0,
    digitalNomadVisa: true,
    nhrProgram: false,
    description:
        'Мальта - англоговорящая страна ЕС с благоприятным налоговым климатом',
    pros: [
      'Digital Nomad Visa доступна',
      'Нет налога на криптовалюту',
      'Нет налога на прирост капитала',
      'Английский язык',
      'Член ЕС',
      'Отличный климат'
    ],
    cons: [
      'Маленькая страна',
      'Высокая плотность населения',
      'Ограниченные возможности для карьеры',
      'Дорогая недвижимость'
    ],
    bestFor: ['Криптотрейдеры', 'iGaming профессионалы', 'Инвесторы'],
  ),
  const Country(
    id: 'turkey',
    name: 'Turkey',
    nameRu: 'Турция',
    flag: '🇹🇷',
    taxResidencyDays: 183,
    incomeTaxRate: TaxRate(min: 15, max: 40),
    freelanceTaxRate: 30,
    capitalGainsTax: 0,
    cryptoTax: 0,
    digitalNomadVisa: false,
    nhrProgram: false,
    description:
        'Турция - на перекрестке Европы и Азии, с растущей экономикой и низкими ценами',
    pros: [
      'Низкая стоимость жизни',
      'Нет налога на криптовалюту',
      'Отличная еда',
      'Богатая история',
      'Хорошая инфраструктура',
      'Между Европой и Азией'
    ],
    cons: [
      'Экономическая нестабильность',
      'Высокая инфляция',
      'Политическая напряженность',
      'Турецкий язык сложен',
      'Валютные риски'
    ],
    bestFor: ['Digital nomads', 'Криптотрейдеры', 'Фрилансеры'],
  ),
  const Country(
    id: 'armenia',
    name: 'Armenia',
    nameRu: 'Армения',
    flag: '🇦🇲',
    taxResidencyDays: 183,
    incomeTaxRate: TaxRate(min: 23, max: 23),
    freelanceTaxRate: 5,
    capitalGainsTax: 0,
    cryptoTax: 0,
    digitalNomadVisa: false,
    nhrProgram: false,
    description:
        'Армения - налоговый рай для IT фрилансеров с низкими налогами и растущей IT индустрией',
    pros: [
      'IT фрилансеры платят всего 5% налога',
      'Нет налога на криптовалюту',
      'Очень низкая стоимость жизни',
      'Растущая IT индустрия',
      'Безвизовый въезд для граждан РФ',
      'Близость к России'
    ],
    cons: [
      'Политическая нестабильность региона',
      'Армянский язык сложен',
      'Небольшой рынок труда',
      'Ограниченная инфраструктура',
      'Холодная зима'
    ],
    bestFor: ['IT фрилансеры', 'Стартаперы', 'Криптотрейдеры'],
  ),
  const Country(
    id: 'kazakhstan',
    name: 'Kazakhstan',
    nameRu: 'Казахстан',
    flag: '🇰🇿',
    taxResidencyDays: 183,
    incomeTaxRate: TaxRate(min: 10, max: 10),
    freelanceTaxRate: 3,
    capitalGainsTax: 10,
    cryptoTax: 0,
    digitalNomadVisa: false,
    nhrProgram: false,
    description:
        'Казахстан - центральноазиатский хаб с низкими налогами и растущей экономикой',
    pros: [
      'Очень низкие налоги (10% на доход, 3% для ИП)',
      'Нет налога на криптовалюту',
      'Низкая стоимость жизни',
      'ASTANA Hub для IT компаний',
      'Многонациональное общество',
      'Безвизовый въезд для граждан РФ'
    ],
    cons: [
      'Континентальный климат (холодные зимы)',
      'Политические риски',
      'Развивающаяся инфраструктура',
      'Языковой барьер за пределами крупных городов'
    ],
    bestFor: ['IT компании', 'Фрилансеры', 'Предприниматели', 'Стартаперы'],
  ),
];

Country? getCountryById(String id) {
  try {
    return countries.firstWhere((c) => c.id == id);
  } catch (e) {
    return null;
  }
}

List<Country> searchCountries(String query) {
  final lowerQuery = query.toLowerCase();
  return countries.where((c) {
    return c.name.toLowerCase().contains(lowerQuery) ||
        c.nameRu.toLowerCase().contains(lowerQuery) ||
        c.description.toLowerCase().contains(lowerQuery);
  }).toList();
}

List<Country> getCountriesByTaxRate(double maxRate) {
  return countries
      .where((c) => c.freelanceTaxRate <= maxRate)
      .toList()
    ..sort((a, b) => a.freelanceTaxRate.compareTo(b.freelanceTaxRate));
}

List<Country> getCountriesWithDigitalNomadVisa() {
  return countries.where((c) => c.digitalNomadVisa).toList();
}

List<Country> getCountriesWithNoCryptoTax() {
  return countries.where((c) => c.cryptoTax == 0).toList();
}

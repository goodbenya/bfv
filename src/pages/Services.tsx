import { Link } from 'react-router-dom';

export default function Services() {
  const servicesCategories = [
    {
      category: 'Терапевтическая стоматология',
      icon: '🦷',
      services: [
        { name: 'Лечение кариеса', price: 'от 3 500 ₽' },
        { name: 'Лечение пульпита', price: 'от 7 000 ₽' },
        { name: 'Лечение периодонтита', price: 'от 9 000 ₽' },
        { name: 'Художественная реставрация', price: 'от 5 500 ₽' },
      ],
    },
    {
      category: 'Эстетическая стоматология',
      icon: '✨',
      services: [
        { name: 'Отбеливание зубов', price: 'от 15 000 ₽' },
        { name: 'Установка виниров', price: 'от 25 000 ₽' },
        { name: 'Реставрация передних зубов', price: 'от 8 000 ₽' },
        { name: 'Композитные виниры', price: 'от 12 000 ₽' },
      ],
    },
    {
      category: 'Ортопедия',
      icon: '🔧',
      services: [
        { name: 'Коронки керамические', price: 'от 20 000 ₽' },
        { name: 'Коронки металлокерамические', price: 'от 12 000 ₽' },
        { name: 'Мостовидные протезы', price: 'от 35 000 ₽' },
        { name: 'Съемные протезы', price: 'от 18 000 ₽' },
      ],
    },
    {
      category: 'Имплантация',
      icon: '🎯',
      services: [
        { name: 'Установка импланта премиум', price: 'от 45 000 ₽' },
        { name: 'Установка импланта стандарт', price: 'от 30 000 ₽' },
        { name: 'Костная пластика', price: 'от 25 000 ₽' },
        { name: 'Синус-лифтинг', price: 'от 20 000 ₽' },
      ],
    },
    {
      category: 'Ортодонтия',
      icon: '😁',
      services: [
        { name: 'Металлические брекеты', price: 'от 80 000 ₽' },
        { name: 'Керамические брекеты', price: 'от 120 000 ₽' },
        { name: 'Элайнеры (капы)', price: 'от 150 000 ₽' },
        { name: 'Ретейнеры', price: 'от 5 000 ₽' },
      ],
    },
    {
      category: 'Гигиена и профилактика',
      icon: '🧼',
      services: [
        { name: 'Комплексная чистка', price: 'от 5 000 ₽' },
        { name: 'Ультразвуковая чистка', price: 'от 3 000 ₽' },
        { name: 'Air Flow', price: 'от 3 500 ₽' },
        { name: 'Фторирование', price: 'от 2 000 ₽' },
      ],
    },
    {
      category: 'Хирургия',
      icon: '🏥',
      services: [
        { name: 'Удаление зуба простое', price: 'от 2 500 ₽' },
        { name: 'Удаление зуба мудрости', price: 'от 5 000 ₽' },
        { name: 'Резекция верхушки корня', price: 'от 8 000 ₽' },
        { name: 'Пластика уздечки', price: 'от 6 000 ₽' },
      ],
    },
    {
      category: 'Детская стоматология',
      icon: '👶',
      services: [
        { name: 'Лечение молочных зубов', price: 'от 2 500 ₽' },
        { name: 'Серебрение зубов', price: 'от 1 500 ₽' },
        { name: 'Герметизация фиссур', price: 'от 2 000 ₽' },
        { name: 'Удаление молочного зуба', price: 'от 1 800 ₽' },
      ],
    },
  ];

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="section-title">Наши услуги</h1>
          <p className="subtitle">Полный спектр стоматологических услуг для всей семьи</p>
          <p className="text-beige-400/70 max-w-3xl mx-auto mt-4">
            Мы предлагаем широкий спектр стоматологических услуг: от профилактики до сложных
            хирургических вмешательств. Используем только современные материалы и технологии.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {servicesCategories.map((category, index) => (
            <div key={index} className="card">
              <div className="flex items-center mb-6">
                <div className="text-5xl mr-4">{category.icon}</div>
                <h2 className="text-2xl md:text-3xl font-bold text-beige-400">
                  {category.category}
                </h2>
              </div>

              <div className="space-y-4">
                {category.services.map((service, serviceIndex) => (
                  <div
                    key={serviceIndex}
                    className="flex justify-between items-center py-3 border-b border-teal-400/10 last:border-0"
                  >
                    <span className="text-beige-400/80">{service.name}</span>
                    <span className="text-teal-400 font-semibold ml-4 whitespace-nowrap">
                      {service.price}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="card text-center">
            <div className="text-4xl mb-4">⏰</div>
            <h3 className="text-xl font-bold text-beige-400 mb-2">Удобный график</h3>
            <p className="text-beige-400/70">
              Работаем ежедневно с 9:00 до 21:00, включая выходные
            </p>
          </div>

          <div className="card text-center">
            <div className="text-4xl mb-4">💳</div>
            <h3 className="text-xl font-bold text-beige-400 mb-2">Гибкая оплата</h3>
            <p className="text-beige-400/70">
              Принимаем наличные, карты. Рассрочка до 12 месяцев
            </p>
          </div>

          <div className="card text-center">
            <div className="text-4xl mb-4">🎁</div>
            <h3 className="text-xl font-bold text-beige-400 mb-2">Акции и скидки</h3>
            <p className="text-beige-400/70">
              Регулярные акции и программа лояльности для постоянных клиентов
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="card text-center bg-gradient-to-br from-teal-400/10 to-navy-700">
          <h2 className="text-3xl md:text-4xl font-bold text-beige-400 mb-4">
            Бесплатная консультация
          </h2>
          <p className="text-beige-400/80 mb-8 max-w-2xl mx-auto">
            Не уверены, какая услуга вам нужна? Запишитесь на бесплатную консультацию,
            и наши специалисты составят для вас индивидуальный план лечения.
          </p>
          <Link to="/contact" className="btn-primary">
            Записаться на консультацию
          </Link>
        </div>

        {/* Disclaimer */}
        <div className="mt-12 text-center">
          <p className="text-beige-400/50 text-sm">
            * Цены указаны ориентировочные. Точная стоимость определяется после консультации
            и осмотра врача. Возможны акции и специальные предложения.
          </p>
        </div>
      </div>
    </div>
  );
}

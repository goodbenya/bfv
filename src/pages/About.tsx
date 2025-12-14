import { Link } from 'react-router-dom';

export default function About() {
  const team = [
    {
      name: 'Смирнова Анна Владимировна',
      position: 'Главный врач, стоматолог-терапевт',
      experience: '18 лет опыта',
      education: 'МГМСУ им. А.И. Евдокимова',
      image: '👩‍⚕️',
    },
    {
      name: 'Петров Михаил Сергеевич',
      position: 'Стоматолог-хирург, имплантолог',
      experience: '15 лет опыта',
      education: 'СПбГМУ им. И.П. Павлова',
      image: '👨‍⚕️',
    },
    {
      name: 'Иванова Елена Андреевна',
      position: 'Стоматолог-ортодонт',
      experience: '12 лет опыта',
      education: 'РНИМУ им. Н.И. Пирогова',
      image: '👩‍⚕️',
    },
    {
      name: 'Козлов Дмитрий Николаевич',
      position: 'Стоматолог-ортопед',
      experience: '14 лет опыта',
      education: 'МГМСУ им. А.И. Евдокимова',
      image: '👨‍⚕️',
    },
  ];

  const values = [
    {
      icon: '🎯',
      title: 'Профессионализм',
      description: 'Наши врачи регулярно повышают квалификацию и следят за новейшими технологиями в стоматологии',
    },
    {
      icon: '❤️',
      title: 'Забота о пациентах',
      description: 'Индивидуальный подход к каждому пациенту. Комфорт и безопасность - наш приоритет',
    },
    {
      icon: '⚡',
      title: 'Современные технологии',
      description: 'Используем новейшее оборудование и материалы от ведущих мировых производителей',
    },
    {
      icon: '🤝',
      title: 'Честность',
      description: 'Прозрачные цены, подробные консультации и никаких скрытых платежей',
    },
  ];

  const achievements = [
    { number: '15+', label: 'Лет работы' },
    { number: '5000+', label: 'Счастливых пациентов' },
    { number: '20+', label: 'Специалистов' },
    { number: '98%', label: 'Положительных отзывов' },
  ];

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="section-title">О нашей клинике</h1>
          <p className="subtitle">BLISS Dental Hub - Ваш путь к идеальной улыбке</p>
        </div>

        {/* About Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-beige-400 mb-6">
              Современная стоматология с душой
            </h2>
            <div className="space-y-4 text-beige-400/80">
              <p>
                BLISS Dental Hub — это современная стоматологическая клиника, которая уже более 15 лет
                дарит людям красивые и здоровые улыбки. Мы объединили профессионализм опытных врачей,
                новейшие технологии и искреннюю заботу о каждом пациенте.
              </p>
              <p>
                Наша миссия — сделать стоматологию доступной, комфортной и эффективной. Мы используем
                только сертифицированные материалы и современное оборудование, которое позволяет проводить
                лечение быстро, безболезненно и с гарантированным результатом.
              </p>
              <p>
                В BLISS Dental Hub работает команда высококвалифицированных специалистов, которые регулярно
                проходят обучение и стажировки в ведущих клиниках России и мира. Мы гордимся тем, что
                большинство наших пациентов приходят к нам по рекомендации друзей и знакомых.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="card bg-gradient-to-br from-teal-400/10 to-navy-700">
              <div className="grid grid-cols-2 gap-6">
                {achievements.map((achievement, index) => (
                  <div key={index} className="text-center">
                    <div className="text-4xl md:text-5xl font-bold text-teal-400 mb-2">
                      {achievement.number}
                    </div>
                    <div className="text-beige-400/70 text-sm md:text-base">
                      {achievement.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="section-title">Наши ценности</h2>
            <p className="subtitle">На чем основана наша работа</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="card text-center hover:scale-105 transition-transform duration-300">
                <div className="text-5xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold text-beige-400 mb-3">{value.title}</h3>
                <p className="text-beige-400/70">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="section-title">Наша команда</h2>
            <p className="subtitle">Познакомьтесь с нашими специалистами</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="card text-center group hover:scale-105 transition-transform duration-300">
                <div className="text-8xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {member.image}
                </div>
                <h3 className="text-lg font-bold text-beige-400 mb-2">{member.name}</h3>
                <p className="text-teal-400 mb-2 text-sm">{member.position}</p>
                <p className="text-beige-400/60 text-sm mb-1">{member.experience}</p>
                <p className="text-beige-400/50 text-xs">{member.education}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Equipment */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="section-title">Современное оборудование</h2>
            <p className="subtitle">Технологии для вашего комфорта</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: '📸',
                title: 'Цифровая рентгенография',
                description: 'Минимальная лучевая нагрузка, точная диагностика',
              },
              {
                icon: '🔬',
                title: 'Операционный микроскоп',
                description: 'Точность и качество эндодонтического лечения',
              },
              {
                icon: '🖥️',
                title: '3D-сканер',
                description: 'Цифровое моделирование будущей улыбки',
              },
              {
                icon: '⚙️',
                title: 'CAD/CAM система',
                description: 'Изготовление коронок и виниров за один визит',
              },
              {
                icon: '🦷',
                title: 'Интраоральная камера',
                description: 'Наглядная демонстрация состояния зубов',
              },
              {
                icon: '💉',
                title: 'Компьютерная анестезия',
                description: 'Безболезненное и точное введение анестетика',
              },
            ].map((equipment, index) => (
              <div key={index} className="card hover:border-teal-400/40 transition-colors duration-300">
                <div className="text-5xl mb-4">{equipment.icon}</div>
                <h3 className="text-xl font-bold text-beige-400 mb-2">{equipment.title}</h3>
                <p className="text-beige-400/70 text-sm">{equipment.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="card text-center bg-gradient-to-br from-teal-400/10 to-navy-700">
          <h2 className="text-3xl md:text-4xl font-bold text-beige-400 mb-4">
            Присоединяйтесь к нашим пациентам
          </h2>
          <p className="text-beige-400/80 mb-8 max-w-2xl mx-auto">
            Запишитесь на первичную консультацию и убедитесь в качестве наших услуг
          </p>
          <Link to="/contact" className="btn-primary">
            Записаться на прием
          </Link>
        </div>
      </div>
    </div>
  );
}

import { Link } from 'react-router-dom';
import Hero from '../components/Hero';

export default function Home() {
  const services = [
    {
      icon: '🦷',
      title: 'Терапевтическая стоматология',
      description: 'Лечение кариеса, пульпита, периодонтита с использованием современных материалов',
    },
    {
      icon: '✨',
      title: 'Эстетическая стоматология',
      description: 'Отбеливание, виниры, реставрация для создания идеальной улыбки',
    },
    {
      icon: '🔧',
      title: 'Ортопедия',
      description: 'Протезирование зубов: коронки, мосты, вкладки из современных материалов',
    },
    {
      icon: '🎯',
      title: 'Имплантация',
      description: 'Установка зубных имплантов по современным протоколам с гарантией качества',
    },
    {
      icon: '😁',
      title: 'Ортодонтия',
      description: 'Исправление прикуса брекетами и элайнерами для детей и взрослых',
    },
    {
      icon: '🧼',
      title: 'Гигиена и профилактика',
      description: 'Профессиональная чистка зубов, удаление зубного камня и налета',
    },
  ];

  const advantages = [
    {
      title: 'Современное оборудование',
      description: 'Используем новейшее диагностическое и лечебное оборудование',
    },
    {
      title: 'Опытные врачи',
      description: 'Наша команда - это профессионалы с многолетним опытом',
    },
    {
      title: 'Безболезненное лечение',
      description: 'Современная анестезия для максимального комфорта пациентов',
    },
    {
      title: 'Доступные цены',
      description: 'Честные цены без скрытых платежей и гибкая система скидок',
    },
  ];

  return (
    <div>
      <Hero />

      {/* Services Section */}
      <section className="py-20 bg-navy-600">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="section-title">Наши услуги</h2>
            <p className="subtitle">Полный спектр стоматологических услуг</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="card group hover:scale-105 transition-transform duration-300"
              >
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-beige-400 mb-3">{service.title}</h3>
                <p className="text-beige-400/70">{service.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/services" className="btn-primary">
              Все услуги
            </Link>
          </div>
        </div>
      </section>

      {/* Advantages Section */}
      <section className="py-20 bg-navy-500">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="section-title">Почему выбирают нас</h2>
            <p className="subtitle">Профессионализм и забота о каждом пациенте</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {advantages.map((advantage, index) => (
              <div
                key={index}
                className="text-center group"
              >
                <div className="w-20 h-20 mx-auto mb-6 bg-teal-400/20 rounded-full flex items-center justify-center group-hover:bg-teal-400/30 transition-colors duration-300">
                  <div className="w-12 h-12 bg-teal-400 rounded-full flex items-center justify-center text-navy-500 font-bold text-xl">
                    {index + 1}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-beige-400 mb-3">{advantage.title}</h3>
                <p className="text-beige-400/70">{advantage.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-navy-600">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="section-title">Отзывы пациентов</h2>
            <p className="subtitle">Что говорят о нас наши пациенты</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Анна Петрова',
                text: 'Прекрасная клиника! Врачи профессионалы своего дела. Лечение прошло комфортно и безболезненно.',
                rating: 5,
              },
              {
                name: 'Михаил Сидоров',
                text: 'Делал имплантацию. Результатом очень доволен! Современное оборудование и отличный сервис.',
                rating: 5,
              },
              {
                name: 'Елена Иванова',
                text: 'Обращаюсь в эту клинику уже несколько лет. Всегда высокое качество обслуживания и приятная атмосфера.',
                rating: 5,
              },
            ].map((testimonial, index) => (
              <div key={index} className="card">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-5 h-5 text-teal-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-beige-400/80 mb-4 italic">"{testimonial.text}"</p>
                <p className="text-teal-400 font-semibold">— {testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-navy-500 to-navy-700">
        <div className="container mx-auto px-4 text-center">
          <h2 className="section-title mb-6">Готовы к идеальной улыбке?</h2>
          <p className="text-xl text-beige-400/80 mb-8 max-w-2xl mx-auto">
            Запишитесь на бесплатную консультацию и получите индивидуальный план лечения
          </p>
          <Link to="/contact" className="btn-primary text-lg">
            Записаться на консультацию
          </Link>
        </div>
      </section>
    </div>
  );
}

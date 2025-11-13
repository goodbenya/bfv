import { Link } from 'react-router-dom';

const HomePage = () => {
  const features = [
    {
      icon: '🌍',
      title: 'Определение налогового резидентства',
      description: 'Узнайте, в какой стране вы становитесь налоговым резидентом на основе времени пребывания',
      link: '/residency',
      linkText: 'Рассчитать резидентство'
    },
    {
      icon: '💶',
      title: 'Калькулятор налогов',
      description: 'Сравните налоговую нагрузку в разных странах для вашего типа дохода',
      link: '/tax-calculator',
      linkText: 'Рассчитать налоги'
    },
    {
      icon: '📊',
      title: 'Сравнение стран',
      description: 'Сопоставьте налоговые режимы, стоимость жизни и условия для digital nomads',
      link: '/compare',
      linkText: 'Сравнить страны'
    },
    {
      icon: '📅',
      title: 'Планировщик года',
      description: 'Спланируйте ваши перемещения с учетом налоговых последствий',
      link: '/planner',
      linkText: 'Открыть планировщик'
    },
    {
      icon: '📚',
      title: 'База знаний',
      description: 'Подробная информация о налоговых режимах в популярных странах',
      link: '/countries',
      linkText: 'Изучить страны'
    }
  ];

  const benefits = [
    {
      title: 'Простота',
      description: 'Понятные калькуляторы и наглядные результаты без сложных налоговых терминов',
      icon: '✨'
    },
    {
      title: 'Актуальность',
      description: 'Регулярно обновляемая информация о налоговых правилах и визах',
      icon: '🔄'
    },
    {
      title: 'Экспертность',
      description: 'Данные собраны на основе официальных источников и консультаций с юристами',
      icon: '🎓'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Nomad Tax Helper
            </h1>
            <p className="text-xl md:text-2xl mb-4 text-primary-100">
              Ваш налоговый навигатор для жизни без границ
            </p>
            <p className="text-lg text-primary-200 mb-8 max-w-3xl mx-auto">
              Помогаем фрилансерам, IT-специалистам и удалённым работникам понять налоговые обязательства,
              рассчитать налоговую нагрузку и спланировать переезды с точки зрения налоговых выгод
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/residency" className="btn-primary text-lg">
                Начать расчет
              </Link>
              <Link to="/countries" className="btn-secondary bg-white text-primary-600 text-lg">
                Изучить страны
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">Основные функции</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="card hover:shadow-xl transition-shadow">
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-600 mb-4">{feature.description}</p>
                <Link
                  to={feature.link}
                  className="text-primary-600 font-medium hover:text-primary-700 inline-flex items-center"
                >
                  {feature.linkText}
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">Почему Nomad Tax Helper?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="text-5xl mb-4">{benefit.icon}</div>
                <h3 className="text-2xl font-bold mb-3">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Готовы оптимизировать свои налоги?</h2>
          <p className="text-xl mb-8 text-primary-100">
            Начните с бесплатного расчета налогового резидентства
          </p>
          <Link to="/residency" className="btn-primary bg-white text-primary-600 hover:bg-gray-100 text-lg">
            Рассчитать сейчас
          </Link>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-8 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-yellow-700">
                  <strong>Важно:</strong> Информация на сайте носит информационный характер и не является юридической или налоговой консультацией.
                  Для принятия решений обязательно проконсультируйтесь с квалифицированным налоговым специалистом.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;

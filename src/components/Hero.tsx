import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-64 h-64 bg-teal-400/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal-400/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <div className="mb-6">
              <span className="text-teal-400 text-xl md:text-2xl italic" style={{ fontFamily: 'cursive' }}>
                Добро пожаловать в
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
              BLISS
              <br />
              <span className="gradient-text">Dental Hub</span>
            </h1>

            <p className="text-xl md:text-2xl text-beige-400/80 mb-8 max-w-2xl mx-auto lg:mx-0">
              Ваша идеальная улыбка начинается здесь. Профессиональный уход,
              современные технологии и индивидуальный подход к каждому пациенту.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link to="/contact" className="btn-primary">
                Записаться на прием
              </Link>
              <Link to="/services" className="btn-secondary">
                Наши услуги
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-12 max-w-xl mx-auto lg:mx-0">
              <div className="text-center lg:text-left">
                <div className="text-4xl font-bold text-teal-400 mb-2">15+</div>
                <div className="text-beige-400/60 text-sm">Лет опыта</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-4xl font-bold text-teal-400 mb-2">5000+</div>
                <div className="text-beige-400/60 text-sm">Пациентов</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-4xl font-bold text-teal-400 mb-2">98%</div>
                <div className="text-beige-400/60 text-sm">Довольных</div>
              </div>
            </div>
          </div>

          {/* Right Content - Decorative Tooth Illustration */}
          <div className="relative flex items-center justify-center">
            <div className="relative">
              {/* Glowing Effect */}
              <div className="absolute inset-0 bg-teal-400/20 rounded-full blur-3xl scale-150 animate-pulse"></div>

              {/* Main Tooth SVG */}
              <svg
                className="w-96 h-96 relative z-10 drop-shadow-2xl"
                viewBox="0 0 200 200"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Tooth Outline */}
                <path
                  d="M100 20 C60 20, 40 40, 40 80 C40 100, 44 130, 50 150 C54 164, 60 180, 70 180 C76 180, 80 170, 84 150 C86 140, 90 120, 94 110 C96 104, 98 100, 100 100 C102 100, 104 104, 106 110 C110 120, 114 140, 116 150 C120 170, 124 180, 130 180 C140 180, 146 164, 150 150 C156 130, 160 100, 160 80 C160 40, 140 20, 100 20 Z"
                  stroke="#6DD5C3"
                  strokeWidth="4"
                  fill="none"
                  className="animate-draw"
                />

                {/* Inner Detail */}
                <ellipse
                  cx="100"
                  cy="70"
                  rx="30"
                  ry="35"
                  fill="#6DD5C3"
                  opacity="0.1"
                  className="animate-pulse"
                />

                {/* Sparkle Effects */}
                <circle cx="80" cy="50" r="3" fill="#6DD5C3" className="animate-ping" />
                <circle cx="120" cy="60" r="2" fill="#6DD5C3" className="animate-ping delay-200" />
                <circle cx="100" cy="45" r="2.5" fill="#6DD5C3" className="animate-ping delay-500" />
              </svg>

              {/* Floating Elements */}
              <div className="absolute top-10 right-10 w-4 h-4 bg-teal-400 rounded-full animate-bounce"></div>
              <div className="absolute bottom-20 left-10 w-3 h-3 bg-teal-400 rounded-full animate-bounce delay-300"></div>
              <div className="absolute top-1/2 right-0 w-2 h-2 bg-teal-400 rounded-full animate-bounce delay-700"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg
          className="w-6 h-6 text-teal-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>
    </section>
  );
}

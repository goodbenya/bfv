import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-navy-600 border-t border-teal-400/20 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Logo & Description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <svg
                className="w-10 h-10 text-teal-400"
                viewBox="0 0 100 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M50 10 C30 10, 20 20, 20 40 C20 50, 22 65, 25 75 C27 82, 30 90, 35 90 C38 90, 40 85, 42 75 C43 70, 45 60, 47 55 C48 52, 49 50, 50 50 C51 50, 52 52, 53 55 C55 60, 57 70, 58 75 C60 85, 62 90, 65 90 C70 90, 73 82, 75 75 C78 65, 80 50, 80 40 C80 20, 70 10, 50 10 Z"
                  stroke="currentColor"
                  strokeWidth="3"
                  fill="none"
                />
              </svg>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-beige-400 tracking-wider">BLISS</span>
                <span className="text-xs text-teal-400 italic -mt-1" style={{ fontFamily: 'cursive' }}>dental hub</span>
              </div>
            </div>
            <p className="text-beige-400/80 max-w-md">
              Современная стоматологическая клиника с индивидуальным подходом к каждому пациенту.
              Ваша идеальная улыбка - наша главная цель.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-teal-400 font-semibold mb-4 text-lg">Навигация</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-beige-400/80 hover:text-teal-400 transition-colors duration-200">
                  Главная
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-beige-400/80 hover:text-teal-400 transition-colors duration-200">
                  Услуги
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-beige-400/80 hover:text-teal-400 transition-colors duration-200">
                  О нас
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-beige-400/80 hover:text-teal-400 transition-colors duration-200">
                  Контакты
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-teal-400 font-semibold mb-4 text-lg">Контакты</h3>
            <ul className="space-y-3 text-beige-400/80">
              <li className="flex items-start space-x-2">
                <svg className="w-5 h-5 text-teal-400 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>+7 (XXX) XXX-XX-XX</span>
              </li>
              <li className="flex items-start space-x-2">
                <svg className="w-5 h-5 text-teal-400 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>info@blissdental.ru</span>
              </li>
              <li className="flex items-start space-x-2">
                <svg className="w-5 h-5 text-teal-400 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>г. Москва, ул. Примерная, д. 1</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Social Media & Copyright */}
        <div className="pt-8 border-t border-teal-400/20">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-beige-400/60 text-sm">
              © {new Date().getFullYear()} BLISS Dental Hub. Все права защищены.
            </p>

            {/* Social Icons */}
            <div className="flex space-x-4">
              <a href="#" className="text-beige-400/60 hover:text-teal-400 transition-colors duration-200">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a href="#" className="text-beige-400/60 hover:text-teal-400 transition-colors duration-200">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a href="#" className="text-beige-400/60 hover:text-teal-400 transition-colors duration-200">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm4.441 16.892c-2.102.144-6.784.144-8.883 0-2.276-.156-2.541-1.27-2.558-4.892.017-3.629.285-4.736 2.558-4.892 2.099-.144 6.782-.144 8.883 0 2.277.156 2.541 1.27 2.559 4.892-.018 3.629-.285 4.736-2.559 4.892zm-6.441-7.234l4.917 2.338-4.917 2.346v-4.684z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

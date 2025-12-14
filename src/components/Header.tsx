import { Link } from 'react-router-dom';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed w-full top-0 z-50 bg-navy-500/95 backdrop-blur-sm border-b border-teal-400/20">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="relative">
              {/* Tooth Icon */}
              <svg
                className="w-12 h-12 text-teal-400 group-hover:scale-110 transition-transform duration-300"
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
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-beige-400 tracking-wider">BLISS</span>
              <span className="text-sm text-teal-400 italic -mt-1" style={{ fontFamily: 'cursive' }}>dental hub</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className="text-beige-400 hover:text-teal-400 transition-colors duration-200 font-medium"
            >
              Главная
            </Link>
            <Link
              to="/services"
              className="text-beige-400 hover:text-teal-400 transition-colors duration-200 font-medium"
            >
              Услуги
            </Link>
            <Link
              to="/about"
              className="text-beige-400 hover:text-teal-400 transition-colors duration-200 font-medium"
            >
              О нас
            </Link>
            <Link
              to="/contact"
              className="text-beige-400 hover:text-teal-400 transition-colors duration-200 font-medium"
            >
              Контакты
            </Link>
            <Link
              to="/contact"
              className="btn-primary"
            >
              Записаться
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-teal-400 focus:outline-none"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 space-y-4 border-t border-teal-400/20 pt-4">
            <Link
              to="/"
              onClick={() => setIsMenuOpen(false)}
              className="block text-beige-400 hover:text-teal-400 transition-colors duration-200 font-medium"
            >
              Главная
            </Link>
            <Link
              to="/services"
              onClick={() => setIsMenuOpen(false)}
              className="block text-beige-400 hover:text-teal-400 transition-colors duration-200 font-medium"
            >
              Услуги
            </Link>
            <Link
              to="/about"
              onClick={() => setIsMenuOpen(false)}
              className="block text-beige-400 hover:text-teal-400 transition-colors duration-200 font-medium"
            >
              О нас
            </Link>
            <Link
              to="/contact"
              onClick={() => setIsMenuOpen(false)}
              className="block text-beige-400 hover:text-teal-400 transition-colors duration-200 font-medium"
            >
              Контакты
            </Link>
            <Link
              to="/contact"
              onClick={() => setIsMenuOpen(false)}
              className="btn-primary inline-block"
            >
              Записаться
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}

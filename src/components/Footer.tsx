const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-bold mb-4">Nomad Tax Helper</h3>
            <p className="text-gray-400 text-sm">
              Ваш налоговый навигатор для жизни без границ. Помогаем digital nomads понять налоговые обязательства и оптимизировать налоговую нагрузку.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">Важная информация</h3>
            <p className="text-gray-400 text-sm">
              Информация на сайте носит информационный характер и не является юридической консультацией.
              Для принятия решений обратитесь к квалифицированному налоговому консультанту.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">Контакты</h3>
            <div className="text-gray-400 text-sm space-y-2">
              <p>Email: info@nomadtaxhelper.com</p>
              <p>Telegram: @nomadtaxhelper</p>
              <div className="flex space-x-4 mt-4">
                <a href="#" className="hover:text-primary-400 transition-colors">Twitter</a>
                <a href="#" className="hover:text-primary-400 transition-colors">LinkedIn</a>
                <a href="#" className="hover:text-primary-400 transition-colors">GitHub</a>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; 2025 Nomad Tax Helper. Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

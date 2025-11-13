import { useState } from 'react';
import { countries } from '../data/countries';
import { Country } from '../types';

const CountryDatabase = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
  const [filterDigitalNomad, setFilterDigitalNomad] = useState(false);
  const [filterNHR, setFilterNHR] = useState(false);

  const filteredCountries = countries.filter(country => {
    const matchesSearch = country.nameRu.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         country.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDigitalNomad = !filterDigitalNomad || country.digitalNomadVisa;
    const matchesNHR = !filterNHR || country.nhrProgram;

    return matchesSearch && matchesDigitalNomad && matchesNHR;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">База знаний по странам</h1>
        <p className="text-gray-600 text-lg">
          Подробная информация о налоговых режимах в популярных странах для digital nomads
        </p>
      </div>

      {/* Search and Filters */}
      <div className="card mb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <input
              type="text"
              placeholder="Поиск по странам..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field"
            />
          </div>
          <div className="space-y-2">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={filterDigitalNomad}
                onChange={(e) => setFilterDigitalNomad(e.target.checked)}
                className="mr-2 h-4 w-4 text-primary-600 rounded"
              />
              <span className="text-sm">Digital Nomad Visa</span>
            </label>
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={filterNHR}
                onChange={(e) => setFilterNHR(e.target.checked)}
                className="mr-2 h-4 w-4 text-primary-600 rounded"
              />
              <span className="text-sm">NHR программа</span>
            </label>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Country List */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">
            Страны ({filteredCountries.length})
          </h2>
          <div className="space-y-3 max-h-[800px] overflow-y-auto">
            {filteredCountries.map(country => (
              <div
                key={country.id}
                onClick={() => setSelectedCountry(country)}
                className={`card cursor-pointer transition-all hover:shadow-lg ${
                  selectedCountry?.id === country.id ? 'border-2 border-primary-500 bg-primary-50' : ''
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <span className="text-4xl">{country.flag}</span>
                    <div>
                      <h3 className="text-lg font-bold">{country.nameRu}</h3>
                      <p className="text-sm text-gray-600">{country.name}</p>
                    </div>
                  </div>
                  <svg
                    className="w-6 h-6 text-primary-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <span className="text-gray-600">Налог:</span>
                    <span className="font-medium ml-1">
                      {country.incomeTaxRate.min}-{country.incomeTaxRate.max}%
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-600">Фриланс:</span>
                    <span className="font-medium ml-1">{country.freelanceTaxRate}%</span>
                  </div>
                </div>

                <div className="mt-2 flex flex-wrap gap-2">
                  {country.digitalNomadVisa && (
                    <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                      DN Visa
                    </span>
                  )}
                  {country.nhrProgram && (
                    <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                      NHR
                    </span>
                  )}
                  {country.cryptoTax === 0 && (
                    <span className="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded-full">
                      Крипто 0%
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Country Details */}
        <div>
          {selectedCountry ? (
            <div className="card sticky top-4">
              <div className="flex items-start space-x-4 mb-6">
                <span className="text-6xl">{selectedCountry.flag}</span>
                <div>
                  <h2 className="text-3xl font-bold">{selectedCountry.nameRu}</h2>
                  <p className="text-gray-600">{selectedCountry.name}</p>
                </div>
              </div>

              <p className="text-gray-700 mb-6">{selectedCountry.description}</p>

              {/* Tax Information */}
              <div className="mb-6">
                <h3 className="text-xl font-bold mb-3">Налоговые ставки</h3>
                <div className="space-y-2">
                  <div className="flex justify-between p-3 bg-gray-50 rounded">
                    <span className="text-gray-700">Подоходный налог</span>
                    <span className="font-bold">
                      {selectedCountry.incomeTaxRate.min}% - {selectedCountry.incomeTaxRate.max}%
                    </span>
                  </div>
                  <div className="flex justify-between p-3 bg-gray-50 rounded">
                    <span className="text-gray-700">Налог для фрилансеров</span>
                    <span className="font-bold">{selectedCountry.freelanceTaxRate}%</span>
                  </div>
                  <div className="flex justify-between p-3 bg-gray-50 rounded">
                    <span className="text-gray-700">Налог на прирост капитала</span>
                    <span className="font-bold">{selectedCountry.capitalGainsTax}%</span>
                  </div>
                  <div className="flex justify-between p-3 bg-gray-50 rounded">
                    <span className="text-gray-700">Налог на криптовалюту</span>
                    <span className="font-bold">
                      {selectedCountry.cryptoTax === 0 ? 'Нет налога' : `${selectedCountry.cryptoTax}%`}
                    </span>
                  </div>
                  <div className="flex justify-between p-3 bg-gray-50 rounded">
                    <span className="text-gray-700">Порог резидентства</span>
                    <span className="font-bold">{selectedCountry.taxResidencyDays} дней</span>
                  </div>
                </div>
              </div>

              {/* Pros */}
              <div className="mb-6">
                <h3 className="text-xl font-bold mb-3 text-green-700">Преимущества</h3>
                <ul className="space-y-2">
                  {selectedCountry.pros.map((pro, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-green-600 mr-2 mt-1">✓</span>
                      <span className="text-gray-700">{pro}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Cons */}
              <div className="mb-6">
                <h3 className="text-xl font-bold mb-3 text-red-700">Недостатки</h3>
                <ul className="space-y-2">
                  {selectedCountry.cons.map((con, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-red-600 mr-2 mt-1">✗</span>
                      <span className="text-gray-700">{con}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Best For */}
              <div className="mb-6">
                <h3 className="text-xl font-bold mb-3">Подходит для</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedCountry.bestFor.map((category, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-primary-100 text-primary-800 rounded-full text-sm font-medium"
                    >
                      {category}
                    </span>
                  ))}
                </div>
              </div>

              {/* Special Programs */}
              <div>
                <h3 className="text-xl font-bold mb-3">Специальные программы</h3>
                <div className="space-y-2">
                  <div className="flex items-center">
                    {selectedCountry.digitalNomadVisa ? (
                      <>
                        <span className="text-green-600 mr-2">✓</span>
                        <span className="text-gray-700">Digital Nomad Visa доступна</span>
                      </>
                    ) : (
                      <>
                        <span className="text-gray-400 mr-2">✗</span>
                        <span className="text-gray-500">Digital Nomad Visa недоступна</span>
                      </>
                    )}
                  </div>
                  <div className="flex items-center">
                    {selectedCountry.nhrProgram ? (
                      <>
                        <span className="text-green-600 mr-2">✓</span>
                        <span className="text-gray-700">Программа NHR доступна</span>
                      </>
                    ) : (
                      <>
                        <span className="text-gray-400 mr-2">✗</span>
                        <span className="text-gray-500">Программа NHR недоступна</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="card text-center py-12 sticky top-4">
              <div className="text-6xl mb-4">🌍</div>
              <h3 className="text-xl font-medium text-gray-600 mb-2">
                Выберите страну
              </h3>
              <p className="text-gray-500">
                Нажмите на страну слева, чтобы увидеть подробную информацию
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CountryDatabase;

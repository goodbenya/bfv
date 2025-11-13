import { useState } from 'react';
import { countries, getCountryById } from '../data/countries';

const CountryComparison = () => {
  const [selectedCountries, setSelectedCountries] = useState<string[]>([]);

  const toggleCountry = (countryId: string) => {
    if (selectedCountries.includes(countryId)) {
      setSelectedCountries(selectedCountries.filter(id => id !== countryId));
    } else if (selectedCountries.length < 4) {
      setSelectedCountries([...selectedCountries, countryId]);
    } else {
      alert('Максимум 4 страны для сравнения');
    }
  };

  const selectedCountryData = selectedCountries
    .map(id => getCountryById(id))
    .filter(c => c !== undefined);

  const comparisonMetrics: Array<{ key: string; label: string; format: (v: any) => string | number }> = [
    { key: 'taxResidencyDays', label: 'Порог резидентства (дней)', format: (v: number) => v },
    { key: 'incomeTaxRate', label: 'Подоходный налог', format: (v: any) => `${v.min}-${v.max}%` },
    { key: 'freelanceTaxRate', label: 'Налог для фрилансеров', format: (v: number) => `${v}%` },
    { key: 'capitalGainsTax', label: 'Налог на прирост капитала', format: (v: number) => `${v}%` },
    { key: 'cryptoTax', label: 'Налог на криптовалюту', format: (v: number) => v === 0 ? 'Нет налога' : `${v}%` },
    { key: 'digitalNomadVisa', label: 'Digital Nomad Visa', format: (v: boolean) => v ? '✓ Да' : '✗ Нет' },
    { key: 'nhrProgram', label: 'NHR программа', format: (v: boolean) => v ? '✓ Да' : '✗ Нет' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">Сравнение стран</h1>
        <p className="text-gray-600 text-lg">
          Выберите до 4 стран для детального сравнения налоговых режимов и условий
        </p>
      </div>

      {/* Country Selection */}
      <div className="card mb-8">
        <h2 className="text-2xl font-bold mb-4">
          Выберите страны ({selectedCountries.length}/4)
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {countries.map(country => (
            <button
              key={country.id}
              onClick={() => toggleCountry(country.id)}
              className={`p-4 rounded-lg border-2 transition-all text-left ${
                selectedCountries.includes(country.id)
                  ? 'border-primary-500 bg-primary-50'
                  : 'border-gray-200 hover:border-primary-300'
              }`}
            >
              <div className="text-3xl mb-2">{country.flag}</div>
              <div className="font-medium text-sm">{country.nameRu}</div>
              <div className="text-xs text-gray-600">{country.name}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Comparison Table */}
      {selectedCountryData.length > 0 ? (
        <div className="space-y-6">
          {/* Quick Overview Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {selectedCountryData.map(country => (
              <div key={country.id} className="card relative">
                <button
                  onClick={() => toggleCountry(country.id)}
                  className="absolute top-4 right-4 text-gray-400 hover:text-red-600"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
                <div className="text-center">
                  <div className="text-5xl mb-3">{country.flag}</div>
                  <h3 className="text-lg font-bold mb-1">{country.nameRu}</h3>
                  <p className="text-sm text-gray-600 mb-4">{country.name}</p>
                  <div className="space-y-2 text-sm">
                    <div className="p-2 bg-gray-50 rounded">
                      <div className="text-gray-600">Налог для фрилансеров</div>
                      <div className="text-xl font-bold text-primary-600">
                        {country.freelanceTaxRate}%
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Detailed Comparison Table */}
          <div className="card overflow-x-auto">
            <h2 className="text-2xl font-bold mb-6">Детальное сравнение</h2>
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-3 px-4 font-bold text-gray-700">Параметр</th>
                  {selectedCountryData.map(country => (
                    <th key={country.id} className="text-center py-3 px-4">
                      <div className="flex flex-col items-center">
                        <span className="text-3xl mb-1">{country.flag}</span>
                        <span className="font-bold text-sm">{country.nameRu}</span>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonMetrics.map((metric, index) => (
                  <tr key={metric.key} className={index % 2 === 0 ? 'bg-gray-50' : ''}>
                    <td className="py-3 px-4 font-medium text-gray-700">{metric.label}</td>
                    {selectedCountryData.map(country => {
                      const value = (country as any)[metric.key];
                      const formattedValue = metric.format(value);
                      return (
                        <td key={country.id} className="py-3 px-4 text-center">
                          {formattedValue}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pros and Cons Comparison */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {selectedCountryData.map(country => (
              <div key={country.id} className="card">
                <div className="flex items-center space-x-3 mb-4">
                  <span className="text-3xl">{country.flag}</span>
                  <h3 className="text-xl font-bold">{country.nameRu}</h3>
                </div>

                <div className="mb-4">
                  <h4 className="font-bold text-green-700 mb-2">Преимущества</h4>
                  <ul className="space-y-1">
                    {country.pros.slice(0, 3).map((pro, index) => (
                      <li key={index} className="flex items-start text-sm">
                        <span className="text-green-600 mr-2">✓</span>
                        <span className="text-gray-700">{pro}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-bold text-red-700 mb-2">Недостатки</h4>
                  <ul className="space-y-1">
                    {country.cons.slice(0, 3).map((con, index) => (
                      <li key={index} className="flex items-start text-sm">
                        <span className="text-red-600 mr-2">✗</span>
                        <span className="text-gray-700">{con}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="text-sm text-gray-600">
                    Подходит для: {country.bestFor.join(', ')}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Tax Burden Comparison Chart */}
          <div className="card">
            <h2 className="text-2xl font-bold mb-6">Сравнение налоговой нагрузки</h2>
            <div className="space-y-4">
              {selectedCountryData.map(country => {
                const avgTax = (country.incomeTaxRate.min + country.incomeTaxRate.max) / 2;
                const maxTax = Math.max(...selectedCountryData.map(c =>
                  (c.incomeTaxRate.min + c.incomeTaxRate.max) / 2
                ));
                const barWidth = (avgTax / maxTax) * 100;

                return (
                  <div key={country.id}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <span className="text-2xl">{country.flag}</span>
                        <span className="font-medium">{country.nameRu}</span>
                      </div>
                      <span className="font-bold text-lg">
                        {country.incomeTaxRate.min}-{country.incomeTaxRate.max}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-8 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-green-500 to-red-500 h-full flex items-center justify-end px-3 text-white text-sm font-medium"
                        style={{ width: `${barWidth}%` }}
                      >
                        Средняя: {avgTax.toFixed(1)}%
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Summary Recommendations */}
          <div className="card bg-primary-50">
            <h2 className="text-2xl font-bold mb-4">Рекомендации</h2>
            <div className="space-y-3">
              {selectedCountryData.length > 0 && (
                <>
                  <div className="p-4 bg-white rounded-lg">
                    <h3 className="font-bold text-green-700 mb-2">🏆 Лучший для налоговой оптимизации</h3>
                    <p className="text-sm text-gray-700">
                      {(() => {
                        const lowest = selectedCountryData.reduce((prev, current) =>
                          current.freelanceTaxRate < prev.freelanceTaxRate ? current : prev
                        );
                        return `${lowest.flag} ${lowest.nameRu} с налогом для фрилансеров всего ${lowest.freelanceTaxRate}%`;
                      })()}
                    </p>
                  </div>

                  <div className="p-4 bg-white rounded-lg">
                    <h3 className="font-bold text-blue-700 mb-2">🌍 Digital Nomad Friendly</h3>
                    <p className="text-sm text-gray-700">
                      {(() => {
                        const withVisa = selectedCountryData.filter(c => c.digitalNomadVisa);
                        if (withVisa.length === 0) return 'Ни одна из выбранных стран не предлагает Digital Nomad Visa';
                        return `${withVisa.map(c => `${c.flag} ${c.nameRu}`).join(', ')} ${withVisa.length === 1 ? 'предлагает' : 'предлагают'} специальные визы для digital nomads`;
                      })()}
                    </p>
                  </div>

                  <div className="p-4 bg-white rounded-lg">
                    <h3 className="font-bold text-purple-700 mb-2">💎 Для криптоинвесторов</h3>
                    <p className="text-sm text-gray-700">
                      {(() => {
                        const cryptoFree = selectedCountryData.filter(c => c.cryptoTax === 0);
                        if (cryptoFree.length === 0) return 'Все выбранные страны облагают криптовалюту налогом';
                        return `${cryptoFree.map(c => `${c.flag} ${c.nameRu}`).join(', ')} не ${cryptoFree.length === 1 ? 'облагает' : 'облагают'} криптовалюту налогом`;
                      })()}
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="card text-center py-16">
          <div className="text-6xl mb-4">🌍</div>
          <h3 className="text-2xl font-medium text-gray-600 mb-2">
            Выберите страны для сравнения
          </h3>
          <p className="text-gray-500">
            Нажмите на страны выше (максимум 4) для детального сравнения
          </p>
        </div>
      )}
    </div>
  );
};

export default CountryComparison;

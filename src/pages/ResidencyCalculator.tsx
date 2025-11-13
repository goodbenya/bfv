import { useState } from 'react';
import { countries, getCountryById } from '../data/countries';
import { CountryStay } from '../types';

const ResidencyCalculator = () => {
  const [stays, setStays] = useState<CountryStay[]>([]);
  const [selectedCountry, setSelectedCountry] = useState('');
  const [days, setDays] = useState('');
  const [hasWorkPermit, setHasWorkPermit] = useState(false);
  const [hasIncome, setHasIncome] = useState(false);
  const [results, setResults] = useState<any[]>([]);

  const addStay = () => {
    if (!selectedCountry || !days || parseInt(days) <= 0) {
      alert('Пожалуйста, заполните все поля корректно');
      return;
    }

    const newStay: CountryStay = {
      countryId: selectedCountry,
      days: parseInt(days),
      hasWorkPermit,
      hasIncome
    };

    setStays([...stays, newStay]);
    setSelectedCountry('');
    setDays('');
    setHasWorkPermit(false);
    setHasIncome(false);
  };

  const removeStay = (index: number) => {
    setStays(stays.filter((_, i) => i !== index));
  };

  const calculateResidency = () => {
    const analysisResults = stays.map(stay => {
      const country = getCountryById(stay.countryId);
      if (!country) return null;

      const isResident = stay.days >= country.taxResidencyDays;
      const daysLeft = country.taxResidencyDays - stay.days;

      let recommendation = '';
      let risk = '';

      if (isResident) {
        risk = 'high';
        recommendation = `Вы являетесь налоговым резидентом ${country.nameRu}. Вам необходимо подавать налоговую декларацию и платить налоги в этой стране.`;
      } else if (daysLeft <= 30) {
        risk = 'medium';
        recommendation = `Внимание! До получения налогового резидентства ${country.nameRu} осталось ${daysLeft} дней. Планируйте ваше пребывание осторожно.`;
      } else {
        risk = 'low';
        recommendation = `Вы не являетесь налоговым резидентом ${country.nameRu}. До порога резидентства осталось ${daysLeft} дней.`;
      }

      if (stay.hasIncome) {
        recommendation += ` У вас есть доход из этой страны, что может повлиять на налоговые обязательства.`;
      }

      return {
        country,
        stay,
        isResident,
        daysLeft: Math.max(0, daysLeft),
        recommendation,
        risk
      };
    });

    setResults(analysisResults.filter(r => r !== null));
  };

  const totalDays = stays.reduce((sum, stay) => sum + stay.days, 0);
  const residentCountries = results.filter(r => r.isResident);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">Калькулятор налогового резидентства</h1>
        <p className="text-gray-600 text-lg">
          Введите страны, где вы провели время в течение года, и узнайте, где вы становитесь налоговым резидентом
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <div>
          <div className="card">
            <h2 className="text-2xl font-bold mb-6">Добавить пребывание</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Страна
                </label>
                <select
                  value={selectedCountry}
                  onChange={(e) => setSelectedCountry(e.target.value)}
                  className="input-field"
                >
                  <option value="">Выберите страну</option>
                  {countries.map(country => (
                    <option key={country.id} value={country.id}>
                      {country.flag} {country.nameRu}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Количество дней в году
                </label>
                <input
                  type="number"
                  min="1"
                  max="365"
                  value={days}
                  onChange={(e) => setDays(e.target.value)}
                  className="input-field"
                  placeholder="Например, 120"
                />
              </div>

              <div className="space-y-2">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={hasWorkPermit}
                    onChange={(e) => setHasWorkPermit(e.target.checked)}
                    className="mr-2 h-4 w-4 text-primary-600 rounded"
                  />
                  <span className="text-sm text-gray-700">Есть разрешение на работу / виза</span>
                </label>

                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={hasIncome}
                    onChange={(e) => setHasIncome(e.target.checked)}
                    className="mr-2 h-4 w-4 text-primary-600 rounded"
                  />
                  <span className="text-sm text-gray-700">Есть доход из этой страны</span>
                </label>
              </div>

              <button
                onClick={addStay}
                className="btn-primary w-full"
              >
                Добавить
              </button>
            </div>
          </div>

          {/* Added Stays */}
          {stays.length > 0 && (
            <div className="card mt-6">
              <h3 className="text-xl font-bold mb-4">Добавленные страны ({stays.length})</h3>
              <div className="space-y-3">
                {stays.map((stay, index) => {
                  const country = getCountryById(stay.countryId);
                  if (!country) return null;
                  return (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex-1">
                        <div className="font-medium">
                          {country.flag} {country.nameRu}
                        </div>
                        <div className="text-sm text-gray-600">
                          {stay.days} дней
                          {stay.hasIncome && ' • Есть доход'}
                          {stay.hasWorkPermit && ' • Есть виза'}
                        </div>
                      </div>
                      <button
                        onClick={() => removeStay(index)}
                        className="text-red-600 hover:text-red-800 ml-4"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                  );
                })}
              </div>
              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="text-sm text-gray-600">
                  Всего дней: <span className="font-bold text-gray-900">{totalDays}</span> из 365
                </div>
              </div>
              <button
                onClick={calculateResidency}
                className="btn-primary w-full mt-4"
              >
                Рассчитать резидентство
              </button>
            </div>
          )}
        </div>

        {/* Results Section */}
        <div>
          {results.length > 0 && (
            <div className="space-y-4">
              {/* Summary */}
              <div className="card bg-primary-50 border-2 border-primary-200">
                <h3 className="text-2xl font-bold mb-4 text-primary-900">Итого</h3>
                {residentCountries.length === 0 ? (
                  <p className="text-green-700 font-medium">
                    ✅ Вы не являетесь налоговым резидентом ни в одной из указанных стран
                  </p>
                ) : (
                  <div>
                    <p className="text-orange-700 font-medium mb-2">
                      ⚠️ Вы являетесь налоговым резидентом в {residentCountries.length} {residentCountries.length === 1 ? 'стране' : 'странах'}:
                    </p>
                    <ul className="list-disc list-inside space-y-1">
                      {residentCountries.map((result, index) => (
                        <li key={index} className="text-orange-900">
                          {result.country.flag} {result.country.nameRu}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Detailed Results */}
              {results.map((result, index) => (
                <div
                  key={index}
                  className={`card border-2 ${
                    result.risk === 'high'
                      ? 'border-red-300 bg-red-50'
                      : result.risk === 'medium'
                      ? 'border-yellow-300 bg-yellow-50'
                      : 'border-green-300 bg-green-50'
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <h4 className="text-xl font-bold">
                      {result.country.flag} {result.country.nameRu}
                    </h4>
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        result.isResident
                          ? 'bg-red-200 text-red-800'
                          : 'bg-green-200 text-green-800'
                      }`}
                    >
                      {result.isResident ? 'Резидент' : 'Не резидент'}
                    </span>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Проведено дней:</span>
                      <span className="font-medium">{result.stay.days}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Порог резидентства:</span>
                      <span className="font-medium">{result.country.taxResidencyDays} дней</span>
                    </div>
                    {!result.isResident && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">До резидентства:</span>
                        <span className="font-medium">{result.daysLeft} дней</span>
                      </div>
                    )}
                  </div>

                  <div className="mt-4 pt-4 border-t border-gray-300">
                    <p className="text-sm text-gray-700">{result.recommendation}</p>
                  </div>

                  <div className="mt-4 text-xs text-gray-500">
                    Налоговые ставки: {result.country.incomeTaxRate.min}%-{result.country.incomeTaxRate.max}%
                    {result.country.digitalNomadVisa && ' • Digital Nomad Visa'}
                    {result.country.nhrProgram && ' • NHR программа'}
                  </div>
                </div>
              ))}
            </div>
          )}

          {stays.length === 0 && (
            <div className="card text-center py-12">
              <div className="text-6xl mb-4">🌍</div>
              <h3 className="text-xl font-medium text-gray-600 mb-2">
                Добавьте страны
              </h3>
              <p className="text-gray-500">
                Начните с добавления стран, где вы провели время в течение года
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Info Section */}
      <div className="mt-12 card bg-blue-50">
        <h3 className="text-xl font-bold mb-3">ℹ️ Как это работает?</h3>
        <div className="space-y-2 text-sm text-gray-700">
          <p>
            <strong>Налоговое резидентство</strong> обычно возникает при пребывании в стране более определенного количества дней (чаще всего 183 дня в году).
          </p>
          <p>
            <strong>Налоговый резидент</strong> обязан подавать налоговую декларацию и платить налоги со всех доходов (в том числе зарубежных) в стране резидентства.
          </p>
          <p>
            Дополнительные факторы, влияющие на резидентство: наличие недвижимости, семьи, бизнеса, счетов в банке и других "центров жизненных интересов".
          </p>
        </div>
      </div>
    </div>
  );
};

export default ResidencyCalculator;

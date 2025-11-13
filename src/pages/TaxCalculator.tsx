import { useState } from 'react';
import { countries } from '../data/countries';
import { Country } from '../types';

const TaxCalculator = () => {
  const [income, setIncome] = useState('');
  const [incomeType, setIncomeType] = useState<'salary' | 'freelance' | 'business' | 'dividends' | 'crypto'>('freelance');
  const [selectedCountries, setSelectedCountries] = useState<string[]>([]);
  const [results, setResults] = useState<any[]>([]);

  const toggleCountry = (countryId: string) => {
    if (selectedCountries.includes(countryId)) {
      setSelectedCountries(selectedCountries.filter(id => id !== countryId));
    } else {
      setSelectedCountries([...selectedCountries, countryId]);
    }
  };

  const calculateTax = (country: Country, incomeAmount: number, type: string) => {
    let taxRate = 0;
    let taxAmount = 0;

    switch (type) {
      case 'salary':
        // Используем среднюю ставку для зарплаты
        taxRate = (country.incomeTaxRate.min + country.incomeTaxRate.max) / 2;
        break;
      case 'freelance':
        taxRate = country.freelanceTaxRate;
        break;
      case 'business':
        taxRate = country.freelanceTaxRate; // Упрощение
        break;
      case 'dividends':
        taxRate = country.capitalGainsTax;
        break;
      case 'crypto':
        taxRate = country.cryptoTax;
        break;
    }

    taxAmount = (incomeAmount * taxRate) / 100;
    const netIncome = incomeAmount - taxAmount;

    return {
      country,
      taxRate,
      taxAmount,
      netIncome,
      effectiveRate: taxRate
    };
  };

  const handleCalculate = () => {
    if (!income || parseFloat(income) <= 0) {
      alert('Введите корректную сумму дохода');
      return;
    }

    if (selectedCountries.length === 0) {
      alert('Выберите хотя бы одну страну для сравнения');
      return;
    }

    const incomeAmount = parseFloat(income);
    const calculationResults = selectedCountries
      .map(countryId => {
        const country = countries.find(c => c.id === countryId);
        if (!country) return null;
        return calculateTax(country, incomeAmount, incomeType);
      })
      .filter(r => r !== null)
      .sort((a, b) => a!.taxAmount - b!.taxAmount); // Сортировка по размеру налога

    setResults(calculationResults);
  };

  const incomeTypes = [
    { value: 'salary', label: 'Зарплата' },
    { value: 'freelance', label: 'Фриланс' },
    { value: 'business', label: 'Бизнес/ИП' },
    { value: 'dividends', label: 'Дивиденды' },
    { value: 'crypto', label: 'Криптовалюта' }
  ];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">Калькулятор налогов</h1>
        <p className="text-gray-600 text-lg">
          Сравните налоговую нагрузку в разных странах для вашего типа дохода
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Input Section */}
        <div className="lg:col-span-1">
          <div className="card sticky top-4">
            <h2 className="text-2xl font-bold mb-6">Параметры расчета</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Годовой доход (USD)
                </label>
                <input
                  type="number"
                  min="0"
                  step="1000"
                  value={income}
                  onChange={(e) => setIncome(e.target.value)}
                  className="input-field"
                  placeholder="Например, 60000"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Тип дохода
                </label>
                <select
                  value={incomeType}
                  onChange={(e) => setIncomeType(e.target.value as any)}
                  className="input-field"
                >
                  {incomeTypes.map(type => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Выберите страны для сравнения ({selectedCountries.length})
                </label>
                <div className="max-h-64 overflow-y-auto border border-gray-300 rounded-lg p-2 space-y-1">
                  {countries.map(country => (
                    <label
                      key={country.id}
                      className="flex items-center p-2 hover:bg-gray-50 rounded cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={selectedCountries.includes(country.id)}
                        onChange={() => toggleCountry(country.id)}
                        className="mr-3 h-4 w-4 text-primary-600 rounded"
                      />
                      <span className="text-sm">
                        {country.flag} {country.nameRu}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <button
                onClick={handleCalculate}
                className="btn-primary w-full"
                disabled={!income || selectedCountries.length === 0}
              >
                Рассчитать налоги
              </button>
            </div>
          </div>
        </div>

        {/* Results Section */}
        <div className="lg:col-span-2">
          {results.length > 0 ? (
            <div className="space-y-4">
              <div className="card bg-primary-50">
                <h3 className="text-2xl font-bold mb-4">Результаты сравнения</h3>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Лучший вариант</div>
                    <div className="text-xl font-bold text-green-600">
                      {results[0].country.flag} {results[0].country.nameRu}
                    </div>
                    <div className="text-sm text-gray-600">
                      Налог: {formatCurrency(results[0].taxAmount)}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Экономия vs худший</div>
                    <div className="text-xl font-bold text-primary-600">
                      {formatCurrency(results[results.length - 1].taxAmount - results[0].taxAmount)}
                    </div>
                    <div className="text-sm text-gray-600">
                      {((results[results.length - 1].taxAmount - results[0].taxAmount) / results[results.length - 1].taxAmount * 100).toFixed(1)}%
                    </div>
                  </div>
                </div>
              </div>

              {results.map((result, index) => {
                const isBest = index === 0;
                const isWorst = index === results.length - 1;

                return (
                  <div
                    key={result.country.id}
                    className={`card ${
                      isBest
                        ? 'border-2 border-green-400 bg-green-50'
                        : isWorst
                        ? 'border-2 border-red-400 bg-red-50'
                        : ''
                    }`}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <span className="text-3xl">{result.country.flag}</span>
                        <div>
                          <h4 className="text-xl font-bold">{result.country.nameRu}</h4>
                          <p className="text-sm text-gray-600">{result.country.name}</p>
                        </div>
                      </div>
                      {isBest && (
                        <span className="px-3 py-1 bg-green-200 text-green-800 rounded-full text-sm font-medium">
                          Лучший вариант
                        </span>
                      )}
                      {isWorst && results.length > 1 && (
                        <span className="px-3 py-1 bg-red-200 text-red-800 rounded-full text-sm font-medium">
                          Худший вариант
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-3 gap-4 mb-4">
                      <div className="text-center p-3 bg-white rounded-lg">
                        <div className="text-sm text-gray-600 mb-1">Налоговая ставка</div>
                        <div className="text-2xl font-bold text-primary-600">
                          {result.taxRate.toFixed(1)}%
                        </div>
                      </div>
                      <div className="text-center p-3 bg-white rounded-lg">
                        <div className="text-sm text-gray-600 mb-1">Сумма налога</div>
                        <div className="text-2xl font-bold text-red-600">
                          {formatCurrency(result.taxAmount)}
                        </div>
                      </div>
                      <div className="text-center p-3 bg-white rounded-lg">
                        <div className="text-sm text-gray-600 mb-1">Чистый доход</div>
                        <div className="text-2xl font-bold text-green-600">
                          {formatCurrency(result.netIncome)}
                        </div>
                      </div>
                    </div>

                    {/* Progress bar */}
                    <div className="mb-3">
                      <div className="flex justify-between text-sm text-gray-600 mb-1">
                        <span>Налоги</span>
                        <span>Чистый доход</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-6 overflow-hidden">
                        <div
                          className="bg-red-500 h-full flex items-center justify-start px-2 text-white text-xs font-medium"
                          style={{ width: `${result.taxRate}%` }}
                        >
                          {result.taxRate.toFixed(1)}%
                        </div>
                      </div>
                    </div>

                    <div className="text-sm text-gray-600 space-y-1">
                      {result.country.digitalNomadVisa && (
                        <div className="flex items-center">
                          <span className="text-green-600 mr-2">✓</span>
                          Digital Nomad Visa доступна
                        </div>
                      )}
                      {result.country.nhrProgram && (
                        <div className="flex items-center">
                          <span className="text-green-600 mr-2">✓</span>
                          Программа NHR для снижения налогов
                        </div>
                      )}
                      {result.country.cryptoTax === 0 && incomeType === 'crypto' && (
                        <div className="flex items-center">
                          <span className="text-green-600 mr-2">✓</span>
                          Нет налога на криптовалюту
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="card text-center py-12">
              <div className="text-6xl mb-4">💰</div>
              <h3 className="text-xl font-medium text-gray-600 mb-2">
                Настройте параметры
              </h3>
              <p className="text-gray-500">
                Введите ваш доход, выберите тип дохода и страны для сравнения
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Info Section */}
      <div className="mt-12 card bg-yellow-50">
        <h3 className="text-xl font-bold mb-3">⚠️ Важная информация</h3>
        <div className="space-y-2 text-sm text-gray-700">
          <p>
            Расчеты являются приблизительными и основаны на базовых налоговых ставках.
            Реальная налоговая нагрузка может отличаться в зависимости от:
          </p>
          <ul className="list-disc list-inside ml-4 space-y-1">
            <li>Социальных взносов</li>
            <li>Местных налогов</li>
            <li>Налоговых вычетов и льгот</li>
            <li>Двусторонних налоговых соглашений</li>
            <li>Индивидуальной налоговой ситуации</li>
          </ul>
          <p className="font-medium mt-3">
            Для точного расчета и налогового планирования обратитесь к квалифицированному налоговому консультанту.
          </p>
        </div>
      </div>
    </div>
  );
};

export default TaxCalculator;

import { useState } from 'react';
import { format, differenceInDays, parseISO } from 'date-fns';
import { countries, getCountryById } from '../data/countries';

interface Stay {
  id: string;
  country: string;
  startDate: string;
  endDate: string;
}

const YearPlanner = () => {
  const [stays, setStays] = useState<Stay[]>([]);
  const [country, setCountry] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const addStay = () => {
    if (!country || !startDate || !endDate) {
      alert('Заполните все поля');
      return;
    }

    if (new Date(startDate) >= new Date(endDate)) {
      alert('Дата окончания должна быть позже даты начала');
      return;
    }

    const newStay: Stay = {
      id: Date.now().toString(),
      country,
      startDate,
      endDate
    };

    setStays([...stays, newStay].sort((a, b) =>
      new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
    ));

    setCountry('');
    setStartDate('');
    setEndDate('');
  };

  const removeStay = (id: string) => {
    setStays(stays.filter(s => s.id !== id));
  };

  // Calculate days per country
  const countryStats = stays.reduce((acc, stay) => {
    const days = differenceInDays(parseISO(stay.endDate), parseISO(stay.startDate)) + 1;
    if (!acc[stay.country]) {
      acc[stay.country] = 0;
    }
    acc[stay.country] += days;
    return acc;
  }, {} as Record<string, number>);

  // Generate warnings
  const warnings = Object.entries(countryStats).map(([countryId, days]) => {
    const countryData = getCountryById(countryId);
    if (!countryData) return null;

    const threshold = countryData.taxResidencyDays;
    const daysLeft = threshold - days;

    if (days >= threshold) {
      return {
        type: 'danger' as const,
        country: countryData,
        message: `Вы станете налоговым резидентом ${countryData.nameRu}`,
        days: days,
        daysLeft: 0
      };
    } else if (daysLeft <= 30) {
      return {
        type: 'warning' as const,
        country: countryData,
        message: `Осталось ${daysLeft} дней до налогового резидентства`,
        days: days,
        daysLeft: daysLeft
      };
    } else {
      return {
        type: 'info' as const,
        country: countryData,
        message: `До резидентства осталось ${daysLeft} дней`,
        days: days,
        daysLeft: daysLeft
      };
    }
  }).filter(w => w !== null);

  const totalDays = Object.values(countryStats).reduce((sum, days) => sum + days, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">Планировщик налогового года</h1>
        <p className="text-gray-600 text-lg">
          Спланируйте ваши перемещения и отслеживайте налоговые последствия
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Input Section */}
        <div className="lg:col-span-1">
          <div className="card sticky top-4">
            <h2 className="text-2xl font-bold mb-6">Добавить пребывание</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Страна
                </label>
                <select
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="input-field"
                >
                  <option value="">Выберите страну</option>
                  {countries.map(c => (
                    <option key={c.id} value={c.id}>
                      {c.flag} {c.nameRu}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Дата начала
                </label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Дата окончания
                </label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="input-field"
                />
              </div>

              <button
                onClick={addStay}
                className="btn-primary w-full"
              >
                Добавить
              </button>
            </div>

            {/* Summary */}
            {stays.length > 0 && (
              <div className="mt-6 pt-6 border-t border-gray-200">
                <h3 className="font-bold mb-3">Статистика</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Всего дней:</span>
                    <span className="font-bold">{totalDays}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Стран:</span>
                    <span className="font-bold">{Object.keys(countryStats).length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Поездок:</span>
                    <span className="font-bold">{stays.length}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Timeline and Analysis */}
        <div className="lg:col-span-2 space-y-6">
          {/* Warnings */}
          {warnings.length > 0 && (
            <div className="space-y-3">
              {warnings.map((warning, index) => (
                <div
                  key={index}
                  className={`card ${
                    warning.type === 'danger'
                      ? 'bg-red-50 border-2 border-red-300'
                      : warning.type === 'warning'
                      ? 'bg-yellow-50 border-2 border-yellow-300'
                      : 'bg-blue-50 border-2 border-blue-300'
                  }`}
                >
                  <div className="flex items-start space-x-3">
                    <span className="text-3xl">
                      {warning.type === 'danger' ? '🚨' : warning.type === 'warning' ? '⚠️' : 'ℹ️'}
                    </span>
                    <div className="flex-1">
                      <h3 className="font-bold text-lg mb-1">
                        {warning.country.flag} {warning.country.nameRu}
                      </h3>
                      <p className="text-sm mb-2">{warning.message}</p>
                      <div className="flex items-center space-x-4 text-sm">
                        <span className="text-gray-600">
                          Проведено: <strong>{warning.days} дней</strong>
                        </span>
                        <span className="text-gray-600">
                          Порог: <strong>{warning.country.taxResidencyDays} дней</strong>
                        </span>
                      </div>
                      <div className="mt-3">
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className={`h-full rounded-full ${
                              warning.type === 'danger'
                                ? 'bg-red-500'
                                : warning.type === 'warning'
                                ? 'bg-yellow-500'
                                : 'bg-blue-500'
                            }`}
                            style={{
                              width: `${Math.min((warning.days / warning.country.taxResidencyDays) * 100, 100)}%`
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Timeline */}
          {stays.length > 0 ? (
            <div className="card">
              <h2 className="text-2xl font-bold mb-6">Временная шкала поездок</h2>
              <div className="space-y-3">
                {stays.map((stay) => {
                  const countryData = getCountryById(stay.country);
                  if (!countryData) return null;

                  const days = differenceInDays(parseISO(stay.endDate), parseISO(stay.startDate)) + 1;
                  const today = new Date();
                  const stayStart = parseISO(stay.startDate);
                  const stayEnd = parseISO(stay.endDate);

                  const isActive = today >= stayStart && today <= stayEnd;
                  const isPast = today > stayEnd;

                  return (
                    <div
                      key={stay.id}
                      className={`p-4 rounded-lg border-2 ${
                        isActive
                          ? 'border-green-400 bg-green-50'
                          : isPast
                          ? 'border-gray-300 bg-gray-50'
                          : 'border-blue-300 bg-blue-50'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center space-x-3">
                          <span className="text-3xl">{countryData.flag}</span>
                          <div>
                            <h3 className="font-bold">{countryData.nameRu}</h3>
                            <p className="text-sm text-gray-600">
                              {format(parseISO(stay.startDate), 'dd.MM.yyyy')} - {format(parseISO(stay.endDate), 'dd.MM.yyyy')}
                            </p>
                          </div>
                        </div>
                        <button
                          onClick={() => removeStay(stay.id)}
                          className="text-gray-400 hover:text-red-600"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium">{days} дней</span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          isActive
                            ? 'bg-green-200 text-green-800'
                            : isPast
                            ? 'bg-gray-200 text-gray-800'
                            : 'bg-blue-200 text-blue-800'
                        }`}>
                          {isActive ? 'Сейчас' : isPast ? 'Прошлое' : 'Будущее'}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="card text-center py-12">
              <div className="text-6xl mb-4">📅</div>
              <h3 className="text-xl font-medium text-gray-600 mb-2">
                Добавьте поездки
              </h3>
              <p className="text-gray-500">
                Начните планировать ваш год, добавив даты пребывания в разных странах
              </p>
            </div>
          )}

          {/* Country Breakdown */}
          {Object.keys(countryStats).length > 0 && (
            <div className="card">
              <h2 className="text-2xl font-bold mb-6">Распределение по странам</h2>
              <div className="space-y-4">
                {Object.entries(countryStats)
                  .sort((a, b) => b[1] - a[1])
                  .map(([countryId, days]) => {
                    const countryData = getCountryById(countryId);
                    if (!countryData) return null;

                    const percentage = (days / totalDays) * 100;
                    const isResident = days >= countryData.taxResidencyDays;

                    return (
                      <div key={countryId}>
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-2">
                            <span className="text-2xl">{countryData.flag}</span>
                            <span className="font-medium">{countryData.nameRu}</span>
                            {isResident && (
                              <span className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full">
                                Резидент
                              </span>
                            )}
                          </div>
                          <span className="font-bold">
                            {days} дней ({percentage.toFixed(1)}%)
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-6 overflow-hidden">
                          <div
                            className={`h-full flex items-center justify-end px-2 text-white text-xs font-medium ${
                              isResident ? 'bg-red-500' : 'bg-primary-500'
                            }`}
                            style={{ width: `${percentage}%` }}
                          >
                            {days}/{countryData.taxResidencyDays}
                          </div>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Tips */}
      <div className="mt-12 card bg-blue-50">
        <h3 className="text-xl font-bold mb-3">💡 Советы по планированию</h3>
        <ul className="space-y-2 text-sm text-gray-700">
          <li className="flex items-start">
            <span className="text-blue-600 mr-2 mt-1">•</span>
            <span>Следите за порогом в 183 дня - это стандартный порог налогового резидентства в большинстве стран</span>
          </li>
          <li className="flex items-start">
            <span className="text-blue-600 mr-2 mt-1">•</span>
            <span>Планируйте поездки так, чтобы не превышать порог в странах с высокими налогами</span>
          </li>
          <li className="flex items-start">
            <span className="text-blue-600 mr-2 mt-1">•</span>
            <span>Используйте страны с Digital Nomad Visa для легального длительного пребывания</span>
          </li>
          <li className="flex items-start">
            <span className="text-blue-600 mr-2 mt-1">•</span>
            <span>Учитывайте дополнительные факторы: наличие недвижимости, семьи, счетов в банках</span>
          </li>
          <li className="flex items-start">
            <span className="text-blue-600 mr-2 mt-1">•</span>
            <span>Сохраняйте документы, подтверждающие даты въезда/выезда (билеты, бронирования)</span>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default YearPlanner;

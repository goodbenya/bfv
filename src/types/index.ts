export interface Country {
  id: string;
  name: string;
  nameRu: string;
  flag: string;
  taxResidencyDays: number;
  incomeTaxRate: {
    min: number;
    max: number;
  };
  freelanceTaxRate: number;
  capitalGainsTax: number;
  cryptoTax: number;
  digitalNomadVisa: boolean;
  nhrProgram: boolean; // Non-Habitual Resident
  description: string;
  pros: string[];
  cons: string[];
  bestFor: string[];
}

export interface CountryStay {
  countryId: string;
  days: number;
  hasWorkPermit: boolean;
  hasIncome: boolean;
}

export interface IncomeSource {
  type: 'salary' | 'freelance' | 'business' | 'dividends' | 'crypto' | 'rental';
  amount: number;
  country: string;
}

export interface TaxResidencyResult {
  country: string;
  isResident: boolean;
  reason: string;
  recommendation: string;
  alternativeOptions: string[];
}

export interface TaxCalculation {
  country: string;
  income: number;
  taxAmount: number;
  effectiveRate: number;
  breakdown: {
    incomeTax: number;
    socialContributions: number;
    other: number;
  };
}

export interface YearPlanner {
  year: number;
  stays: Array<{
    country: string;
    startDate: string;
    endDate: string;
    days: number;
  }>;
  warnings: Array<{
    type: 'residency' | 'deadline' | 'limit';
    country: string;
    message: string;
    daysUntil: number;
  }>;
}

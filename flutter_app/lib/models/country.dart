class Country {
  final String id;
  final String name;
  final String nameRu;
  final String flag;
  final int taxResidencyDays;
  final TaxRate incomeTaxRate;
  final double freelanceTaxRate;
  final double capitalGainsTax;
  final double cryptoTax;
  final bool digitalNomadVisa;
  final bool nhrProgram;
  final String description;
  final List<String> pros;
  final List<String> cons;
  final List<String> bestFor;

  const Country({
    required this.id,
    required this.name,
    required this.nameRu,
    required this.flag,
    required this.taxResidencyDays,
    required this.incomeTaxRate,
    required this.freelanceTaxRate,
    required this.capitalGainsTax,
    required this.cryptoTax,
    required this.digitalNomadVisa,
    required this.nhrProgram,
    required this.description,
    required this.pros,
    required this.cons,
    required this.bestFor,
  });

  Map<String, dynamic> toJson() => {
        'id': id,
        'name': name,
        'nameRu': nameRu,
        'flag': flag,
        'taxResidencyDays': taxResidencyDays,
        'incomeTaxRate': incomeTaxRate.toJson(),
        'freelanceTaxRate': freelanceTaxRate,
        'capitalGainsTax': capitalGainsTax,
        'cryptoTax': cryptoTax,
        'digitalNomadVisa': digitalNomadVisa,
        'nhrProgram': nhrProgram,
        'description': description,
        'pros': pros,
        'cons': cons,
        'bestFor': bestFor,
      };

  factory Country.fromJson(Map<String, dynamic> json) => Country(
        id: json['id'],
        name: json['name'],
        nameRu: json['nameRu'],
        flag: json['flag'],
        taxResidencyDays: json['taxResidencyDays'],
        incomeTaxRate: TaxRate.fromJson(json['incomeTaxRate']),
        freelanceTaxRate: json['freelanceTaxRate'].toDouble(),
        capitalGainsTax: json['capitalGainsTax'].toDouble(),
        cryptoTax: json['cryptoTax'].toDouble(),
        digitalNomadVisa: json['digitalNomadVisa'],
        nhrProgram: json['nhrProgram'],
        description: json['description'],
        pros: List<String>.from(json['pros']),
        cons: List<String>.from(json['cons']),
        bestFor: List<String>.from(json['bestFor']),
      );
}

class TaxRate {
  final double min;
  final double max;

  const TaxRate({required this.min, required this.max});

  Map<String, dynamic> toJson() => {'min': min, 'max': max};

  factory TaxRate.fromJson(Map<String, dynamic> json) =>
      TaxRate(min: json['min'].toDouble(), max: json['max'].toDouble());
}

class CountryStay {
  final String countryId;
  final int days;
  final bool hasWorkPermit;
  final bool hasIncome;

  const CountryStay({
    required this.countryId,
    required this.days,
    required this.hasWorkPermit,
    required this.hasIncome,
  });
}

class TaxCalculation {
  final String country;
  final double income;
  final double taxAmount;
  final double effectiveRate;
  final TaxBreakdown breakdown;

  const TaxCalculation({
    required this.country,
    required this.income,
    required this.taxAmount,
    required this.effectiveRate,
    required this.breakdown,
  });
}

class TaxBreakdown {
  final double incomeTax;
  final double socialContributions;
  final double other;

  const TaxBreakdown({
    required this.incomeTax,
    required this.socialContributions,
    required this.other,
  });
}

enum IncomeType { salary, freelance, business, dividends, crypto, rental }

class IncomeSource {
  final IncomeType type;
  final double amount;
  final String country;

  const IncomeSource({
    required this.type,
    required this.amount,
    required this.country,
  });
}

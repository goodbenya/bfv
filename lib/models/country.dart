class Country {
  final String name;
  final String capital;
  final String flag;
  final int population;
  final double area;
  final String region;
  final List<String> languages;
  final String currency;
  final String code;

  Country({
    required this.name,
    required this.capital,
    required this.flag,
    required this.population,
    required this.area,
    required this.region,
    required this.languages,
    required this.currency,
    required this.code,
  });

  String get formattedPopulation {
    if (population >= 1000000000) {
      return '${(population / 1000000000).toStringAsFixed(2)} млрд';
    } else if (population >= 1000000) {
      return '${(population / 1000000).toStringAsFixed(2)} млн';
    } else if (population >= 1000) {
      return '${(population / 1000).toStringAsFixed(2)} тыс';
    }
    return population.toString();
  }

  String get formattedArea {
    return '${area.toStringAsFixed(0).replaceAllMapped(
      RegExp(r'(\d{1,3})(?=(\d{3})+(?!\d))'),
      (Match m) => '${m[1]},',
    )} км²';
  }
}

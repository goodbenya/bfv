import 'package:flutter/material.dart';
import '../data/countries_data.dart';
import '../models/country.dart';

class ComparisonScreen extends StatefulWidget {
  const ComparisonScreen({super.key});

  @override
  State<ComparisonScreen> createState() => _ComparisonScreenState();
}

class _ComparisonScreenState extends State<ComparisonScreen> {
  final List<Country> _selectedCountries = [];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: CustomScrollView(
        slivers: [
          const SliverAppBar(
            title: Text('Сравнение стран'),
            floating: true,
            snap: true,
          ),
          if (_selectedCountries.isEmpty)
            SliverFillRemaining(
              child: _buildEmptyState(context),
            )
          else
            SliverPadding(
              padding: const EdgeInsets.all(16),
              sliver: SliverList(
                delegate: SliverChildListDelegate([
                  _buildSelectedCountriesCard(context),
                  const SizedBox(height: 16),
                  _buildComparisonTable(context),
                ]),
              ),
            ),
        ],
      ),
      floatingActionButton: FloatingActionButton.extended(
        onPressed: () => _showCountryPicker(context),
        icon: const Icon(Icons.add),
        label: Text(_selectedCountries.isEmpty ? 'Добавить страны' : 'Добавить'),
      ),
    );
  }

  Widget _buildEmptyState(BuildContext context) {
    return Center(
      child: Padding(
        padding: const EdgeInsets.all(32),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Icon(
              Icons.compare_arrows,
              size: 100,
              color: Theme.of(context).colorScheme.outline,
            ),
            const SizedBox(height: 24),
            Text(
              'Сравните налоговые режимы',
              style: Theme.of(context).textTheme.headlineSmall?.copyWith(
                    fontWeight: FontWeight.bold,
                  ),
              textAlign: TextAlign.center,
            ),
            const SizedBox(height: 12),
            Text(
              'Выберите 2-4 страны для детального сравнения',
              style: Theme.of(context).textTheme.bodyLarge?.copyWith(
                    color: Theme.of(context).colorScheme.outline,
                  ),
              textAlign: TextAlign.center,
            ),
            const SizedBox(height: 32),
            FilledButton.icon(
              onPressed: () => _showCountryPicker(context),
              icon: const Icon(Icons.add),
              label: const Text('Добавить страны'),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildSelectedCountriesCard(BuildContext context) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              'Выбранные страны',
              style: Theme.of(context).textTheme.titleMedium?.copyWith(
                    fontWeight: FontWeight.bold,
                  ),
            ),
            const SizedBox(height: 12),
            Wrap(
              spacing: 8,
              runSpacing: 8,
              children: _selectedCountries.map((country) {
                return Chip(
                  avatar: Text(country.flag),
                  label: Text(country.nameRu),
                  onDeleted: () {
                    setState(() {
                      _selectedCountries.remove(country);
                    });
                  },
                );
              }).toList(),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildComparisonTable(BuildContext context) {
    return Column(
      children: [
        _buildComparisonCard(
          context,
          title: 'Налоговые ставки',
          icon: Icons.account_balance_wallet,
          rows: [
            ComparisonRow(
              label: 'Подоходный налог',
              values: _selectedCountries
                  .map((c) =>
                      '${c.incomeTaxRate.min}%-${c.incomeTaxRate.max}%')
                  .toList(),
            ),
            ComparisonRow(
              label: 'Фриланс',
              values: _selectedCountries
                  .map((c) => '${c.freelanceTaxRate}%')
                  .toList(),
              highlightBest: true,
            ),
            ComparisonRow(
              label: 'Криптовалюта',
              values: _selectedCountries.map((c) => '${c.cryptoTax}%').toList(),
              highlightBest: true,
            ),
            ComparisonRow(
              label: 'Прирост капитала',
              values: _selectedCountries
                  .map((c) => '${c.capitalGainsTax}%')
                  .toList(),
              highlightBest: true,
            ),
          ],
        ),
        const SizedBox(height: 16),
        _buildComparisonCard(
          context,
          title: 'Резидентство и визы',
          icon: Icons.flight_takeoff,
          rows: [
            ComparisonRow(
              label: 'Порог резидентства',
              values: _selectedCountries
                  .map((c) => '${c.taxResidencyDays} дней')
                  .toList(),
            ),
            ComparisonRow(
              label: 'Digital Nomad Visa',
              values: _selectedCountries.map((c) => c.digitalNomadVisa ? '✅' : '❌').toList(),
            ),
            ComparisonRow(
              label: 'NHR программа',
              values: _selectedCountries.map((c) => c.nhrProgram ? '✅' : '❌').toList(),
            ),
          ],
        ),
        const SizedBox(height: 16),
        ..._selectedCountries.asMap().entries.map((entry) {
          return Padding(
            padding: const EdgeInsets.only(bottom: 16),
            child: _buildCountryDetailsCard(context, entry.value),
          );
        }),
      ],
    );
  }

  Widget _buildComparisonCard(
    BuildContext context, {
    required String title,
    required IconData icon,
    required List<ComparisonRow> rows,
  }) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(20),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                Icon(icon, color: Theme.of(context).colorScheme.primary),
                const SizedBox(width: 12),
                Text(
                  title,
                  style: Theme.of(context).textTheme.titleLarge?.copyWith(
                        fontWeight: FontWeight.bold,
                      ),
                ),
              ],
            ),
            const SizedBox(height: 16),
            Table(
              border: TableBorder.all(
                color: Theme.of(context).colorScheme.outline.withOpacity(0.2),
              ),
              children: [
                TableRow(
                  decoration: BoxDecoration(
                    color: Theme.of(context).colorScheme.surfaceVariant,
                  ),
                  children: [
                    const Padding(
                      padding: EdgeInsets.all(12),
                      child: SizedBox(),
                    ),
                    ..._selectedCountries.map((country) => Padding(
                          padding: const EdgeInsets.all(12),
                          child: Center(
                            child: Text(
                              country.flag,
                              style: const TextStyle(fontSize: 24),
                            ),
                          ),
                        )),
                  ],
                ),
                ...rows.map((row) => _buildTableRow(context, row)),
              ],
            ),
          ],
        ),
      ),
    );
  }

  TableRow _buildTableRow(BuildContext context, ComparisonRow row) {
    double? bestValue;
    if (row.highlightBest) {
      bestValue = row.values
          .map((v) => double.tryParse(v.replaceAll('%', '')) ?? double.infinity)
          .reduce((a, b) => a < b ? a : b);
    }

    return TableRow(
      children: [
        Padding(
          padding: const EdgeInsets.all(12),
          child: Text(
            row.label,
            style: const TextStyle(fontWeight: FontWeight.w500),
          ),
        ),
        ...row.values.map((value) {
          final numValue = double.tryParse(value.replaceAll('%', ''));
          final isBest = row.highlightBest &&
              numValue != null &&
              numValue == bestValue;

          return Padding(
            padding: const EdgeInsets.all(12),
            child: Center(
              child: Container(
                padding: isBest
                    ? const EdgeInsets.symmetric(horizontal: 8, vertical: 4)
                    : null,
                decoration: isBest
                    ? BoxDecoration(
                        color: Colors.green.withOpacity(0.2),
                        borderRadius: BorderRadius.circular(4),
                      )
                    : null,
                child: Text(
                  value,
                  style: TextStyle(
                    fontWeight: isBest ? FontWeight.bold : FontWeight.normal,
                    color: isBest ? Colors.green : null,
                  ),
                  textAlign: TextAlign.center,
                ),
              ),
            ),
          );
        }),
      ],
    );
  }

  Widget _buildCountryDetailsCard(BuildContext context, Country country) {
    return Card(
      child: ExpansionTile(
        leading: Text(country.flag, style: const TextStyle(fontSize: 32)),
        title: Text(
          country.nameRu,
          style: const TextStyle(fontWeight: FontWeight.bold),
        ),
        subtitle: Text(country.description),
        children: [
          Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  'Преимущества',
                  style: Theme.of(context).textTheme.titleMedium?.copyWith(
                        fontWeight: FontWeight.bold,
                        color: Colors.green,
                      ),
                ),
                const SizedBox(height: 8),
                ...country.pros.map((pro) => Padding(
                      padding: const EdgeInsets.only(bottom: 4),
                      child: Row(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          const Icon(Icons.check, color: Colors.green, size: 16),
                          const SizedBox(width: 8),
                          Expanded(child: Text(pro)),
                        ],
                      ),
                    )),
                const SizedBox(height: 16),
                Text(
                  'Недостатки',
                  style: Theme.of(context).textTheme.titleMedium?.copyWith(
                        fontWeight: FontWeight.bold,
                        color: Colors.red,
                      ),
                ),
                const SizedBox(height: 8),
                ...country.cons.map((con) => Padding(
                      padding: const EdgeInsets.only(bottom: 4),
                      child: Row(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          const Icon(Icons.close, color: Colors.red, size: 16),
                          const SizedBox(width: 8),
                          Expanded(child: Text(con)),
                        ],
                      ),
                    )),
              ],
            ),
          ),
        ],
      ),
    );
  }

  void _showCountryPicker(BuildContext context) {
    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      builder: (context) => DraggableScrollableSheet(
        initialChildSize: 0.9,
        minChildSize: 0.5,
        maxChildSize: 0.95,
        expand: false,
        builder: (context, scrollController) => Column(
          children: [
            Padding(
              padding: const EdgeInsets.all(16),
              child: Text(
                'Выберите страны для сравнения',
                style: Theme.of(context).textTheme.titleLarge?.copyWith(
                      fontWeight: FontWeight.bold,
                    ),
              ),
            ),
            if (_selectedCountries.length >= 4)
              Padding(
                padding: const EdgeInsets.symmetric(horizontal: 16),
                child: Container(
                  padding: const EdgeInsets.all(12),
                  decoration: BoxDecoration(
                    color: Colors.orange.withOpacity(0.1),
                    borderRadius: BorderRadius.circular(8),
                  ),
                  child: const Row(
                    children: [
                      Icon(Icons.warning, color: Colors.orange),
                      SizedBox(width: 12),
                      Expanded(
                        child: Text(
                          'Максимум 4 страны для сравнения',
                          style: TextStyle(color: Colors.orange),
                        ),
                      ),
                    ],
                  ),
                ),
              ),
            const SizedBox(height: 16),
            Expanded(
              child: ListView.builder(
                controller: scrollController,
                itemCount: countries.length,
                itemBuilder: (context, index) {
                  final country = countries[index];
                  final isSelected = _selectedCountries.contains(country);
                  final canSelect = _selectedCountries.length < 4 || isSelected;

                  return ListTile(
                    enabled: canSelect,
                    leading: Text(country.flag, style: const TextStyle(fontSize: 32)),
                    title: Text(country.nameRu),
                    subtitle: Text(country.name),
                    trailing: isSelected
                        ? const Icon(Icons.check_circle, color: Colors.green)
                        : null,
                    onTap: canSelect
                        ? () {
                            setState(() {
                              if (isSelected) {
                                _selectedCountries.remove(country);
                              } else {
                                _selectedCountries.add(country);
                              }
                            });
                          }
                        : null,
                  );
                },
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class ComparisonRow {
  final String label;
  final List<String> values;
  final bool highlightBest;

  ComparisonRow({
    required this.label,
    required this.values,
    this.highlightBest = false,
  });
}

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import '../data/countries_data.dart';
import '../models/country.dart';

class TaxCalculatorScreen extends StatefulWidget {
  const TaxCalculatorScreen({super.key});

  @override
  State<TaxCalculatorScreen> createState() => _TaxCalculatorScreenState();
}

class _TaxCalculatorScreenState extends State<TaxCalculatorScreen> {
  final _incomeController = TextEditingController();
  String _incomeType = 'freelance';
  List<Country> _selectedCountries = [];
  Map<String, double> _taxResults = {};

  @override
  void dispose() {
    _incomeController.dispose();
    super.dispose();
  }

  void _calculateTaxes() {
    if (_incomeController.text.isEmpty || _selectedCountries.isEmpty) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
          content: Text('Введите доход и выберите страны'),
        ),
      );
      return;
    }

    final income = double.tryParse(_incomeController.text) ?? 0;
    if (income <= 0) return;

    setState(() {
      _taxResults.clear();
      for (var country in _selectedCountries) {
        double taxRate;
        switch (_incomeType) {
          case 'freelance':
            taxRate = country.freelanceTaxRate;
            break;
          case 'salary':
            taxRate = country.incomeTaxRate.max;
            break;
          case 'crypto':
            taxRate = country.cryptoTax;
            break;
          case 'capital':
            taxRate = country.capitalGainsTax;
            break;
          default:
            taxRate = country.freelanceTaxRate;
        }
        _taxResults[country.id] = income * taxRate / 100;
      }
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: CustomScrollView(
        slivers: [
          const SliverAppBar(
            title: Text('Калькулятор налогов'),
            floating: true,
            snap: true,
          ),
          SliverPadding(
            padding: const EdgeInsets.all(16),
            sliver: SliverList(
              delegate: SliverChildListDelegate([
                _buildIncomeCard(context),
                const SizedBox(height: 16),
                _buildIncomeTypeCard(context),
                const SizedBox(height: 16),
                _buildCountrySelectionCard(context),
                const SizedBox(height: 16),
                _buildCalculateButton(context),
                if (_taxResults.isNotEmpty) ...[
                  const SizedBox(height: 24),
                  _buildResultsCard(context),
                ],
              ]),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildIncomeCard(BuildContext context) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(20),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              'Годовой доход',
              style: Theme.of(context).textTheme.titleLarge?.copyWith(
                    fontWeight: FontWeight.bold,
                  ),
            ),
            const SizedBox(height: 16),
            TextField(
              controller: _incomeController,
              keyboardType: TextInputType.number,
              inputFormatters: [
                FilteringTextInputFormatter.digitsOnly,
              ],
              decoration: InputDecoration(
                labelText: 'Сумма в USD',
                prefixIcon: const Icon(Icons.attach_money),
                border: OutlineInputBorder(
                  borderRadius: BorderRadius.circular(12),
                ),
                filled: true,
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildIncomeTypeCard(BuildContext context) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(20),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              'Тип дохода',
              style: Theme.of(context).textTheme.titleLarge?.copyWith(
                    fontWeight: FontWeight.bold,
                  ),
            ),
            const SizedBox(height: 12),
            Wrap(
              spacing: 8,
              runSpacing: 8,
              children: [
                ChoiceChip(
                  label: const Text('Фриланс'),
                  selected: _incomeType == 'freelance',
                  onSelected: (_) => setState(() => _incomeType = 'freelance'),
                ),
                ChoiceChip(
                  label: const Text('Зарплата'),
                  selected: _incomeType == 'salary',
                  onSelected: (_) => setState(() => _incomeType = 'salary'),
                ),
                ChoiceChip(
                  label: const Text('Криптовалюта'),
                  selected: _incomeType == 'crypto',
                  onSelected: (_) => setState(() => _incomeType = 'crypto'),
                ),
                ChoiceChip(
                  label: const Text('Прирост капитала'),
                  selected: _incomeType == 'capital',
                  onSelected: (_) => setState(() => _incomeType = 'capital'),
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildCountrySelectionCard(BuildContext context) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(20),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Text(
                  'Выбранные страны',
                  style: Theme.of(context).textTheme.titleLarge?.copyWith(
                        fontWeight: FontWeight.bold,
                      ),
                ),
                TextButton.icon(
                  onPressed: () => _showCountryPicker(context),
                  icon: const Icon(Icons.add),
                  label: const Text('Добавить'),
                ),
              ],
            ),
            if (_selectedCountries.isEmpty)
              const Padding(
                padding: EdgeInsets.symmetric(vertical: 16),
                child: Text('Выберите страны для сравнения'),
              )
            else
              ...(_selectedCountries.map((country) => ListTile(
                    leading: Text(country.flag, style: const TextStyle(fontSize: 32)),
                    title: Text(country.nameRu),
                    trailing: IconButton(
                      icon: const Icon(Icons.close),
                      onPressed: () {
                        setState(() {
                          _selectedCountries.remove(country);
                        });
                      },
                    ),
                  ))),
          ],
        ),
      ),
    );
  }

  Widget _buildCalculateButton(BuildContext context) {
    return FilledButton(
      onPressed: _calculateTaxes,
      style: FilledButton.styleFrom(
        padding: const EdgeInsets.symmetric(vertical: 16),
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(12),
        ),
      ),
      child: const Text('Рассчитать налоги', style: TextStyle(fontSize: 16)),
    );
  }

  Widget _buildResultsCard(BuildContext context) {
    final income = double.tryParse(_incomeController.text) ?? 0;
    final sortedResults = _taxResults.entries.toList()
      ..sort((a, b) => a.value.compareTo(b.value));

    return Card(
      child: Padding(
        padding: const EdgeInsets.all(20),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              'Результаты расчета',
              style: Theme.of(context).textTheme.titleLarge?.copyWith(
                    fontWeight: FontWeight.bold,
                  ),
            ),
            const SizedBox(height: 16),
            ...sortedResults.map((entry) {
              final country = _selectedCountries.firstWhere((c) => c.id == entry.key);
              final taxAmount = entry.value;
              final netIncome = income - taxAmount;
              final taxRate = (taxAmount / income * 100);

              return Padding(
                padding: const EdgeInsets.only(bottom: 16),
                child: Container(
                  padding: const EdgeInsets.all(16),
                  decoration: BoxDecoration(
                    color: Theme.of(context).colorScheme.surfaceVariant,
                    borderRadius: BorderRadius.circular(12),
                  ),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Row(
                        children: [
                          Text(country.flag, style: const TextStyle(fontSize: 32)),
                          const SizedBox(width: 12),
                          Expanded(
                            child: Text(
                              country.nameRu,
                              style: Theme.of(context).textTheme.titleMedium?.copyWith(
                                    fontWeight: FontWeight.bold,
                                  ),
                            ),
                          ),
                          Container(
                            padding: const EdgeInsets.symmetric(
                              horizontal: 12,
                              vertical: 4,
                            ),
                            decoration: BoxDecoration(
                              color: _getTaxColor(taxRate),
                              borderRadius: BorderRadius.circular(8),
                            ),
                            child: Text(
                              '${taxRate.toStringAsFixed(1)}%',
                              style: const TextStyle(
                                color: Colors.white,
                                fontWeight: FontWeight.bold,
                              ),
                            ),
                          ),
                        ],
                      ),
                      const SizedBox(height: 12),
                      const Divider(),
                      const SizedBox(height: 8),
                      _buildResultRow('Налог:', '\$${taxAmount.toStringAsFixed(0)}'),
                      const SizedBox(height: 4),
                      _buildResultRow(
                        'Чистый доход:',
                        '\$${netIncome.toStringAsFixed(0)}',
                        isHighlighted: true,
                      ),
                    ],
                  ),
                ),
              );
            }),
          ],
        ),
      ),
    );
  }

  Widget _buildResultRow(String label, String value, {bool isHighlighted = false}) {
    return Row(
      mainAxisAlignment: MainAxisAlignment.spaceBetween,
      children: [
        Text(
          label,
          style: TextStyle(
            fontWeight: isHighlighted ? FontWeight.bold : FontWeight.normal,
            fontSize: isHighlighted ? 16 : 14,
          ),
        ),
        Text(
          value,
          style: TextStyle(
            fontWeight: FontWeight.bold,
            fontSize: isHighlighted ? 18 : 16,
            color: isHighlighted ? Theme.of(context).colorScheme.primary : null,
          ),
        ),
      ],
    );
  }

  Color _getTaxColor(double taxRate) {
    if (taxRate <= 10) return Colors.green;
    if (taxRate <= 20) return Colors.lightGreen;
    if (taxRate <= 30) return Colors.orange;
    return Colors.red;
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
                'Выберите страны',
                style: Theme.of(context).textTheme.titleLarge?.copyWith(
                      fontWeight: FontWeight.bold,
                    ),
              ),
            ),
            Expanded(
              child: ListView.builder(
                controller: scrollController,
                itemCount: countries.length,
                itemBuilder: (context, index) {
                  final country = countries[index];
                  final isSelected = _selectedCountries.contains(country);

                  return ListTile(
                    leading: Text(country.flag, style: const TextStyle(fontSize: 32)),
                    title: Text(country.nameRu),
                    subtitle: Text(country.name),
                    trailing: isSelected
                        ? const Icon(Icons.check_circle, color: Colors.green)
                        : null,
                    onTap: () {
                      setState(() {
                        if (isSelected) {
                          _selectedCountries.remove(country);
                        } else {
                          _selectedCountries.add(country);
                        }
                      });
                    },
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

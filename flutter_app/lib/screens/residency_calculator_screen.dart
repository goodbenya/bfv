import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import '../data/countries_data.dart';
import '../models/country.dart';

class ResidencyCalculatorScreen extends StatefulWidget {
  const ResidencyCalculatorScreen({super.key});

  @override
  State<ResidencyCalculatorScreen> createState() =>
      _ResidencyCalculatorScreenState();
}

class _ResidencyCalculatorScreenState extends State<ResidencyCalculatorScreen> {
  final Map<Country, TextEditingController> _daysControllers = {};
  final List<Country> _selectedCountries = [];
  Map<Country, ResidencyStatus> _results = {};

  void _addCountry(Country country) {
    if (!_selectedCountries.contains(country)) {
      setState(() {
        _selectedCountries.add(country);
        _daysControllers[country] = TextEditingController();
      });
    }
  }

  void _removeCountry(Country country) {
    setState(() {
      _selectedCountries.remove(country);
      _daysControllers[country]?.dispose();
      _daysControllers.remove(country);
    });
  }

  void _calculateResidency() {
    if (_selectedCountries.isEmpty) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Добавьте хотя бы одну страну')),
      );
      return;
    }

    setState(() {
      _results.clear();
      int totalDays = 0;

      for (var country in _selectedCountries) {
        final daysText = _daysControllers[country]?.text ?? '0';
        final days = int.tryParse(daysText) ?? 0;
        totalDays += days;

        final threshold = country.taxResidencyDays;
        final isResident = days >= threshold;
        final daysToResidency = threshold - days;
        final percentage = (days / threshold * 100).clamp(0, 100);

        _results[country] = ResidencyStatus(
          days: days,
          threshold: threshold,
          isResident: isResident,
          daysToResidency: daysToResidency > 0 ? daysToResidency : 0,
          percentage: percentage,
        );
      }

      if (totalDays > 365) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(
            content: Text('Предупреждение: Всего дней ($totalDays) превышает 365'),
            backgroundColor: Colors.orange,
          ),
        );
      }
    });
  }

  @override
  void dispose() {
    for (var controller in _daysControllers.values) {
      controller.dispose();
    }
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: CustomScrollView(
        slivers: [
          const SliverAppBar(
            title: Text('Калькулятор резидентства'),
            floating: true,
            snap: true,
          ),
          SliverPadding(
            padding: const EdgeInsets.all(16),
            sliver: SliverList(
              delegate: SliverChildListDelegate([
                _buildInfoCard(context),
                const SizedBox(height: 16),
                _buildCountryInputsCard(context),
                const SizedBox(height: 16),
                _buildCalculateButton(context),
                if (_results.isNotEmpty) ...[
                  const SizedBox(height: 24),
                  _buildResultsCard(context),
                ],
              ]),
            ),
          ),
        ],
      ),
      floatingActionButton: FloatingActionButton.extended(
        onPressed: () => _showCountryPicker(context),
        icon: const Icon(Icons.add),
        label: const Text('Добавить страну'),
      ),
    );
  }

  Widget _buildInfoCard(BuildContext context) {
    return Card(
      color: Theme.of(context).colorScheme.primaryContainer,
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Row(
          children: [
            Icon(
              Icons.info_outline,
              color: Theme.of(context).colorScheme.primary,
            ),
            const SizedBox(width: 12),
            Expanded(
              child: Text(
                'Укажите количество дней пребывания в каждой стране для расчета налогового резидентства',
                style: Theme.of(context).textTheme.bodyMedium?.copyWith(
                      color: Theme.of(context).colorScheme.onPrimaryContainer,
                    ),
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildCountryInputsCard(BuildContext context) {
    if (_selectedCountries.isEmpty) {
      return Card(
        child: Padding(
          padding: const EdgeInsets.all(40),
          child: Center(
            child: Column(
              children: [
                Icon(
                  Icons.public_off,
                  size: 64,
                  color: Theme.of(context).colorScheme.outline,
                ),
                const SizedBox(height: 16),
                Text(
                  'Нет выбранных стран',
                  style: Theme.of(context).textTheme.titleMedium?.copyWith(
                        color: Theme.of(context).colorScheme.outline,
                      ),
                ),
                const SizedBox(height: 8),
                Text(
                  'Нажмите кнопку ниже, чтобы добавить страны',
                  style: Theme.of(context).textTheme.bodyMedium?.copyWith(
                        color: Theme.of(context).colorScheme.outline,
                      ),
                  textAlign: TextAlign.center,
                ),
              ],
            ),
          ),
        ),
      );
    }

    return Card(
      child: Padding(
        padding: const EdgeInsets.all(20),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              'Дни пребывания',
              style: Theme.of(context).textTheme.titleLarge?.copyWith(
                    fontWeight: FontWeight.bold,
                  ),
            ),
            const SizedBox(height: 16),
            ..._selectedCountries.map((country) => Padding(
                  padding: const EdgeInsets.only(bottom: 16),
                  child: _buildCountryInput(context, country),
                )),
          ],
        ),
      ),
    );
  }

  Widget _buildCountryInput(BuildContext context, Country country) {
    return Row(
      children: [
        Text(country.flag, style: const TextStyle(fontSize: 32)),
        const SizedBox(width: 12),
        Expanded(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                country.nameRu,
                style: Theme.of(context).textTheme.titleMedium?.copyWith(
                      fontWeight: FontWeight.bold,
                    ),
              ),
              Text(
                'Порог: ${country.taxResidencyDays} дней',
                style: Theme.of(context).textTheme.bodySmall?.copyWith(
                      color: Theme.of(context)
                          .colorScheme
                          .onSurface
                          .withOpacity(0.6),
                    ),
              ),
            ],
          ),
        ),
        const SizedBox(width: 12),
        SizedBox(
          width: 100,
          child: TextField(
            controller: _daysControllers[country],
            keyboardType: TextInputType.number,
            inputFormatters: [
              FilteringTextInputFormatter.digitsOnly,
              LengthLimitingTextInputFormatter(3),
            ],
            decoration: InputDecoration(
              labelText: 'Дней',
              border: OutlineInputBorder(
                borderRadius: BorderRadius.circular(8),
              ),
              contentPadding: const EdgeInsets.symmetric(
                horizontal: 12,
                vertical: 8,
              ),
            ),
          ),
        ),
        IconButton(
          icon: const Icon(Icons.close),
          onPressed: () => _removeCountry(country),
        ),
      ],
    );
  }

  Widget _buildCalculateButton(BuildContext context) {
    return FilledButton(
      onPressed: _calculateResidency,
      style: FilledButton.styleFrom(
        padding: const EdgeInsets.symmetric(vertical: 16),
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(12),
        ),
      ),
      child: const Text('Рассчитать резидентство', style: TextStyle(fontSize: 16)),
    );
  }

  Widget _buildResultsCard(BuildContext context) {
    final residencyCountries =
        _results.entries.where((e) => e.value.isResident).toList();
    final nonResidencyCountries =
        _results.entries.where((e) => !e.value.isResident).toList();

    return Card(
      child: Padding(
        padding: const EdgeInsets.all(20),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              'Результаты',
              style: Theme.of(context).textTheme.titleLarge?.copyWith(
                    fontWeight: FontWeight.bold,
                  ),
            ),
            const SizedBox(height: 20),
            if (residencyCountries.isNotEmpty) ...[
              Text(
                'Вы являетесь налоговым резидентом:',
                style: Theme.of(context).textTheme.titleMedium?.copyWith(
                      fontWeight: FontWeight.bold,
                      color: Colors.red,
                    ),
              ),
              const SizedBox(height: 12),
              ...residencyCountries.map((entry) =>
                  _buildResultItem(context, entry.key, entry.value, true)),
              const SizedBox(height: 16),
            ],
            if (nonResidencyCountries.isNotEmpty) ...[
              Text(
                'Вы НЕ являетесь налоговым резидентом:',
                style: Theme.of(context).textTheme.titleMedium?.copyWith(
                      fontWeight: FontWeight.bold,
                      color: Colors.green,
                    ),
              ),
              const SizedBox(height: 12),
              ...nonResidencyCountries.map((entry) =>
                  _buildResultItem(context, entry.key, entry.value, false)),
            ],
          ],
        ),
      ),
    );
  }

  Widget _buildResultItem(
    BuildContext context,
    Country country,
    ResidencyStatus status,
    bool isResident,
  ) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 12),
      child: Container(
        padding: const EdgeInsets.all(16),
        decoration: BoxDecoration(
          color: isResident
              ? Colors.red.withOpacity(0.1)
              : Colors.green.withOpacity(0.1),
          borderRadius: BorderRadius.circular(12),
          border: Border.all(
            color: isResident
                ? Colors.red.withOpacity(0.3)
                : Colors.green.withOpacity(0.3),
          ),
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
              ],
            ),
            const SizedBox(height: 12),
            LinearProgressIndicator(
              value: status.percentage / 100,
              backgroundColor: Colors.grey.withOpacity(0.2),
              valueColor: AlwaysStoppedAnimation<Color>(
                isResident ? Colors.red : Colors.green,
              ),
              minHeight: 8,
            ),
            const SizedBox(height: 12),
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Text(
                  '${status.days} из ${status.threshold} дней',
                  style: Theme.of(context).textTheme.bodyMedium,
                ),
                Text(
                  '${status.percentage.toStringAsFixed(1)}%',
                  style: Theme.of(context).textTheme.bodyMedium?.copyWith(
                        fontWeight: FontWeight.bold,
                      ),
                ),
              ],
            ),
            if (!isResident && status.daysToResidency > 0) ...[
              const SizedBox(height: 8),
              Text(
                'До резидентства: ${status.daysToResidency} дней',
                style: Theme.of(context).textTheme.bodySmall?.copyWith(
                      color: Colors.orange,
                      fontWeight: FontWeight.w500,
                    ),
              ),
            ],
          ],
        ),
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
                'Выберите страну',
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
                    subtitle: Text('Порог: ${country.taxResidencyDays} дней'),
                    trailing: isSelected
                        ? const Icon(Icons.check_circle, color: Colors.green)
                        : null,
                    onTap: () {
                      _addCountry(country);
                      Navigator.pop(context);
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

class ResidencyStatus {
  final int days;
  final int threshold;
  final bool isResident;
  final int daysToResidency;
  final double percentage;

  ResidencyStatus({
    required this.days,
    required this.threshold,
    required this.isResident,
    required this.daysToResidency,
    required this.percentage,
  });
}

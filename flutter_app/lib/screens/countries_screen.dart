import 'package:flutter/material.dart';
import '../data/countries_data.dart';
import '../models/country.dart';
import 'country_detail_screen.dart';

class CountriesScreen extends StatefulWidget {
  const CountriesScreen({super.key});

  @override
  State<CountriesScreen> createState() => _CountriesScreenState();
}

class _CountriesScreenState extends State<CountriesScreen> {
  String _searchQuery = '';
  String _selectedFilter = 'all';

  @override
  Widget build(BuildContext context) {
    final filteredCountries = _getFilteredCountries();

    return Scaffold(
      body: CustomScrollView(
        slivers: [
          SliverAppBar(
            title: const Text('База знаний стран'),
            floating: true,
            snap: true,
            actions: [
              PopupMenuButton<String>(
                onSelected: (value) {
                  setState(() {
                    _selectedFilter = value;
                  });
                },
                itemBuilder: (context) => [
                  const PopupMenuItem(
                    value: 'all',
                    child: Text('Все страны'),
                  ),
                  const PopupMenuItem(
                    value: 'digital_nomad',
                    child: Text('С Digital Nomad визой'),
                  ),
                  const PopupMenuItem(
                    value: 'low_tax',
                    child: Text('Низкие налоги (<15%)'),
                  ),
                  const PopupMenuItem(
                    value: 'no_crypto_tax',
                    child: Text('Без налога на крипто'),
                  ),
                ],
              ),
            ],
          ),
          SliverToBoxAdapter(
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                children: [
                  TextField(
                    decoration: InputDecoration(
                      hintText: 'Поиск страны...',
                      prefixIcon: const Icon(Icons.search),
                      border: OutlineInputBorder(
                        borderRadius: BorderRadius.circular(12),
                      ),
                      filled: true,
                    ),
                    onChanged: (value) {
                      setState(() {
                        _searchQuery = value;
                      });
                    },
                  ),
                  const SizedBox(height: 16),
                  _buildFilterChips(),
                ],
              ),
            ),
          ),
          SliverPadding(
            padding: const EdgeInsets.symmetric(horizontal: 16),
            sliver: SliverList(
              delegate: SliverChildBuilderDelegate(
                (context, index) {
                  final country = filteredCountries[index];
                  return Padding(
                    padding: const EdgeInsets.only(bottom: 12),
                    child: _buildCountryCard(context, country),
                  );
                },
                childCount: filteredCountries.length,
              ),
            ),
          ),
          const SliverToBoxAdapter(child: SizedBox(height: 16)),
        ],
      ),
    );
  }

  List<Country> _getFilteredCountries() {
    var filtered = countries;

    // Применяем фильтр
    switch (_selectedFilter) {
      case 'digital_nomad':
        filtered = getCountriesWithDigitalNomadVisa();
        break;
      case 'low_tax':
        filtered = getCountriesByTaxRate(15);
        break;
      case 'no_crypto_tax':
        filtered = getCountriesWithNoCryptoTax();
        break;
    }

    // Применяем поиск
    if (_searchQuery.isNotEmpty) {
      filtered = filtered.where((c) {
        return c.name.toLowerCase().contains(_searchQuery.toLowerCase()) ||
            c.nameRu.toLowerCase().contains(_searchQuery.toLowerCase()) ||
            c.description.toLowerCase().contains(_searchQuery.toLowerCase());
      }).toList();
    }

    return filtered;
  }

  Widget _buildFilterChips() {
    return Wrap(
      spacing: 8,
      runSpacing: 8,
      children: [
        FilterChip(
          label: const Text('Все'),
          selected: _selectedFilter == 'all',
          onSelected: (_) => setState(() => _selectedFilter = 'all'),
        ),
        FilterChip(
          label: const Text('DN виза'),
          selected: _selectedFilter == 'digital_nomad',
          onSelected: (_) =>
              setState(() => _selectedFilter = 'digital_nomad'),
        ),
        FilterChip(
          label: const Text('Низкие налоги'),
          selected: _selectedFilter == 'low_tax',
          onSelected: (_) => setState(() => _selectedFilter = 'low_tax'),
        ),
        FilterChip(
          label: const Text('Нет налога на крипто'),
          selected: _selectedFilter == 'no_crypto_tax',
          onSelected: (_) =>
              setState(() => _selectedFilter = 'no_crypto_tax'),
        ),
      ],
    );
  }

  Widget _buildCountryCard(BuildContext context, Country country) {
    return Card(
      child: InkWell(
        onTap: () {
          Navigator.push(
            context,
            MaterialPageRoute(
              builder: (context) => CountryDetailScreen(country: country),
            ),
          );
        },
        borderRadius: BorderRadius.circular(16),
        child: Padding(
          padding: const EdgeInsets.all(16),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                children: [
                  Text(
                    country.flag,
                    style: const TextStyle(fontSize: 40),
                  ),
                  const SizedBox(width: 16),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          country.nameRu,
                          style:
                              Theme.of(context).textTheme.titleLarge?.copyWith(
                                    fontWeight: FontWeight.bold,
                                  ),
                        ),
                        Text(
                          country.name,
                          style:
                              Theme.of(context).textTheme.bodyMedium?.copyWith(
                                    color: Theme.of(context)
                                        .colorScheme
                                        .onSurface
                                        .withOpacity(0.6),
                                  ),
                        ),
                      ],
                    ),
                  ),
                  Icon(
                    Icons.arrow_forward_ios,
                    size: 16,
                    color: Theme.of(context)
                        .colorScheme
                        .onSurface
                        .withOpacity(0.5),
                  ),
                ],
              ),
              const SizedBox(height: 12),
              Text(
                country.description,
                style: Theme.of(context).textTheme.bodyMedium,
                maxLines: 2,
                overflow: TextOverflow.ellipsis,
              ),
              const SizedBox(height: 12),
              Wrap(
                spacing: 8,
                runSpacing: 8,
                children: [
                  _buildInfoChip(
                    context,
                    icon: Icons.business_center,
                    label: '${country.freelanceTaxRate}% фриланс',
                    color: _getTaxColor(country.freelanceTaxRate),
                  ),
                  _buildInfoChip(
                    context,
                    icon: Icons.currency_bitcoin,
                    label:
                        '${country.cryptoTax}% крипто',
                    color: _getTaxColor(country.cryptoTax),
                  ),
                  if (country.digitalNomadVisa)
                    _buildInfoChip(
                      context,
                      icon: Icons.flight_takeoff,
                      label: 'DN виза',
                      color: Colors.blue,
                    ),
                ],
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildInfoChip(
    BuildContext context, {
    required IconData icon,
    required String label,
    required Color color,
  }) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
      decoration: BoxDecoration(
        color: color.withOpacity(0.1),
        borderRadius: BorderRadius.circular(8),
        border: Border.all(color: color.withOpacity(0.3)),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Icon(icon, size: 14, color: color),
          const SizedBox(width: 4),
          Text(
            label,
            style: TextStyle(
              fontSize: 12,
              fontWeight: FontWeight.w500,
              color: color,
            ),
          ),
        ],
      ),
    );
  }

  Color _getTaxColor(double taxRate) {
    if (taxRate == 0) return Colors.green;
    if (taxRate <= 10) return Colors.lightGreen;
    if (taxRate <= 20) return Colors.orange;
    return Colors.red;
  }
}

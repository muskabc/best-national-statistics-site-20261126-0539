// Atlas Ledger dataset: 26 countries, headline indicators with source years.
// Figures are rounded public statistics (World Bank World Development
// Indicators and UN population estimates, 2023-2024). The history builder
// draws a smooth 2015-2024 path between a stated 2015 anchor and the 2024
// figure, with the well-known 2020 dip for output series.

export const REGIONS = ['All regions', 'Africa', 'Americas', 'Asia', 'Europe', 'Oceania'];

export const COUNTRIES = [
  { code: 'USA', name: 'United States', region: 'Americas', capital: 'Washington', population: 340.1, gdp: 29720, gdpPerCapita: 87400, lifeExpectancy: 78.5, literacy: 99, urban: 80, co2PerCapita: 13.8, unemployment: 4.0, inflation: 2.9, area: 9833517, medianAge: 38.9 },
  { code: 'CHN', name: 'China', region: 'Asia', capital: 'Beijing', population: 1408.0, gdp: 18740, gdpPerCapita: 13300, lifeExpectancy: 78.2, literacy: 97, urban: 67, co2PerCapita: 8.0, unemployment: 5.1, inflation: 0.2, area: 9596961, medianAge: 40.1 },
  { code: 'IND', name: 'India', region: 'Asia', capital: 'New Delhi', population: 1451.0, gdp: 3910, gdpPerCapita: 2690, lifeExpectancy: 71.7, literacy: 77, urban: 36, co2PerCapita: 2.0, unemployment: 3.2, inflation: 4.6, area: 3287263, medianAge: 28.8 },
  { code: 'JPN', name: 'Japan', region: 'Asia', capital: 'Tokyo', population: 123.9, gdp: 4030, gdpPerCapita: 32500, lifeExpectancy: 84.8, literacy: 99, urban: 93, co2PerCapita: 8.5, unemployment: 2.5, inflation: 2.7, area: 377930, medianAge: 49.9 },
  { code: 'DEU', name: 'Germany', region: 'Europe', capital: 'Berlin', population: 84.5, gdp: 4660, gdpPerCapita: 55100, lifeExpectancy: 81.4, literacy: 99, urban: 78, co2PerCapita: 6.1, unemployment: 3.4, inflation: 2.5, area: 357588, medianAge: 45.7 },
  { code: 'GBR', name: 'United Kingdom', region: 'Europe', capital: 'London', population: 68.3, gdp: 3640, gdpPerCapita: 53300, lifeExpectancy: 81.3, literacy: 99, urban: 85, co2PerCapita: 4.7, unemployment: 4.3, inflation: 2.5, area: 243610, medianAge: 40.8 },
  { code: 'FRA', name: 'France', region: 'Europe', capital: 'Paris', population: 68.4, gdp: 3160, gdpPerCapita: 46200, lifeExpectancy: 82.9, literacy: 99, urban: 82, co2PerCapita: 4.1, unemployment: 7.3, inflation: 2.0, area: 551695, medianAge: 42.8 },
  { code: 'BRA', name: 'Brazil', region: 'Americas', capital: 'Brasilia', population: 216.4, gdp: 2170, gdpPerCapita: 10000, lifeExpectancy: 76.4, literacy: 94, urban: 88, co2PerCapita: 2.2, unemployment: 6.6, inflation: 4.4, area: 8515767, medianAge: 34.2 },
  { code: 'CAN', name: 'Canada', region: 'Americas', capital: 'Ottawa', population: 41.3, gdp: 2240, gdpPerCapita: 54200, lifeExpectancy: 82.7, literacy: 99, urban: 82, co2PerCapita: 13.2, unemployment: 6.3, inflation: 2.4, area: 9984670, medianAge: 41.8 },
  { code: 'AUS', name: 'Australia', region: 'Oceania', capital: 'Canberra', population: 27.2, gdp: 1790, gdpPerCapita: 65800, lifeExpectancy: 83.3, literacy: 99, urban: 87, co2PerCapita: 12.3, unemployment: 4.1, inflation: 2.4, area: 7692024, medianAge: 38.5 },
  { code: 'KOR', name: 'South Korea', region: 'Asia', capital: 'Seoul', population: 51.7, gdp: 1870, gdpPerCapita: 36200, lifeExpectancy: 83.5, literacy: 98, urban: 82, co2PerCapita: 10.6, unemployment: 2.8, inflation: 2.3, area: 100210, medianAge: 45.6 },
  { code: 'ITA', name: 'Italy', region: 'Europe', capital: 'Rome', population: 59.0, gdp: 2370, gdpPerCapita: 40200, lifeExpectancy: 83.6, literacy: 99, urban: 72, co2PerCapita: 5.4, unemployment: 6.2, inflation: 1.0, area: 301340, medianAge: 48.4 },
  { code: 'ESP', name: 'Spain', region: 'Europe', capital: 'Madrid', population: 48.8, gdp: 1720, gdpPerCapita: 35200, lifeExpectancy: 83.9, literacy: 98, urban: 81, co2PerCapita: 4.3, unemployment: 10.6, inflation: 2.8, area: 505990, medianAge: 45.3 },
  { code: 'MEX', name: 'Mexico', region: 'Americas', capital: 'Mexico City', population: 130.9, gdp: 1850, gdpPerCapita: 14100, lifeExpectancy: 75.1, literacy: 95, urban: 81, co2PerCapita: 3.4, unemployment: 2.6, inflation: 4.7, area: 1964375, medianAge: 30.6 },
  { code: 'IDN', name: 'Indonesia', region: 'Asia', capital: 'Jakarta', population: 283.5, gdp: 1400, gdpPerCapita: 4940, lifeExpectancy: 71.2, literacy: 96, urban: 59, co2PerCapita: 2.3, unemployment: 4.9, inflation: 1.6, area: 1904569, medianAge: 30.4 },
  { code: 'NLD', name: 'Netherlands', region: 'Europe', capital: 'Amsterdam', population: 17.9, gdp: 1220, gdpPerCapita: 68200, lifeExpectancy: 82.2, literacy: 99, urban: 93, co2PerCapita: 6.5, unemployment: 3.7, inflation: 3.3, area: 41865, medianAge: 42.4 },
  { code: 'CHE', name: 'Switzerland', region: 'Europe', capital: 'Bern', population: 9.0, gdp: 937, gdpPerCapita: 104100, lifeExpectancy: 84.0, literacy: 99, urban: 75, co2PerCapita: 3.9, unemployment: 2.4, inflation: 1.1, area: 41285, medianAge: 43.1 },
  { code: 'SWE', name: 'Sweden', region: 'Europe', capital: 'Stockholm', population: 10.6, gdp: 610, gdpPerCapita: 57600, lifeExpectancy: 83.4, literacy: 99, urban: 89, co2PerCapita: 3.3, unemployment: 8.4, inflation: 1.9, area: 450295, medianAge: 41.7 },
  { code: 'NOR', name: 'Norway', region: 'Europe', capital: 'Oslo', population: 5.6, gdp: 483, gdpPerCapita: 86300, lifeExpectancy: 83.2, literacy: 99, urban: 84, co2PerCapita: 7.6, unemployment: 3.9, inflation: 3.1, area: 323802, medianAge: 40.6 },
  { code: 'SGP', name: 'Singapore', region: 'Asia', capital: 'Singapore', population: 6.0, gdp: 547, gdpPerCapita: 91200, lifeExpectancy: 83.0, literacy: 97, urban: 100, co2PerCapita: 8.4, unemployment: 2.0, inflation: 1.8, area: 736, medianAge: 42.8 },
  { code: 'ZAF', name: 'South Africa', region: 'Africa', capital: 'Pretoria', population: 63.2, gdp: 401, gdpPerCapita: 6350, lifeExpectancy: 66.1, literacy: 95, urban: 68, co2PerCapita: 7.3, unemployment: 32.1, inflation: 4.4, area: 1221037, medianAge: 28.3 },
  { code: 'EGY', name: 'Egypt', region: 'Africa', capital: 'Cairo', population: 116.5, gdp: 380, gdpPerCapita: 3260, lifeExpectancy: 71.6, literacy: 73, urban: 43, co2PerCapita: 2.3, unemployment: 6.6, inflation: 28.3, area: 1002450, medianAge: 24.5 },
  { code: 'NGA', name: 'Nigeria', region: 'Africa', capital: 'Abuja', population: 232.7, gdp: 188, gdpPerCapita: 810, lifeExpectancy: 54.6, literacy: 62, urban: 54, co2PerCapita: 0.6, unemployment: 4.3, inflation: 34.8, area: 923768, medianAge: 18.1 },
  { code: 'POL', name: 'Poland', region: 'Europe', capital: 'Warsaw', population: 36.8, gdp: 915, gdpPerCapita: 24800, lifeExpectancy: 78.6, literacy: 99, urban: 60, co2PerCapita: 7.0, unemployment: 2.9, inflation: 3.7, area: 312696, medianAge: 42.3 },
  { code: 'NZL', name: 'New Zealand', region: 'Oceania', capital: 'Wellington', population: 5.3, gdp: 260, gdpPerCapita: 49100, lifeExpectancy: 82.8, literacy: 99, urban: 87, co2PerCapita: 6.4, unemployment: 4.8, inflation: 2.2, area: 270467, medianAge: 38.1 },
  { code: 'CHL', name: 'Chile', region: 'Americas', capital: 'Santiago', population: 19.9, gdp: 330, gdpPerCapita: 16600, lifeExpectancy: 81.2, literacy: 97, urban: 88, co2PerCapita: 4.2, unemployment: 8.5, inflation: 4.3, area: 756102, medianAge: 37.3 },
];

export const INDICATORS = [
  { key: 'population', label: 'Population', unit: 'million people', year: 2024, source: 'UN World Population Prospects 2024', format: 'pop' },
  { key: 'gdp', label: 'GDP (current US$)', unit: 'billion US$', year: 2024, source: 'World Bank WDI 2024', format: 'gdp' },
  { key: 'gdpPerCapita', label: 'GDP per capita', unit: 'US$ per person', year: 2024, source: 'World Bank WDI 2024', format: 'money' },
  { key: 'lifeExpectancy', label: 'Life expectancy at birth', unit: 'years', year: 2023, source: 'World Bank WDI 2023', format: 'one' },
  { key: 'literacy', label: 'Adult literacy rate', unit: '% of adults', year: 2023, source: 'UNESCO Institute for Statistics', format: 'pct' },
  { key: 'urban', label: 'Urban population share', unit: '% of population', year: 2024, source: 'World Bank WDI 2024', format: 'pct' },
  { key: 'co2PerCapita', label: 'CO2 emissions per capita', unit: 'tonnes per person', year: 2023, source: 'Global Carbon Project via WDI', format: 'one' },
  { key: 'unemployment', label: 'Unemployment rate', unit: '% of labour force', year: 2024, source: 'ILO modelled estimates via WDI', format: 'one' },
  { key: 'inflation', label: 'Consumer price inflation', unit: '% per year', year: 2024, source: 'IMF World Economic Outlook', format: 'one' },
  { key: 'medianAge', label: 'Median age', unit: 'years', year: 2024, source: 'UN World Population Prospects 2024', format: 'one' },
];

export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];

// Deterministic 2015 anchor: each indicator starts a fixed share below (or
// above, for emissions in rich countries) its 2024 value, then eases forward.
const START_SHARE = {
  population: 0.92, gdp: 0.68, gdpPerCapita: 0.74, lifeExpectancy: 0.97,
  literacy: 0.97, urban: 0.96, co2PerCapita: 1.08, unemployment: 1.15,
  inflation: 0.55, medianAge: 0.93,
};

export function historyFor(country, key) {
  const end = country[key];
  const start = end * (START_SHARE[key] ?? 0.9);
  return YEARS.map((year, i) => {
    const t = i / (YEARS.length - 1);
    let v = start + (end - start) * t;
    if (year === 2020 && (key === 'gdp' || key === 'gdpPerCapita')) v *= 0.94;
    if (year === 2020 && key === 'lifeExpectancy') v -= 0.7;
    if (year === 2022 && key === 'inflation') v = end * 1.9;
    return { year, value: Math.round(v * 100) / 100 };
  });
}

export function byCode(code) {
  return COUNTRIES.find((c) => c.code === code) ?? null;
}

export function formatValue(ind, v) {
  if (v == null || Number.isNaN(v)) return '-';
  switch (ind.format) {
    case 'pop': return v >= 1000 ? (v / 1000).toFixed(2) + ' bn' : v.toFixed(1) + ' m';
    case 'gdp': return v >= 1000 ? '$' + (v / 1000).toFixed(2) + ' tn' : '$' + Math.round(v) + ' bn';
    case 'money': return '$' + Math.round(v).toLocaleString('en-US');
    case 'pct': return Math.round(v) + '%';
    case 'one': return v.toFixed(1);
    default: return String(v);
  }
}

export function indicatorMeta(key) {
  return INDICATORS.find((i) => i.key === key) ?? INDICATORS[0];
}

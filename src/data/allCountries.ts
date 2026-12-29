import { COUNTRIES_EUROPE, CONTINENT_COLORS, Continent, CountryEntry } from './countriesEurope';
import { COUNTRIES_ASIA } from './countriesAsia';
import { COUNTRIES_AFRICA } from './countriesAfrica';
import { COUNTRIES_AMERICAS_OCEANIA } from './countriesAmericasOceania';

export type { Continent, CountryEntry };
export { CONTINENT_COLORS };

export const ALL_COUNTRIES: CountryEntry[] = [
  ...COUNTRIES_EUROPE,
  ...COUNTRIES_ASIA,
  ...COUNTRIES_AFRICA,
  ...COUNTRIES_AMERICAS_OCEANIA
].sort((a, b) => a.name.localeCompare(b.name, 'de'));

export const CONTINENT_LIST: Continent[] = [
  'Europa',
  'Asien',
  'Afrika',
  'Nordamerika',
  'Südamerika',
  'Ozeanien'
];

export type Region =
  | "Africa"
  | "Asia"
  | "Europe"
  | "North America"
  | "South America"
  | "Oceania";

export type Country = {
  name: string;
  code: string;
  region: Region;
};

export const COUNTRIES: Country[] = [
  { name: "Algeria", code: "DZ", region: "Africa" },
  { name: "Egypt", code: "EG", region: "Africa" },
  { name: "Ethiopia", code: "ET", region: "Africa" },
  { name: "Ghana", code: "GH", region: "Africa" },
  { name: "Kenya", code: "KE", region: "Africa" },
  { name: "Madagascar", code: "MG", region: "Africa" },
  { name: "Morocco", code: "MA", region: "Africa" },
  { name: "Nigeria", code: "NG", region: "Africa" },
  { name: "Rwanda", code: "RW", region: "Africa" },
  { name: "Senegal", code: "SN", region: "Africa" },
  { name: "South Africa", code: "ZA", region: "Africa" },
  { name: "Tanzania", code: "TZ", region: "Africa" },
  { name: "Bangladesh", code: "BD", region: "Asia" },
  { name: "China", code: "CN", region: "Asia" },
  { name: "India", code: "IN", region: "Asia" },
  { name: "Indonesia", code: "ID", region: "Asia" },
  { name: "Japan", code: "JP", region: "Asia" },
  { name: "Malaysia", code: "MY", region: "Asia" },
  { name: "Mongolia", code: "MN", region: "Asia" },
  { name: "Nepal", code: "NP", region: "Asia" },
  { name: "Pakistan", code: "PK", region: "Asia" },
  { name: "Philippines", code: "PH", region: "Asia" },
  { name: "Saudi Arabia", code: "SA", region: "Asia" },
  { name: "Singapore", code: "SG", region: "Asia" },
  { name: "South Korea", code: "KR", region: "Asia" },
  { name: "Thailand", code: "TH", region: "Asia" },
  { name: "Vietnam", code: "VN", region: "Asia" },
  { name: "Austria", code: "AT", region: "Europe" },
  { name: "Belgium", code: "BE", region: "Europe" },
  { name: "Denmark", code: "DK", region: "Europe" },
  { name: "Finland", code: "FI", region: "Europe" },
  { name: "France", code: "FR", region: "Europe" },
  { name: "Germany", code: "DE", region: "Europe" },
  { name: "Greece", code: "GR", region: "Europe" },
  { name: "Ireland", code: "IE", region: "Europe" },
  { name: "Italy", code: "IT", region: "Europe" },
  { name: "Netherlands", code: "NL", region: "Europe" },
  { name: "Norway", code: "NO", region: "Europe" },
  { name: "Poland", code: "PL", region: "Europe" },
  { name: "Portugal", code: "PT", region: "Europe" },
  { name: "Spain", code: "ES", region: "Europe" },
  { name: "Sweden", code: "SE", region: "Europe" },
  { name: "Switzerland", code: "CH", region: "Europe" },
  { name: "Ukraine", code: "UA", region: "Europe" },
  { name: "United Kingdom", code: "GB", region: "Europe" },
  { name: "Canada", code: "CA", region: "North America" },
  { name: "Costa Rica", code: "CR", region: "North America" },
  { name: "Cuba", code: "CU", region: "North America" },
  {
    name: "Dominican Republic",
    code: "DO",
    region: "North America",
  },
  { name: "Jamaica", code: "JM", region: "North America" },
  { name: "Mexico", code: "MX", region: "North America" },
  { name: "Panama", code: "PA", region: "North America" },
  { name: "United States", code: "US", region: "North America" },
  { name: "Argentina", code: "AR", region: "South America" },
  { name: "Bolivia", code: "BO", region: "South America" },
  { name: "Brazil", code: "BR", region: "South America" },
  { name: "Chile", code: "CL", region: "South America" },
  { name: "Colombia", code: "CO", region: "South America" },
  { name: "Ecuador", code: "EC", region: "South America" },
  { name: "Peru", code: "PE", region: "South America" },
  { name: "Uruguay", code: "UY", region: "South America" },
  { name: "Australia", code: "AU", region: "Oceania" },
  { name: "Fiji", code: "FJ", region: "Oceania" },
  { name: "New Zealand", code: "NZ", region: "Oceania" },
  { name: "Papua New Guinea", code: "PG", region: "Oceania" },
];


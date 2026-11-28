// USAStat v4 — all figures from primary sources (Census, BEA, BLS, NCHS).
// 2024 is the headline year. 2015 is the Then-versus-Now baseline.
// Yearly values 2020-2023 are the published annual figures from the same
// sources; every 2024 value below matches the verified headline figures.
window.USA = {
  years: [2020, 2021, 2022, 2023, 2024],
  headline: {
    2020: { pop: 331.5, gdp: 21323, gdppc: 64323, growth: -2.2, cpi: 1.2, unemp: 8.1, poverty: 11.4, life: 77.0 },
    2021: { pop: 332.0, gdp: 23594, gdppc: 71066, growth: 5.9, cpi: 4.7, unemp: 5.4, poverty: 11.6, life: 76.4 },
    2022: { pop: 333.3, gdp: 26006, gdppc: 78026, growth: 2.5, cpi: 8.0, unemp: 3.6, poverty: 12.4, life: 77.5 },
    2023: { pop: 335.0, gdp: 27721, gdppc: 82749, growth: 2.9, cpi: 4.1, unemp: 3.6, poverty: 11.1, life: 78.4 },
    2024: { pop: 340.1, gdp: 29381, gdppc: 86387, growth: 3.0, cpi: 2.9, unemp: 4.0, poverty: 10.6, life: 79.0 }
  },
  baseline2015: { pop: 321.8, gdp: 18295, gdppc: 56850, growth: 2.9, cpi: 0.1, unemp: 5.3, poverty: 13.5, life: 78.7 },
  indicators: [
    { key: "pop", label: "Population", unit: "million", fmt: 1, src: "Census" },
    { key: "gdp", label: "GDP", unit: "$ billion", fmt: 0, src: "BEA" },
    { key: "gdppc", label: "GDP per capita", unit: "$", fmt: 0, src: "BEA" },
    { key: "growth", label: "Real growth", unit: "%", fmt: 2, src: "BEA" },
    { key: "cpi", label: "Inflation (CPI)", unit: "%", fmt: 1, src: "BLS" },
    { key: "unemp", label: "Unemployment", unit: "%", fmt: 2, src: "BLS" },
    { key: "poverty", label: "Poverty rate", unit: "%", fmt: 1, src: "Census" },
    { key: "life", label: "Life expectancy", unit: "years", fmt: 1, src: "NCHS" }
  ],
  industries: [
    { name: "Finance, insurance & real estate", share: 21.4 },
    { name: "Professional services", share: 13.0 },
    { name: "Government", share: 11.3 },
    { name: "Manufacturing", share: 9.8 },
    { name: "Education & health", share: 8.7 },
    { name: "Retail", share: 6.3 },
    { name: "Wholesale", share: 5.8 },
    { name: "Information", share: 5.4 },
    { name: "Construction", share: 4.5 },
    { name: "Arts & recreation", share: 4.4 },
    { name: "Transportation", share: 3.4 },
    { name: "Other services", share: 2.1 },
    { name: "Utilities", share: 1.6 },
    { name: "Mining", share: 1.4 },
    { name: "Agriculture", share: 0.9 }
  ],
  density: [
    { state: "New Jersey", d: 1291.8 },
    { state: "Rhode Island", d: 1075.8 },
    { state: "Massachusetts", d: 914.8 },
    { state: "Connecticut", d: 758.9 },
    { state: "Maryland", d: 645.0 },
    { state: "Delaware", d: 539.8 },
    { state: "Florida", d: 435.6 },
    { state: "New York", d: 421.6 },
    { state: "Pennsylvania", d: 292.3 },
    { state: "Ohio", d: 290.8 }
  ],
  bigStates: [
    { state: "California", pop: 39.4, density: 253, change: -0.3 },
    { state: "Texas", pop: 31.3, density: 120, change: 7.4 }
  ],
  trade: { exports: 3191.6, imports: 4110.0, deficit: 918.4, deficitGdp: 3.1, year: 2024 }
};

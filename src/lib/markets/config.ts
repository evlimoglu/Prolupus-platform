export type Market = {
  code: string;       // uk
  name: string;       // United Kingdom
  region: string;     // Europe
  domain?: string;    // uk.prolupus.com (optional)
  priority: string[];
};

export const MARKETS: Market[] = [
  {
    code: "uk",
    name: "United Kingdom",
    region: "Europe",
    domain: "uk.prolupus.com",
    priority: ["Public Safety", "Energy", "Security"],
  },
  {
    code: "germany",
    name: "Germany",
    region: "Europe",
    domain: "de.prolupus.com",
    priority: ["Industry", "Energy", "Critical Infrastructure"],
  },
  {
    code: "gulf",
    name: "Gulf Region",
    region: "Middle East",
    domain: "gulf.prolupus.com",
    priority: ["Security", "Oil & Gas", "Government"],
  },
  {
    code: "usa",
    name: "United States",
    region: "North America",
    domain: "us.prolupus.com",
    priority: ["Public Safety", "Dispatch", "Multi-site"],
  },
];

export interface Metric {
  id: string;
  label: string;
  value: number;
  suffix: string;
  prefix?: string;
  decimals?: number;
}

export const metrics: Metric[] = [
  { id: "api-requests", label: "API Requests", value: 10, suffix: "M+", prefix: "", decimals: 0 },
  { id: "projects", label: "Projects Completed", value: 50, suffix: "+", decimals: 0 },
  { id: "uptime", label: "Uptime", value: 99.9, suffix: "%", decimals: 1 },
  { id: "dashboards", label: "Dashboards Built", value: 35, suffix: "+", decimals: 0 },
  { id: "experience", label: "Years Experience", value: 8, suffix: "+", decimals: 0 },
  { id: "performance", label: "Performance Score", value: 98, suffix: "/100", decimals: 0 },
];

export interface MetricStat {
  label: string;
  value: number;
  suffix: string;
  description: string;
}

export const metrics: MetricStat[] = [
  {
    label: "Verified Companies",
    value: 756757,
    suffix: "+",
    description: "US and European private companies verified by our team."
  },
  {
    label: "Monitored Markets",
    value: 86,
    suffix: "",
    description: "Distinct market segments mapped with historical firmographic trends."
  },
  {
    label: "Active Sectors",
    value: 16,
    suffix: "",
    description: "Core industry classifications covered under standard schemas."
  },
  {
    label: "Revenue Bands",
    value: 5,
    suffix: "",
    description: "Granular ranges mapping from early-stage to upper-middle-market."
  },
  {
    label: "Ownership Classes",
    value: 11,
    suffix: "",
    description: "Includes PE-backed, venture-backed, closely-held, and subsidiaries."
  }
];

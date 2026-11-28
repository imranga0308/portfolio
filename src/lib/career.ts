const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function inclusiveMonths(y1: number, m1: number, y2: number, m2: number) {
  return (y2 - y1) * 12 + (m2 - m1) + 1;
}

export type CareerSegment = {
  name: string;
  dates: string;
  detail: string;
  months: number;
  outlined: boolean;
  narrow: boolean;
  markers?: string[];
};

export function careerSegments(now = new Date()) {
  const year = now.getUTCFullYear();
  const month = now.getUTCMonth() + 1;
  const raw = [
    {
      name: "Safe Power Consultants",
      dates: "December 2020 to March 2022",
      detail: "Before Java",
      months: inclusiveMonths(2020, 12, 2022, 3),
      outlined: true,
      markers: [
        "[CONFIRM: say \"power systems\"? LinkedIn only says pre-Java career and an electrical and electronics background.]",
      ],
    },
    {
      name: "entomo",
      dates: "April 2022 to May 2025",
      detail: "Product Engineer, then Software Engineer, then Senior Software Engineer",
      months: inclusiveMonths(2022, 4, 2025, 5),
      outlined: false,
    },
    {
      name: "Accutive FinTech",
      dates: `June 2025 to now`,
      detail: "Software Engineer",
      months: inclusiveMonths(2025, 6, year, month),
      outlined: false,
    },
  ];
  const total = raw.reduce((sum, item) => sum + item.months, 0);
  return {
    built: `${MONTHS[month - 1]} ${year}`,
    columns: raw
      .map((item) => {
        const narrow = item.months / total < 0.04;
        return narrow ? `minmax(24px, ${item.months}fr)` : `${item.months}fr`;
      })
      .join(" "),
    segments: raw.map((item) => ({
      ...item,
      narrow: item.months / total < 0.04,
    })) satisfies CareerSegment[],
  };
}

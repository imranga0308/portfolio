export type PriceRow = {
  option: string;
  price: string;
  delivery: string;
  includes: string;
  offerName: string;
  amount: string;
  currency: "USD" | "INR";
  href?: string;
  markers?: string[];
};

export const upgradeRows: PriceRow[] = [
  {
    option: "Audit",
    price: "$500",
    delivery: "7 days",
    includes:
      "A written list of breaking changes for one service, up to three modules, with a day-by-day plan and a fixed price for the upgrade. No production code changes.",
    offerName: "Audit (7 days)",
    amount: "500",
    currency: "USD",
  },
  {
    option: "Small upgrade",
    price: "$1,800",
    delivery: "18 days",
    includes: "The audit, plus the upgrade of one scoped module, checked against your tests.",
    offerName: "Small upgrade (18 days)",
    amount: "1800",
    currency: "USD",
  },
  {
    option: "Multi-module upgrade",
    price: "$3,800",
    delivery: "28 days",
    includes: "A larger upgrade across several modules, with a written report.",
    offerName: "Multi-module upgrade (28 days)",
    amount: "3800",
    currency: "USD",
  },
];

export const sqlRows: PriceRow[] = [
  {
    option: "Query review",
    price: "$450",
    delivery: "5 days",
    includes: "Written findings on up to five slow queries or endpoints, with the order I'd fix them in.",
    offerName: "Query review (5 days)",
    amount: "450",
    currency: "USD",
  },
  {
    option: "Tuning sprint",
    price: "$1,200",
    delivery: "10 days",
    includes: "The fixes on up to five queries or endpoints, with before and after timings on realistic data.",
    offerName: "Tuning sprint (10 days)",
    amount: "1200",
    currency: "USD",
  },
  {
    option: "App and database pass",
    price: "$2,200",
    delivery: "14 days",
    includes: "The sprint, plus a wider pass over the application and the database.",
    offerName: "App and database pass (14 days)",
    amount: "2200",
    currency: "USD",
  },
];

export const agentRows: PriceRow[] = [
  {
    option: "Thin prototype",
    price: "$700",
    delivery: "10 days",
    includes: "A running agent with one or two tools, a design note and a README.",
    offerName: "Thin prototype (10 days)",
    amount: "700",
    currency: "USD",
  },
  {
    option: "RAG or workflow agent",
    price: "$1,600",
    delivery: "14 days",
    includes: "An agent over your documents, or a workflow agent with two or three tools, with example runs.",
    offerName: "RAG or workflow agent (14 days)",
    amount: "1600",
    currency: "USD",
  },
  {
    option: "Prototype with run history and tracing",
    price: "$2,800",
    delivery: "21 days",
    includes: "The above, plus run history, a simple auth hook, tracing, and one integration with your API.",
    offerName: "Prototype with run history and tracing (21 days)",
    amount: "2800",
    currency: "USD",
  },
];

export const websiteRows: PriceRow[] = [
  {
    option: "Starter",
    price: "₹40,000 ($900)",
    delivery: "18 days",
    includes:
      "Five pages, responsive design, an enquiry form or button, on-page SEO, and a short walk-through of how to edit your own pages.",
    offerName: "Starter (18 days)",
    amount: "40000",
    currency: "INR",
    markers: ["[CONFIRM: form or button, see the contact page]"],
  },
  {
    option: "Standard",
    price: "₹80,000 ($1,800)",
    delivery: "24 days",
    includes: "Up to eight pages, a more custom design, a blog index, social share images, and a handover call.",
    offerName: "Standard (24 days)",
    amount: "80000",
    currency: "INR",
  },
  {
    option: "Advanced",
    price: "₹1,25,000 ($3,200)",
    delivery: "35 days",
    includes: "Up to twelve pages, including two or three guide pages written to be found in search.",
    offerName: "Advanced (35 days)",
    amount: "125000",
    currency: "INR",
  },
];

export const careRows: PriceRow[] = [
  {
    option: "Care",
    price: "₹5,000 ($150)",
    delivery: "About 3",
    includes: "Updates, backup and uptime checks, up to three small content edits, and a short note at month end.",
    offerName: "Care (about 3 hours a month)",
    amount: "5000",
    currency: "INR",
  },
  {
    option: "Care and on-page SEO",
    price: "₹15,000 ($400)",
    delivery: "About 6",
    includes:
      "Care, plus a Search Console and Analytics review, fixes for index issues, title and description refresh on up to five pages, and a one-page report.",
    offerName: "Care and on-page SEO (about 6 hours a month)",
    amount: "15000",
    currency: "INR",
  },
  {
    option: "Care, SEO and content",
    price: "₹30,000 ($750)",
    delivery: "About 10",
    includes: "The above, plus two short content updates a month.",
    offerName: "Care, SEO and content (about 10 hours a month)",
    amount: "30000",
    currency: "INR",
    markers: ["[CONFIRM: show this top tier only after the first care report exists]"],
  },
];

export const G1 = "[CONFIRM G1 on every page in this section: Ranga has checked offer letters for moonlighting and IP clauses.]";

export const inrCard = "[NEED: INR price card]";

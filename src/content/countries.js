/**
 * Country registry. To add a country, add an entry here.
 * Pages, navigation and filters read from this list.
 *
 * Partners: `website` and `contact` are links (a web address, or "mailto:…" / "tel:…").
 * Leave them as "" until the real link is known; the site shows "[Link to be added]".
 *
 * Dashboard: set `dashboard.embedUrl` to the dashboard's embed address to show it on
 * the country page. While it is "", a placeholder is shown instead.
 */

export const countries = [
  {
    slug: "pakistan",
    name: "Pakistan",
    nativeName: "پاکستان",
    language: "ur",
    languageName: "اردو",
    summary: "Community-based centres across Karachi, Lahore and Faisalabad.",
    context:
      "Pakistan's garment and textile sector employs millions of workers, many without written contracts, union representation or access to social security. Beyond the Gate was built and tested here, with trained labour monitors working from community-based Worker Centres to help workers understand their rights, document concerns and reach remedy.",
    centresHeading: "22 Worker Centres",
    centresSummary:
      "Worker Centres in garment and textile hubs across Karachi, Lahore and Faisalabad.",
    regions: ["Karachi", "Lahore", "Faisalabad"],
    partners: [
      {
        name: "PILER",
        description: "Pakistan Institute of Labour Education and Research.",
        website: "",
        contact: "",
      },
      { name: "LEF", description: "Labour Education Foundation.", website: "", contact: "" },
      { name: "NTUF", description: "National Trade Union Federation.", website: "", contact: "" },
      {
        name: "HBWWF",
        description: "Home-Based Women Workers Federation.",
        website: "",
        contact: "",
      },
    ],
    remedyPathways: [
      {
        name: "Workplace grievance mechanisms",
        description:
          "Raising the issue directly with the employer, with support from the labour monitor.",
      },
      {
        name: "Labour departments and inspection",
        description: "Referral to provincial labour departments in Sindh and Punjab.",
      },
      {
        name: "Labour courts and legal aid",
        description: "Legal support to bring claims before labour courts where needed.",
      },
      {
        name: "Social security and EOBI",
        description: "Help registering with and claiming from social security institutions.",
      },
    ],
    figures: [
      { value: "22", label: "Worker Centres in Karachi, Lahore and Faisalabad" },
      { value: "7,517", label: "Complaints recorded" },
      { value: "16,414", label: "Alleged labour rights violations documented" },
    ],
    figuresAsOf: "30 June 2026",
    dashboard: {
      title: "MyVox data dashboard",
      // Power BI "Publish to web" link (public, no sign-in needed).
      embedUrl:
        "https://app.powerbi.com/view?r=eyJrIjoiNDU5ZmExMmQtODQzYy00ZTliLTgyMDQtM2QxNWQ1MjQyY2Y1IiwidCI6IjRhY2FkYWNiLTJmZTMtNGQ2Yy1iYmRhLWFmM2I3MTAzYTA1NCIsImMiOjl9",
    },
  },
  {
    slug: "cambodia",
    name: "Cambodia",
    nativeName: "កម្ពុជា",
    language: "km",
    languageName: "ខ្មែរ",
    summary: "Worker Centres in Phnom Penh, Kandal and Kampong Speu.",
    context:
      "Cambodia's garment, footwear and travel goods sector is one of the country's largest employers, with a workforce made up largely of women. Beyond the Gate is being adapted to Cambodia's laws and remedy mechanisms with local unions, building on the model proven in Pakistan.",
    centresHeading: "Worker Centres",
    centresSummary: "Worker Centres run with local unions in three garment-producing areas.",
    regions: ["Phnom Penh", "Kandal", "Kampong Speu"],
    partners: [
      {
        name: "C.CAWDU",
        description: "Coalition of Cambodian Apparel Workers Democratic Union.",
        website: "",
        contact: "",
      },
      {
        name: "CATU",
        description: "Cambodian Alliance of Trade Unions.",
        website: "",
        contact: "",
      },
    ],
    remedyPathways: [
      {
        name: "Factory grievance mechanisms",
        description: "Raising concerns through the factory's own grievance process, with support.",
      },
      {
        name: "Ministry of Labour conciliation",
        description:
          "Conciliation of disputes through the Ministry of Labour and Vocational Training.",
      },
      {
        name: "The Arbitration Council",
        description: "Independent arbitration of collective labour disputes.",
      },
      {
        name: "Better Factories Cambodia",
        description: "Engagement with the ILO/IFC programme monitoring factory conditions.",
      },
    ],
  },
];

export function getCountry(slug) {
  return countries.find((c) => c.slug === slug);
}

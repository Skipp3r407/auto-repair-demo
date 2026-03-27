export type CityDef = {
  slug: string;
  name: string;
  county: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  /** Highlight card in “where we serve” grids (shop location). */
  isShop?: boolean;
};

export const cities: CityDef[] = [
  {
    slug: "orlando",
    name: "Orlando",
    isShop: true,
    county: "Orange County, FL",
    metaTitle: "Auto Repair Orlando FL | Mechanic | Vocks Auto Repair",
    metaDescription:
      "Local auto repair in Orlando—brakes, oil changes, diagnostics, A/C, and more. Call Vocks Auto Repair on Commerce Dr for honest estimates and quality work.",
    intro:
      "Orlando drivers count on Vocks Auto Repair for straightforward service, clear communication, and repairs that hold up in Central Florida heat and daily traffic.",
  },
  {
    slug: "conway",
    name: "Conway",
    county: "Orange County, FL",
    metaTitle: "Auto Repair Near Conway FL | Vocks Auto Repair Orlando",
    metaDescription:
      "Serving Conway and surrounding Orlando neighborhoods with trusted automotive repair and maintenance. Schedule service at Vocks Auto Repair.",
    intro:
      "Conway-area residents get the same careful diagnostics and fair pricing—convenient to home, work, and the 408 corridor.",
  },
  {
    slug: "winter-park",
    name: "Winter Park",
    county: "Orange County, FL",
    metaTitle: "Auto Repair Winter Park FL | Vocks Auto Repair Orlando",
    metaDescription:
      "Reliable auto repair for Winter Park and nearby Orlando neighborhoods. Brakes, A/C, diagnostics, and more at Vocks Auto Repair.",
    intro:
      "Short drive from Winter Park to our Commerce Dr shop—same-day openings when available and clear estimates before work begins.",
  },
  {
    slug: "kissimmee",
    name: "Kissimmee",
    county: "Osceola County, FL",
    metaTitle: "Auto Repair Near Kissimmee FL | Vocks Auto Repair",
    metaDescription:
      "Central Florida drivers from Kissimmee trust Vocks Auto Repair for honest diagnostics and quality repairs. Call to schedule.",
    intro:
      "Serving Kissimmee-area commuters who want a shop that explains findings and stands behind the repair.",
  },
  {
    slug: "belle-isle",
    name: "Belle Isle",
    county: "Orange County, FL",
    metaTitle: "Auto Repair Belle Isle FL | Mechanic | Vocks Auto Repair",
    metaDescription:
      "Auto repair and maintenance for Belle Isle and greater Orlando. Schedule service at Vocks Auto Repair on Commerce Dr.",
    intro:
      "Belle Isle drivers get straightforward service and parts that match Florida driving conditions.",
  },
  {
    slug: "winter-garden",
    name: "Winter Garden",
    county: "Orange County, FL",
    metaTitle: "Auto Repair Winter Garden FL | Vocks Auto Repair Orlando",
    metaDescription:
      "Professional mechanic services for Winter Garden and west Orange County. Oil changes, brakes, engine work, and more.",
    intro:
      "West Orange commuters rely on us for thorough inspections and repairs that keep daily miles trouble-free.",
  },
];

export function getCityBySlug(slug: string): CityDef | undefined {
  return cities.find((c) => c.slug === slug);
}

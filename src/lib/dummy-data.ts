// Fictieve content voor de demo in FC Twente-branding. Alle cijfers, namen en
// orders zijn verzonnen en hebben geen relatie met de echte club.

export const BADGES = { openOrders: 12 };

export const KPIS = [
  { key: "tickets", title: "Ticketverkoop", sub: "Volgende thuiswedstrijd", value: "27.840", delta: "+4,1%", tone: "up" as const, trend: [18, 19, 21, 20, 23, 25, 27.8], footer: "Naar ticketing", href: "/sales" },
  { key: "seizoenkaarten", title: "Seizoenkaarten", sub: "Seizoen 2026/27", value: "24.115", delta: "+2,3%", tone: "up" as const, trend: [21, 21.6, 22.4, 23, 23.5, 23.9, 24.1], footer: "Doelstellingen", href: "/doelstellingen" },
  { key: "fanshop", title: "Fanshop-omzet", sub: "Deze maand", value: "€ 96.400", delta: "+11,8%", tone: "up" as const, trend: [61, 70, 66, 78, 74, 88, 96.4], footer: "Fanshop-orders", href: "/orders" },
  { key: "bezetting", title: "Bezettingsgraad", sub: "De Grolsch Veste, gemiddeld", value: "97,2%", delta: "-0,4%", tone: "down" as const, trend: [97.9, 98.1, 97.6, 97.8, 97.4, 97.6, 97.2] },
];

export const WEEKLY = [
  { week: "W28", value: 31 },
  { week: "W29", value: 34 },
  { week: "W30", value: 38 },
  { week: "W31", value: 52 },
  { week: "W32", value: 61 },
  { week: "W33", value: 47 },
  { week: "W34", value: 44 },
  { week: "W35", value: 49 },
  { week: "W36", value: 56 },
];

export type OrderStatus = "open" | "verzonden" | "wacht";
export const KANALEN = ["Webshop", "Stadionwinkel", "Zakelijk"] as const;
export type Order = {
  id: string;
  klant: string;
  bedrag: number;
  status: OrderStatus;
  kanaal: (typeof KANALEN)[number];
  /** Aantal dagen geleden, zodat de demo nooit veroudert. */
  dagen: number;
};
export const ORDERS: Order[] = [
  { id: "#48210", klant: "J. ter Haar", bedrag: 89.95, status: "open", kanaal: "Webshop", dagen: 0 },
  { id: "#48209", klant: "Supportersclub Hengelo", bedrag: 1240, status: "wacht", kanaal: "Zakelijk", dagen: 0 },
  { id: "#48208", klant: "M. Nijhuis", bedrag: 124.9, status: "verzonden", kanaal: "Webshop", dagen: 1 },
  { id: "#48207", klant: "B. Oude Elberink", bedrag: 64.95, status: "open", kanaal: "Stadionwinkel", dagen: 1 },
  { id: "#48206", klant: "S. Wolbers", bedrag: 39.95, status: "verzonden", kanaal: "Webshop", dagen: 3 },
  { id: "#48205", klant: "Basisschool De Esch", bedrag: 2180, status: "wacht", kanaal: "Zakelijk", dagen: 4 },
  { id: "#48204", klant: "L. Scholten", bedrag: 99.9, status: "verzonden", kanaal: "Webshop", dagen: 6 },
  { id: "#48203", klant: "R. Kamphuis", bedrag: 149.85, status: "open", kanaal: "Webshop", dagen: 9 },
  { id: "#48202", klant: "Bakkerij Ter Steege", bedrag: 675, status: "verzonden", kanaal: "Zakelijk", dagen: 14 },
  { id: "#48201", klant: "A. Lansink", bedrag: 24.95, status: "verzonden", kanaal: "Stadionwinkel", dagen: 21 },
  { id: "#48200", klant: "E. Morsink", bedrag: 74.9, status: "verzonden", kanaal: "Webshop", dagen: 38 },
  { id: "#48199", klant: "Camping Het Lutterzand", bedrag: 890, status: "verzonden", kanaal: "Zakelijk", dagen: 62 },
];

export const euro = (n: number) => new Intl.NumberFormat("nl-NL", { style: "currency", currency: "EUR" }).format(n);
export const orderDatum = (o: Order) => (o.dagen === 0 ? "Vandaag" : o.dagen === 1 ? "Gisteren" : `${o.dagen} dagen geleden`);

export const STATUS_STYLE: Record<OrderStatus, { label: string; className: string }> = {
  open: { label: "Open", className: "bg-blue-50 text-blue-700" },
  wacht: { label: "Wacht op betaling", className: "bg-amber-50 text-amber-700" },
  verzonden: { label: "Verzonden", className: "bg-emerald-50 text-emerald-700" },
};

export const GOALS: { title: string; owner: string; current: number; target: number; unit: string; invert?: boolean }[] = [
  { title: "Seizoenkaarten 2026/27", owner: "Ticketing", current: 24115, target: 25000, unit: "" },
  { title: "Fanshop-omzet Q3", owner: "Commercie", current: 412, target: 500, unit: "k€" },
  { title: "Bezettingsgraad", owner: "Operations", current: 97.2, target: 98, unit: "%" },
  { title: "Supporters-NPS", owner: "Fanzaken", current: 71, target: 75, unit: "" },
];

export const USERS = [
  { naam: "Sanne Bos", email: "sanne@voorbeeld.nl", rol: "Beheerder", actief: "2 min geleden" },
  { naam: "Tom Wesselink", email: "tom@voorbeeld.nl", rol: "Ticketing", actief: "1 uur geleden" },
  { naam: "Femke Kuipers", email: "femke@voorbeeld.nl", rol: "Commercie", actief: "Gisteren" },
  { naam: "Daan Mulder", email: "daan@voorbeeld.nl", rol: "Alleen lezen", actief: "3 dagen geleden" },
];

// Volgende thuiswedstrijd en een mini-stand. Fictief; clubnamen zijn echt,
// de cijfers niet.
export const MATCH = {
  home: "FC Twente",
  away: "PSV",
  when: "zo 14 sep · 14:30",
  venue: "De Grolsch Veste",
  sold: 27840,
  capacity: 30205,
};

export const STANDINGS: { club: string; played: number; gd: number; points: number }[] = [
  { club: "FC Twente", played: 4, gd: 7, points: 10 },
  { club: "PSV", played: 4, gd: 9, points: 10 },
  { club: "Feyenoord", played: 4, gd: 5, points: 9 },
  { club: "AZ", played: 4, gd: 3, points: 7 },
  { club: "Ajax", played: 4, gd: 2, points: 7 },
];

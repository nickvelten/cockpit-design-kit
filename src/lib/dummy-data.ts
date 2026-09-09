// Fictieve content voor de demo in FC Twente-branding. Alle cijfers, namen en
// orders zijn verzonnen en hebben geen relatie met de echte club.

export const BADGES = { openOrders: 12 };

export const KPIS = [
  { key: "tickets", title: "Ticketverkoop", sub: "Volgende thuiswedstrijd", value: "27.840", delta: "+4,1%", tone: "up" as const, footer: "Naar ticketing", href: "/sales" },
  { key: "seizoenkaarten", title: "Seizoenkaarten", sub: "Seizoen 2026/27", value: "24.115", delta: "+2,3%", tone: "up" as const, footer: "Doelstellingen", href: "/doelstellingen" },
  { key: "fanshop", title: "Fanshop-omzet", sub: "Deze maand", value: "€ 96.400", delta: "+11,8%", tone: "up" as const, footer: "Fanshop-orders", href: "/orders" },
  { key: "bezetting", title: "Bezettingsgraad", sub: "De Grolsch Veste, gemiddeld", value: "97,2%", delta: "-0,4%", tone: "down" as const },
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
export const ORDERS: { id: string; klant: string; bedrag: string; status: OrderStatus; datum: string }[] = [
  { id: "#48210", klant: "J. ter Haar", bedrag: "€ 89,95", status: "open", datum: "Vandaag 09:12" },
  { id: "#48209", klant: "Supportersclub Hengelo", bedrag: "€ 1.240,00", status: "wacht", datum: "Vandaag 08:47" },
  { id: "#48208", klant: "M. Nijhuis", bedrag: "€ 124,90", status: "verzonden", datum: "Gisteren" },
  { id: "#48207", klant: "B. Oude Elberink", bedrag: "€ 64,95", status: "open", datum: "Gisteren" },
  { id: "#48206", klant: "S. Wolbers", bedrag: "€ 39,95", status: "verzonden", datum: "4 sep" },
  { id: "#48205", klant: "Basisschool De Esch", bedrag: "€ 2.180,00", status: "wacht", datum: "4 sep" },
  { id: "#48204", klant: "L. Scholten", bedrag: "€ 99,90", status: "verzonden", datum: "3 sep" },
];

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

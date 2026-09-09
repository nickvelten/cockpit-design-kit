// Dummy content voor de demo. Niets hiervan is echt.

export const BADGES = { openOrders: 12 };

export const KPIS = [
  { key: "omzet", title: "Omzet", sub: "Deze maand", value: "€ 128.400", delta: "+8,2%", tone: "up" as const, footer: "Bekijk sales", href: "/sales" },
  { key: "orders", title: "Orders", sub: "Deze maand", value: "1.284", delta: "+3,1%", tone: "up" as const, footer: "Open orders", href: "/orders" },
  { key: "aov", title: "Gem. orderwaarde", sub: "Deze maand", value: "€ 99,90", delta: "-1,4%", tone: "down" as const },
  { key: "retour", title: "Retourpercentage", sub: "Laatste 30 dagen", value: "4,2%", delta: "0,0%", tone: "flat" as const },
];

export const WEEKLY = [
  { week: "W28", value: 21 },
  { week: "W29", value: 26 },
  { week: "W30", value: 24 },
  { week: "W31", value: 31 },
  { week: "W32", value: 29 },
  { week: "W33", value: 35 },
  { week: "W34", value: 33 },
  { week: "W35", value: 38 },
  { week: "W36", value: 42 },
];

export type OrderStatus = "open" | "verzonden" | "wacht";
export const ORDERS: { id: string; klant: string; bedrag: string; status: OrderStatus; datum: string }[] = [
  { id: "#10482", klant: "J. de Vries", bedrag: "€ 149,00", status: "open", datum: "Vandaag 09:12" },
  { id: "#10481", klant: "Bakkerij Klaassen", bedrag: "€ 1.240,00", status: "wacht", datum: "Vandaag 08:47" },
  { id: "#10480", klant: "M. Jansen", bedrag: "€ 79,90", status: "verzonden", datum: "Gisteren" },
  { id: "#10479", klant: "Studio Noord", bedrag: "€ 420,00", status: "open", datum: "Gisteren" },
  { id: "#10478", klant: "S. Bakker", bedrag: "€ 59,00", status: "verzonden", datum: "4 sep" },
  { id: "#10477", klant: "De Groene Hoek", bedrag: "€ 2.180,00", status: "wacht", datum: "4 sep" },
  { id: "#10476", klant: "L. Visser", bedrag: "€ 99,90", status: "verzonden", datum: "3 sep" },
];

export const STATUS_STYLE: Record<OrderStatus, { label: string; className: string }> = {
  open: { label: "Open", className: "bg-blue-50 text-blue-700" },
  wacht: { label: "Wacht op betaling", className: "bg-amber-50 text-amber-700" },
  verzonden: { label: "Verzonden", className: "bg-emerald-50 text-emerald-700" },
};

export const GOALS = [
  { title: "Omzet Q3", owner: "Sales", current: 128, target: 150, unit: "k€" },
  { title: "Nieuwe klanten", owner: "Marketing", current: 312, target: 400, unit: "" },
  { title: "Retourpercentage", owner: "Operations", current: 4.2, target: 3.5, unit: "%", invert: true },
  { title: "NPS", owner: "Support", current: 52, target: 60, unit: "" },
];

export const USERS = [
  { naam: "Nina Smit", email: "nina@acme.nl", rol: "Beheerder", actief: "2 min geleden" },
  { naam: "Tom de Wit", email: "tom@acme.nl", rol: "Operations", actief: "1 uur geleden" },
  { naam: "Femke Bos", email: "femke@acme.nl", rol: "Marketing", actief: "Gisteren" },
  { naam: "Daan Mulder", email: "daan@acme.nl", rol: "Alleen lezen", actief: "3 dagen geleden" },
];

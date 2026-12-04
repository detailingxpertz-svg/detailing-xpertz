import seed from "./warranty-demo.json";

export type Warranty = (typeof seed)[number] & { phone?: string };
export type PublicWarranty = Pick<Warranty, "plate" | "customer" | "car" | "model" | "products" | "installed" | "years" | "expiry" | "total" | "pending">;
const storageKey = "detailing-xpertz-warranty-demo-v1";

export function getWarranties(): Warranty[] {
  try {
    const saved = localStorage.getItem(storageKey);
    return saved ? JSON.parse(saved) : seed;
  } catch {
    return seed;
  }
}

export function findPublicWarranty(plate: string): PublicWarranty | null {
  const record = getWarranties().find((entry) => entry.plate === plate);
  if (!record) return null;

  const { customer, car, model, products, installed, years, expiry, total, pending } = record;
  return { plate, customer, car, model, products, installed, years, expiry, total, pending };
}

export function saveWarranties(records: Warranty[]) {
  localStorage.setItem(storageKey, JSON.stringify(records));
}

export function normalizePlate(value: string) {
  return value.trim().toUpperCase().replace(/[\s-]+/g, "");
}

export function calculateExpiry(installed: string, years: number) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(installed) || !Number.isInteger(years) || years < 1 || years > 99) return "";
  const [year, month, day] = installed.split("-").map(Number);
  if (year + years > 9999) return "";
  const date = new Date(installed + "T00:00:00Z");
  if (Number.isNaN(date.getTime()) || date.getUTCDate() !== day) return "";
  date.setUTCDate(1);
  date.setUTCFullYear(year + years, month, 0);
  date.setUTCDate(Math.min(day, date.getUTCDate()));
  return date.toISOString().slice(0, 10);
}

export function displayDate(value: string) {
  return new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeZone: "UTC" })
    .format(new Date(value + "T00:00:00Z"));
}

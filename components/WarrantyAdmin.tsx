"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { calculateExpiry, getWarranties, normalizePlate, saveWarranties, type Warranty } from "@/lib/warranty-demo";
import styles from "./Warranty.module.css";

const blank: Warranty = { plate: "", customer: "", car: "", model: "", products: "", installed: "", years: 1, total: 0, pending: 0, expiry: "" };
const textFields = [
  ["plate", "Vehicle registration"],
  ["customer", "Full customer name"],
  ["car", "Car name"],
  ["model", "Model name or number"],
  ["products", "Products installed"],
] as const;

export default function WarrantyAdmin() {
  const [records, setRecords] = useState<Warranty[]>([]);
  const [editing, setEditing] = useState<string>();
  const [draft, setDraft] = useState(blank);
  const [overrideExpiry, setOverrideExpiry] = useState(false);
  const [message, setMessage] = useState("");
  const automaticExpiry = calculateExpiry(draft.installed, draft.years);
  const expiry = overrideExpiry ? draft.expiry : automaticExpiry;

  useEffect(() => { setRecords(getWarranties()); }, []);

  function update<K extends keyof Warranty>(field: K, value: Warranty[K]) {
    setDraft((previous) => ({ ...previous, [field]: value }));
  }

  function begin(record?: Warranty) {
    setEditing(record?.plate);
    setDraft(record ?? blank);
    setOverrideExpiry(Boolean(record && record.expiry !== calculateExpiry(record.installed, record.years)));
    setMessage("");
  }

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const plate = normalizePlate(draft.plate);
    if (!/^[A-Z0-9]{5,14}$/.test(plate) || !textFields.every(([field]) => draft[field].trim())) {
      setMessage("Enter a valid registration and complete all text fields.");
      return;
    }
    const latest = getWarranties();
    if (latest.some((record) => record.plate === plate && record.plate !== editing)) {
      setMessage("That registration already has a record. Select it below to edit.");
      return;
    }
    if (!automaticExpiry || !expiry || expiry < draft.installed || !Number.isInteger(draft.total) ||
        !Number.isInteger(draft.pending) || draft.pending < 0 || draft.total < draft.pending) {
      setMessage("Check the dates and service counts. Pending services must be between zero and the total.");
      return;
    }
    const record = { ...draft, plate, expiry, customer: draft.customer.trim(), phone: draft.phone?.trim() ?? "", car: draft.car.trim(), model: draft.model.trim(), products: draft.products.trim() };
    const next = editing ? latest.map((item) => item.plate === editing ? record : item) : [...latest, record];
    try {
      saveWarranties(next);
      setRecords(next);
      begin(record);
      setMessage(`Saved warranty for ${plate} in this browser.`);
    } catch {
      setMessage("This browser could not save the demo record.");
    }
  }

  return (
    <main className={styles.page}>
      <div className="wrap">
        <h1>Warranty Records</h1>
        <p className={styles.notice}>Demo panel. Use fictional data only. Changes stay in this browser.</p>
        <Link href="/check-warranty">Open customer lookup →</Link>
        <section className={styles.panel}>
          <h2>{editing ? `Edit warranty for ${editing}` : "Add a warranty"}</h2>
          <form onSubmit={save}>
            <div className={styles.grid}>
              {textFields.map(([field, label]) => (
                <label className={styles.field} key={field}>{label}
                  <input value={draft[field]} onChange={(event) => update(field, event.target.value)} maxLength={field === "plate" ? 24 : 160} required />
                </label>
              ))}
              <label className={styles.field}>Phone number (optional)
                <input type="tel" value={draft.phone ?? ""} onChange={(event) => update("phone", event.target.value)} maxLength={32} />
              </label>
              <label className={styles.field}>Installation date
                <input type="date" value={draft.installed} onChange={(event) => update("installed", event.target.value)} required />
              </label>
              <label className={styles.field}>Warranty period (years)
                <input type="number" min="1" max="99" step="1" value={draft.years || ""} onChange={(event) => update("years", event.target.valueAsNumber)} required />
              </label>
              <label className={styles.field}>Expiry date
                <input type="date" min={draft.installed || undefined} value={expiry} readOnly={!overrideExpiry} onChange={(event) => update("expiry", event.target.value)} required />
              </label>
              <label className={styles.field}>Total services
                <input type="number" min="0" step="1" value={Number.isNaN(draft.total) ? "" : draft.total} onChange={(event) => update("total", event.target.valueAsNumber)} required />
              </label>
              <label className={styles.field}>Pending services
                <input type="number" min="0" max={Number.isNaN(draft.total) ? undefined : draft.total} step="1" value={Number.isNaN(draft.pending) ? "" : draft.pending} onChange={(event) => update("pending", event.target.valueAsNumber)} required />
              </label>
            </div>
            <div className={styles.actions}>
              <label><input type="checkbox" checked={overrideExpiry} onChange={(event) => {
                if (event.target.checked) update("expiry", expiry);
                setOverrideExpiry(event.target.checked);
              }} /> Edit expiry manually</label>
            </div>
            <div className={styles.actions}>
              <button type="submit" className="btn">Save Warranty</button>
              {editing && <button type="button" className="btn outline" onClick={() => begin()}>Add New</button>}
            </div>
            <div role="status">{message}</div>
          </form>
        </section>
        <section className={styles.panel}>
          <h2>Saved records</h2>
          <ul className={styles.list}>
            {records.map((record) => (
              <li key={record.plate}>
                <span><strong>{record.plate}</strong> · {record.customer} · {record.car}{record.phone && ` · ${record.phone}`}</span>
                <button type="button" className="btn outline" aria-label={`Edit ${record.plate}`} onClick={() => begin(record)}>Edit</button>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}

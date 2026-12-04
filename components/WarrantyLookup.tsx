"use client";

import { useState } from "react";
import { displayDate, findPublicWarranty, normalizePlate, type PublicWarranty } from "@/lib/warranty-demo";
import styles from "./WarrantyLookup.module.css";

const demoPlate = "GJ06PD0689";

export default function WarrantyLookup() {
  const [plate, setPlate] = useState("");
  const [result, setResult] = useState<PublicWarranty | null>();

  function lookup(value: string) {
    const registration = normalizePlate(value);
    setPlate(registration);
    setResult(findPublicWarranty(registration));
  }

  const details = result && [
    ["Products installed", result.products],
    ["Customer name", result.customer],
    ["Installation date", displayDate(result.installed)],
    ["Warranty period", `${result.years} year${result.years === 1 ? "" : "s"}`],
  ];

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <div className={styles.intro}>
          <h1>Check Warranty</h1>
          <p>View your vehicle’s coverage and remaining services.</p>
        </div>

        <div className={styles.search}>
          <form className={styles.form} onSubmit={(event) => {
            event.preventDefault();
            lookup(plate);
          }}>
            <label className={styles.field}>Vehicle registration
              <input
                value={plate}
                onChange={(event) => { setPlate(event.target.value); setResult(undefined); }}
                placeholder={demoPlate}
                autoCapitalize="characters"
                autoComplete="off"
                spellCheck={false}
                maxLength={24}
                required
              />
            </label>
            <button className={styles.submit} type="submit">Check Warranty <span aria-hidden="true">→</span></button>
          </form>
          <p className={styles.demo}>Demo preview <button type="button" onClick={() => lookup(demoPlate)}>Try {demoPlate}</button></p>
        </div>

        <div aria-live="polite" aria-atomic="true">
          {result === null && (
            <div className={styles.empty}>
              <h2>No matching warranty</h2>
              <p>Check the registration and try again.</p>
            </div>
          )}
          {result && details && (
            <section className={styles.result} aria-label={`Warranty details for ${result.plate}`}>
              <div className={styles.vehicle}>
                <div>
                  <h2>{result.car}</h2>
                  <p>{result.model}</p>
                </div>
                <span className={styles.plate}>{result.plate}</span>
              </div>

              <dl className={styles.highlights}>
                <div>
                  <dt>Warranty expiry</dt>
                  <dd><time dateTime={result.expiry}>{displayDate(result.expiry)}</time></dd>
                </div>
                <div>
                  <dt>Services remaining</dt>
                  <dd>{result.pending} <span>of {result.total}</span></dd>
                  {result.total > 0 && (
                    <progress aria-label="Services remaining" value={result.pending} max={result.total} />
                  )}
                </div>
              </dl>

              <dl className={styles.details}>
                {details.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
              </dl>
            </section>
          )}
        </div>
      </div>
    </main>
  );
}

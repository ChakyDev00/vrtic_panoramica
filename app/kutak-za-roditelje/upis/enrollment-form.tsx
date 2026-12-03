"use client";

import { useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { locations } from "../../data/locations";
import styles from "./enrollment-form.module.css";

type Mode = "visit" | "enrollment";
type Field = "name" | "email" | "phone" | "location" | "age" | "date" | "period" | "message";
const subscribe = () => () => {};
const emptyOption = <option value="">Izaberite</option>;
const ageOptions = ["12–24 meseca", "24–36 meseci", "3–5,5 godina", "5,5–7 godina", "Želim da se posavetujem"];
const periodOptions = ["Pre podne", "Posle podne", "Po dogovoru"];

export function EnrollmentForm({ mode }: { mode: Mode }) {
  const enabled = useSyncExternalStore(subscribe, () => true, () => false);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [notice, setNotice] = useState("");
  const noticeRef = useRef<HTMLParagraphElement>(null);
  const prefix = mode === "visit" ? "visit" : "enrollment";
  const isVisit = mode === "visit";

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (field: Field) => String(data.get(field) ?? "").trim();
    const next: Partial<Record<Field, string>> = {};
    if (!value("name")) next.name = "Unesite ime i prezime roditelja.";
    else if (value("name").length > 100) next.name = "Unesite najviše 100 znakova.";
    if (!value("email")) next.email = "Unesite e-mail adresu.";
    else if (value("email").length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value("email"))) next.email = "Unesite ispravnu e-mail adresu.";
    const digits = value("phone").replace(/\D/g, "");
    if (!value("phone")) next.phone = "Unesite broj telefona.";
    else if (value("phone").length > 40 || !/^\+?[\d\s()./-]+$/.test(value("phone")) || digits.length < 7 || digits.length > 15) next.phone = "Unesite ispravan broj telefona.";
    if (!locations.some(location => location.id === value("location")) && value("location") !== "undecided") next.location = "Izaberite objekat ili opciju za savetovanje.";
    if (isVisit) {
      const date = value("date");
      const parsed = new Date(`${date}T12:00:00`);
      const now = new Date();
      const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
      const normalized = Number.isNaN(parsed.getTime()) ? "" : `${parsed.getFullYear()}-${String(parsed.getMonth() + 1).padStart(2, "0")}-${String(parsed.getDate()).padStart(2, "0")}`;
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || normalized !== date) next.date = "Izaberite željeni datum posete.";
      else if (date < today) next.date = "Izaberite današnji ili budući datum.";
      if (!periodOptions.includes(value("period"))) next.period = "Izaberite željeni deo dana.";
    } else if (!ageOptions.includes(value("age"))) next.age = "Izaberite uzrasnu grupu ili opciju za savetovanje.";
    if (value("message").length > 1500) next.message = "Poruka može imati najviše 1.500 znakova.";
    setErrors(next);
    setNotice("");
    const first = Object.keys(next)[0];
    if (first) {
      requestAnimationFrame(() => form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus());
      return;
    }
    setNotice(isVisit ? "Slanje trenutno nije dostupno. Zahtev nije poslat i termin posete nije rezervisan. Za dogovor nas pozovite." : "Slanje trenutno nije dostupno. Prijava nije poslata i upis nije evidentiran. Za dogovor nas pozovite.");
    requestAnimationFrame(() => noticeRef.current?.focus());
  }

  function field(field: Field, label: string, options?: string[], type = "text", autoComplete?: string, maxLength?: number) {
    const id = `${prefix}-${field}`;
    const attrs = { id, name: field, required: field !== "message", "aria-invalid": errors[field] ? true as const : undefined, "aria-describedby": errors[field] ? `${id}-error` : undefined };
    return <div className={field === "message" ? styles.full : undefined}>
      <label htmlFor={id}>{label}{field === "message" ? <span> (opciono)</span> : <span aria-hidden="true"> *</span>}</label>
      {field === "message" ? <textarea {...attrs} rows={4} maxLength={1500} placeholder="Napišite pitanje ili ono što biste želeli da znamo." /> : field === "location" ? <select {...attrs} defaultValue="">{emptyOption}{locations.map(location => <option key={location.id} value={location.id}>{location.name}</option>)}<option value="undecided">Želim da se posavetujem</option></select> : options ? <select {...attrs} defaultValue="">{emptyOption}{options.map(option => <option key={option} value={option}>{option}</option>)}</select> : <input {...attrs} type={type} autoComplete={autoComplete} maxLength={maxLength} />}
      {errors[field] && <p id={`${id}-error`} className={styles.error}>{errors[field]}</p>}
    </div>;
  }

  return <form className={styles.form} method="post" noValidate onSubmit={onSubmit} aria-label={isVisit ? "Zakazivanje posete" : "Prijava za upis"}>
    <p className={styles.hint}>Polja označena zvezdicom su obavezna.</p>
    <div className={styles.fields}>
      {field("name", "Ime i prezime roditelja", undefined, "text", "name", 100)}
      {field("email", "E-mail", undefined, "email", "email", 254)}
      {field("phone", "Telefon", undefined, "tel", "tel", 40)}
      {field("location", "Objekat")}
      {isVisit ? <>{field("date", "Željeni datum", undefined, "date")}{field("period", "Željeni deo dana", periodOptions)}</> : field("age", "Uzrast deteta", ageOptions)}
      {field("message", "Poruka")}
    </div>

    <button className="button button-primary" type="submit" disabled={!enabled}>Proverite {isVisit ? "zahtev za posetu" : "prijavu"}</button>
    <noscript><p>Za proveru unosa uključite JavaScript. Podaci nisu poslati.</p></noscript>
    <p className={styles.notice} ref={noticeRef} role="status" tabIndex={-1}>{notice}</p>
  </form>;
}

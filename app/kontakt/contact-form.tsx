"use client";

import { useRef, useState, type FormEvent } from "react";
import { Icon } from "../components/icons";
import styles from "./contact.module.css";

type FieldName = "name" | "email" | "phone" | "message";
type Errors = Partial<Record<FieldName, string>>;
const fields: { name: FieldName; label: string; placeholder: string; type: string; autoComplete: string; maxLength: number }[] = [
  { name: "name", label: "Ime i prezime", placeholder: "Kako se zovete?", type: "text", autoComplete: "name", maxLength: 100 },
  { name: "email", label: "E-mail", placeholder: "vas@email.com", type: "email", autoComplete: "email", maxLength: 254 },
  { name: "phone", label: "Telefon", placeholder: "Vaš broj telefona", type: "tel", autoComplete: "tel", maxLength: 40 },
];

export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [notice, setNotice] = useState("");
  const noticeRef = useRef<HTMLParagraphElement>(null);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (name: FieldName) => String(data.get(name) ?? "").trim();
    const nextErrors: Errors = {};
    if (!value("name")) nextErrors.name = "Unesite svoje ime i prezime.";
    else if (value("name").length > 100) nextErrors.name = "Ime može imati najviše 100 znakova.";
    if (!value("email")) nextErrors.email = "Unesite svoju e-mail adresu.";
    else if (value("email").length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value("email"))) nextErrors.email = "Unesite ispravnu e-mail adresu.";
    const phone = value("phone");
    if (!phone) nextErrors.phone = "Unesite svoj broj telefona.";
    else if (phone.length > 40 || !/^\+?[\d\s()./-]+$/.test(phone) || phone.replace(/\D/g, "").length < 6 || phone.replace(/\D/g, "").length > 15) nextErrors.phone = "Unesite ispravan broj telefona, npr. 062 123 4567.";
    if (!value("message")) nextErrors.message = "Napišite nam poruku.";
    else if (value("message").length > 3000) nextErrors.message = "Poruka može imati najviše 3.000 znakova.";
    setErrors(nextErrors);
    setNotice("");
    const firstError = (Object.keys(nextErrors) as FieldName[])[0];
    if (firstError) {
      requestAnimationFrame(() => (form.elements.namedItem(firstError) as HTMLInputElement | HTMLTextAreaElement)?.focus());
      return;
    }
    // This GitHub Pages preview has no mail backend. Never imply a message was sent.
    setNotice("Slanje poruka još nije uključeno u radnoj verziji. Vaša poruka nije poslata, a uneti podaci su sačuvani u formi.");
    requestAnimationFrame(() => noticeRef.current?.focus());
  }

  function clearError(name: FieldName) {
    if (errors[name]) setErrors(current => ({ ...current, [name]: undefined }));
    if (notice) setNotice("");
  }

  return (
    <form id="kontakt-forma" className={styles.form} method="post" onSubmit={onSubmit} noValidate aria-labelledby="form-title" aria-describedby="form-intro form-preview">
      <span className={styles.formIcon}><Icon name="chat" /></span>
      <h2 id="form-title">Pišite nam<span className="accent-dot">.</span></h2>
      <p id="form-intro" className={styles.formIntro}>Svako veliko poznanstvo počinje malim „zdravo”.</p>
      <p className={styles.requiredNote}>Sva polja su obavezna.</p>
      <div className={styles.fields}>
        {fields.map(field => <div key={field.name} className={`${styles.field} ${field.name === "name" ? styles.fullWidth : ""}`}>
          <label htmlFor={`contact-${field.name}`}>{field.label}<span aria-hidden="true"> *</span></label>
          <input id={`contact-${field.name}`} name={field.name} type={field.type} autoComplete={field.autoComplete} placeholder={field.placeholder} maxLength={field.maxLength} required aria-invalid={Boolean(errors[field.name])} aria-describedby={errors[field.name] ? `${field.name}-error` : undefined} onChange={() => clearError(field.name)} />
          {errors[field.name] && <p id={`${field.name}-error`} className={styles.fieldError}>{errors[field.name]}</p>}
        </div>)}
        <div className={`${styles.field} ${styles.fullWidth}`}>
          <label htmlFor="contact-message">Poruka<span aria-hidden="true"> *</span></label>
          <textarea id="contact-message" name="message" placeholder="Šta biste voleli da saznate o našem vrtiću?" rows={4} maxLength={3000} required aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "message-error" : undefined} onChange={() => clearError("message")} />
          {errors.message && <p id="message-error" className={styles.fieldError}>{errors.message}</p>}
        </div>
      </div>
      <div className={styles.honeypot} aria-hidden="true"><label htmlFor="contact-website">Ostavite ovo polje prazno</label><input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" /></div>
      <p className={styles.privacy}>Podatke iz forme koristimo za odgovor na vaš upit. Molimo vas da ne šaljete dokumentaciju ili osetljive podatke o detetu.</p>
      <button type="submit" className={`button button-primary ${styles.submit}`}>Pošaljite poruku<Icon name="arrow" /></button>
      <p id="form-preview" className={styles.previewNote}>Radni prikaz · slanje poruka još nije uključeno.</p>
      <noscript><p className={styles.previewNote}>Za proveru unosa u formi uključite JavaScript u svom pregledaču.</p></noscript>
      <p ref={noticeRef} tabIndex={-1} role="status" className={notice ? styles.formNotice : "sr-only"}>{notice}</p>
    </form>
  );
}

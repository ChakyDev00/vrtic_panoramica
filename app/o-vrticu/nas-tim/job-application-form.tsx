"use client";

import { useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { Icon } from "../../components/icons";
import { jobPositions, validateCv, validateJobApplication, type JobErrors, type JobField } from "./job-application-validation";
import styles from "./job-application-form.module.css";

const subscribe = () => () => {};
const fields: { name: "name" | "phone" | "email" | "qualification"; label: string; type: string; autoComplete?: string; maxLength: number }[] = [
  { name: "name", label: "Ime i prezime", type: "text", autoComplete: "name", maxLength: 100 },
  { name: "phone", label: "Broj telefona", type: "tel", autoComplete: "tel", maxLength: 40 },
  { name: "email", label: "E-mail adresa", type: "email", autoComplete: "email", maxLength: 254 },
  { name: "qualification", label: "Stručna sprema / zvanje", type: "text", maxLength: 150 },
];

export function JobApplicationForm() {
  const enabled = useSyncExternalStore(subscribe, () => true, () => false);
  const [errors, setErrors] = useState<JobErrors>({});
  const [cv, setCv] = useState<File | null>(null);
  const [checking, setChecking] = useState(false);
  const [notice, setNotice] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);
  const noticeRef = useRef<HTMLParagraphElement>(null);

  function clearError(field: JobField) {
    setErrors(current => ({ ...current, [field]: undefined }));
    setNotice("");
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (checking) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const next = validateJobApplication(data);
    setNotice("");
    setChecking(true);
    // Read only the PDF signature locally. No file or personal data leaves the browser.
    const file = data.get("cv");
    if (!next.cv && file && typeof file !== "string") {
      try {
        if (await file.slice(0, 5).text() !== "%PDF-") next.cv = "Dokument nije prepoznat kao PDF. Izaberite ispravan PDF dokument.";
      } catch {
        next.cv = "Dokument nije moguće pročitati. Izaberite ga ponovo.";
      }
    }
    setChecking(false);
    setErrors(next);
    const firstError = (Object.keys(next) as JobField[])[0];
    if (firstError) {
      requestAnimationFrame(() => (form.elements.namedItem(firstError) as HTMLElement | null)?.focus());
      return;
    }
    // Match the site's current preview mode; a mail service is not configured.
    setNotice("Podaci su ispravno popunjeni. Prijava i CV nisu poslati. Za prijavu pošaljite CV i podatke na e-mail naveden ispod formulara.");
    requestAnimationFrame(() => noticeRef.current?.focus());
  }

  function attributes(field: JobField) {
    return {
      id: `job-${field}`,
      name: field,
      "aria-invalid": Boolean(errors[field]),
      "aria-describedby": errors[field] ? `job-${field}-error` : undefined,
    };
  }

  function error(field: JobField) {
    return errors[field] ? <p id={`job-${field}-error`} className={styles.error}>{errors[field]}</p> : null;
  }

  return <form className={styles.form} method="post" noValidate onSubmit={onSubmit} aria-label="Prijava za posao" aria-describedby="job-availability job-required" aria-busy={checking}>
    <p id="job-availability" className={styles.availability}>Slanje putem formulara trenutno nije dostupno. Možete proveriti podatke, a prijavu i CV poslati na e-mail naveden ispod.</p>
    <p id="job-required" className={styles.required}>Polja označena zvezdicom su obavezna.</p>
    <fieldset className={styles.fieldset} disabled={!enabled || checking}>
      <legend className="sr-only">Vaši podaci i radna biografija</legend>
      <div className={styles.fields}>
        {fields.map(field => <div className={styles.field} key={field.name}>
          <label htmlFor={`job-${field.name}`}>{field.label}<span aria-hidden="true"> *</span></label>
          <input {...attributes(field.name)} type={field.type} autoComplete={field.autoComplete} maxLength={field.maxLength} required onChange={() => clearError(field.name)} />
          {error(field.name)}
        </div>)}
        <div className={`${styles.field} ${styles.full}`}>
          <label htmlFor="job-position">Radna pozicija za koju se prijavljujete<span aria-hidden="true"> *</span></label>
          <div className={styles.selectWrap}><select {...attributes("position")} defaultValue="" required onChange={() => clearError("position")}><option value="" disabled>Izaberite radnu poziciju</option>{jobPositions.map(position => <option key={position} value={position}>{position}</option>)}</select><Icon name="chevron" /></div>
          {error("position")}
        </div>
        <div className={`${styles.field} ${styles.full}`}>
          <label htmlFor="job-experience">Radno iskustvo <span className={styles.optional}>(opciono)</span></label>
          <input {...attributes("experience")} type="text" maxLength={300} placeholder="Ukratko navedite dosadašnje iskustvo." onChange={() => clearError("experience")} />
          {error("experience")}
        </div>
        <div className={`${styles.field} ${styles.full}`}>
          <label htmlFor="job-about">Recite nam nešto o sebi <span className={styles.optional}>(opciono)</span></label>
          <textarea {...attributes("about")} rows={4} maxLength={1500} placeholder="Predstavite nam se ukratko i recite zašto biste želeli da postanete deo našeg tima." onChange={() => clearError("about")} />
          {error("about")}
        </div>
        <div className={`${styles.field} ${styles.full}`}>
          <label htmlFor="job-cv">Priložite svoju radnu biografiju (CV)<span aria-hidden="true"> *</span></label>
          <div className={`${styles.upload} ${errors.cv ? styles.uploadInvalid : ""}`}>
            <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M16 21V4m-6 6 6-6 6 6M5 20v7h22v-7" /></svg>
            <span className={styles.uploadTitle}>{cv ? "Promenite dokument" : "Odaberite dokument"}</span>
            <span id="job-cv-hint">PDF format, maksimalno 5 MB</span>
            <input {...attributes("cv")} ref={fileRef} className={styles.fileInput} type="file" accept=".pdf,application/pdf" required aria-describedby={`job-cv-hint${cv ? " job-cv-selected" : ""}${errors.cv ? " job-cv-error" : ""}`} onChange={event => {
              const file = event.currentTarget.files?.[0] ?? null;
              setCv(file);
              setErrors(current => ({ ...current, cv: validateCv(file) }));
              setNotice("");
            }} />
          </div>
          {cv && <div className={styles.selected}><p id="job-cv-selected" role="status">{cv.name}<span>{(cv.size / (1024 * 1024)).toLocaleString("sr-Latn-RS", { maximumFractionDigits: 2 })} MB</span></p><button type="button" onClick={() => { if (fileRef.current) fileRef.current.value = ""; setCv(null); clearError("cv"); fileRef.current?.focus(); }} aria-label="Uklonite izabrani CV"><Icon name="close" /></button></div>}
          {error("cv")}
        </div>
      </div>
      <button className={`button button-primary ${styles.submit}`} type="submit">{checking ? "Proveravamo podatke…" : "Proverite prijavu"}</button>
    </fieldset>
    <noscript><p className={styles.availability}>Za proveru prijave uključite JavaScript. Prijavu možete poslati na e-mail naveden ispod formulara.</p></noscript>
    <p ref={noticeRef} role="status" tabIndex={-1} className={notice ? styles.notice : "sr-only"}>{notice}</p>
  </form>;
}

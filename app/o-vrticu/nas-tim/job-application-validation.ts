export const jobPositions = [
  "Medicinska sestra – vaspitač",
  "Vaspitač",
  "Stručni saradnik",
  "Kuvar",
  "Pomoćno osoblje",
  "Ostalo",
] as const;

export const maxCvSize = 5 * 1024 * 1024;
export type JobField = "name" | "phone" | "email" | "qualification" | "position" | "experience" | "about" | "cv";
export type JobErrors = Partial<Record<JobField, string>>;

export function validateCv(file: Pick<File, "name" | "size" | "type"> | null): string | undefined {
  if (!file || !file.name || file.size === 0) return "Priložite svoju radnu biografiju u PDF formatu.";
  if (!/\.pdf$/i.test(file.name) || (file.type && !["application/pdf", "application/octet-stream"].includes(file.type))) return "Izaberite dokument u PDF formatu.";
  if (file.size > maxCvSize) return "CV može imati najviše 5 MB. Izaberite manji dokument.";
}

export function validateJobApplication(data: FormData): JobErrors {
  const value = (name: JobField) => String(data.get(name) ?? "").trim();
  const errors: JobErrors = {};
  if (!value("name")) errors.name = "Unesite svoje ime i prezime.";
  else if (value("name").length > 100) errors.name = "Ime može imati najviše 100 znakova.";
  const phone = value("phone");
  const digits = phone.replace(/\D/g, "").length;
  if (!phone) errors.phone = "Unesite svoj broj telefona.";
  else if (phone.length > 40 || !/^\+?[\d\s()./-]+$/.test(phone) || digits < 6 || digits > 15) errors.phone = "Unesite ispravan broj telefona, npr. 062 123 4567.";
  if (!value("email")) errors.email = "Unesite svoju e-mail adresu.";
  else if (value("email").length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value("email"))) errors.email = "Unesite ispravnu e-mail adresu.";
  if (!value("qualification")) errors.qualification = "Unesite svoju stručnu spremu ili zvanje.";
  else if (value("qualification").length > 150) errors.qualification = "Unesite najviše 150 znakova.";
  if (!jobPositions.some(position => position === value("position"))) errors.position = "Izaberite radnu poziciju za koju se prijavljujete.";
  if (value("experience").length > 300) errors.experience = "Opišite iskustvo u najviše 300 znakova.";
  if (value("about").length > 1500) errors.about = "Predstavite se u najviše 1.500 znakova.";
  const cv = data.get("cv");
  const cvError = validateCv(cv && typeof cv !== "string" ? cv : null);
  if (cvError) errors.cv = cvError;
  return errors;
}

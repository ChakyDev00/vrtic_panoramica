import assert from "node:assert/strict";
import test from "node:test";
import { jobPositions, maxCvSize, validateCv, validateJobApplication } from "../app/o-vrticu/nas-tim/job-application-validation";

function application() {
  const data = new FormData();
  data.set("name", "Petra Petrović");
  data.set("phone", "+381 (62) 123-4567");
  data.set("email", "petra@example.com");
  data.set("qualification", "Diplomirani vaspitač");
  data.set("position", "Vaspitač");
  data.set("cv", new File(["%PDF-1.7\n"], "biografija.pdf", { type: "application/pdf" }));
  return data;
}

test("svih šest pozicija prihvata potpunu prijavu i opciona prazna polja", () => {
  assert.equal(jobPositions.length, 6);
  for (const position of jobPositions) {
    const data = application();
    data.set("position", position);
    assert.deepEqual(validateJobApplication(data), {});
  }
});

test("prazna prijava zahteva lične podatke, zvanje, poziciju i CV", () => {
  assert.deepEqual(Object.keys(validateJobApplication(new FormData())), ["name", "phone", "email", "qualification", "position", "cv"]);
});

test("neispravan kontakt i nepoznata pozicija su odbijeni", () => {
  const data = application();
  data.set("email", "petra@primer");
  data.set("phone", "pozovite me 123");
  data.set("position", "nepostojeća pozicija");
  assert.deepEqual(Object.keys(validateJobApplication(data)), ["phone", "email", "position"]);
});

test("beli razmaci ne ispunjavaju obavezna polja", () => {
  const data = application();
  data.set("name", "   ");
  data.set("qualification", "\n\t ");
  assert.deepEqual(Object.keys(validateJobApplication(data)), ["name", "qualification"]);
});

test("PDF ima granicu od 5 MB i proveru tipa, nastavka i praznog fajla", () => {
  assert.equal(validateCv({ name: "CV.PDF", type: "application/pdf", size: maxCvSize }), undefined);
  assert.equal(validateCv({ name: "CV.pdf", type: "", size: 100 }), undefined);
  assert.ok(validateCv({ name: "CV.pdf", type: "application/pdf", size: maxCvSize + 1 }));
  assert.ok(validateCv({ name: "CV.docx", type: "application/pdf", size: 100 }));
  assert.ok(validateCv({ name: "CV.pdf", type: "text/plain", size: 100 }));
  assert.ok(validateCv({ name: "CV.pdf", type: "application/pdf", size: 0 }));
});

test("ograničenja dužine važe i za izmenjene ili uvezene vrednosti", () => {
  const data = application();
  for (const [name, length] of [["name", 100], ["qualification", 150], ["experience", 300], ["about", 1500]] as const) {
    data.set(name, "a".repeat(length));
    assert.equal(validateJobApplication(data)[name], undefined);
    data.set(name, "a".repeat(length + 1));
    assert.ok(validateJobApplication(data)[name]);
    data.set(name, name === "name" || name === "qualification" ? "Popunjeno" : "");
  }
});

import { defineArrayMember, defineField, defineType } from "sanity";
import { ImageIcon } from "@sanity/icons/Image";
import { DocumentTextIcon } from "@sanity/icons/DocumentText";
import { UserIcon } from "@sanity/icons/User";
import { CalendarIcon } from "@sanity/icons/Calendar";
import { BookIcon } from "@sanity/icons/Book";
import { EditorGuide } from "../components/EditorGuide";

const weekdays = ["Ponedeljak", "Utorak", "Sreda", "Četvrtak", "Petak"];
const oneOf = (...choices: string[]) => (value: unknown) => value === undefined || (typeof value === "string" && choices.includes(value)) || "Izaberite ponudjenu vrednost.";
const sourceKey = defineField({ name: "sourceKey", title: "Oznaka početnog uvoza", type: "string", hidden: true, readOnly: true });

export const contentImage = defineType({
  name: "contentImage", title: "Fotografija", type: "image", icon: ImageIcon,
  options: { hotspot: true },
  validation: (rule) => rule.required().assetRequired(),
  fields: [
    defineField({ name: "alt", title: "Opis slike za pristupačnost", type: "string",
      description: "Jedna kratka rečenica o tome šta se vidi, npr. Deca sade cveće u dvorištu. Ovaj opis pomaže osobama koje koriste čitač ekrana.",
      validation: (rule) => rule.required().min(5).max(250) }),
    defineField({ name: "caption", title: "Potpis ispod fotografije", type: "string", validation: (rule) => rule.max(200) }),
  ],
});

const body = defineType({
  name: "articleBody", title: "Tekst objave", type: "array",
  of: [
    defineArrayMember({ type: "block", title: "Tekst",
      styles: [
        { title: "Pasus", value: "normal" }, { title: "Podnaslov", value: "h2" },
        { title: "Manji podnaslov", value: "h3" }, { title: "Izdvojena poruka", value: "blockquote" },
      ],
      lists: [{ title: "Lista", value: "bullet" }, { title: "Numerisana lista", value: "number" }],
      marks: {
        decorators: [{ title: "Podebljano", value: "strong" }, { title: "Kurziv", value: "em" }],
        annotations: [{ name: "link", title: "Link", type: "object", fields: [
          defineField({ name: "href", title: "Adresa", type: "url", validation: (rule) => rule.required().uri({ scheme: ["http", "https", "mailto", "tel"], allowRelative: true }) }),
        ] }],
      },
    }),
    defineArrayMember({ type: "contentImage", title: "Fotografija u tekstu" }),
  ],
});

const galleryPhoto = defineType({
  name: "galleryPhoto", title: "Fotografija galerije", type: "document", icon: ImageIcon,
  components: { input: EditorGuide },
  groups: [
    { name: "photo", title: "Fotografija", default: true, icon: ImageIcon },
    { name: "display", title: "Prikaz na sajtu" },
    { name: "themes", title: "Tematske galerije" },
  ],
  fields: [
    sourceKey,
    defineField({ name: "image", title: "Fotografija", type: "contentImage", group: "photo", description: "Dodajte sliku sa računara ili izaberite postojeću iz biblioteke. Ispod slike upišite opis za pristupačnost.", validation: (rule) => rule.required() }),
    defineField({ name: "caption", title: "Naslov fotografije", type: "string", group: "photo", description: "Kratak naziv koji pomaže da prepoznate fotografiju, npr. Prolećna radionica.", validation: (rule) => rule.required().max(120) }),
    defineField({ name: "locationId", title: "Objekat", type: "string", group: "display", options: { layout: "radio", direction: "horizontal", list: [
      { title: "Panoramica", value: "panoramica" }, { title: "Panoramica Junior", value: "panoramica-junior" },
    ] }, validation: (rule) => rule.required().custom(oneOf("panoramica", "panoramica-junior")) }),
    defineField({ name: "category", title: "Kategorija", type: "string", group: "display", description: "Odredjuje u kom filteru galerije roditelji mogu da pronadju fotografiju.", options: { layout: "radio", direction: "horizontal", list: ["Prostor", "Aktivnosti", "Dogadjaji"] }, validation: (rule) => rule.required().custom(oneOf("Prostor", "Aktivnosti", "Dogadjaji")) }),
    defineField({ name: "order", title: "Redosled u galeriji", type: "number", group: "display", description: "Manji broj se prikazuje ranije. Predlog: 10, 20, 30...", initialValue: 10, validation: (rule) => rule.required().integer().min(0) }),
    defineField({ name: "homeOrder", title: "Mesto na početnoj stranici", type: "number", group: "display",
      description: "Ostavite prazno za prikaz samo u galeriji. Unesite broj od 1 do 8 da izdvojite fotografiju za početnu.",
      validation: (rule) => rule.integer().min(1).max(8) }),
    defineField({ name: "activityIds", title: "Tematske galerije", type: "array", group: "themes", of: [defineArrayMember({ type: "string" })],
      description: "Izbor dodaje istu fotografiju na CLIL i/ili Eko stranicu.",
      options: { list: [{ title: "Eko-škola", value: "eko-skola" }, { title: "CLIL", value: "clil" }] }, validation: (rule) => rule.unique() }),
    defineField({ name: "activityDescription", title: "Opis aktivnosti", type: "text", group: "themes", description: "Kratko objasnite aktivnost. Tekst se prikazuje uz fotografiju u CLIL i Eko galerijama.", rows: 3, validation: (rule) => rule.max(400) }),
  ],
  orderings: [{ title: "Redosled", name: "orderAsc", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "caption", location: "locationId", category: "category", media: "image" },
    prepare: ({ title, location, category, media }) => ({ title: title || "Nova fotografija", subtitle: [location === "panoramica-junior" ? "Panoramica Junior" : location === "panoramica" ? "Panoramica" : "Izaberite objekat", category].filter(Boolean).join(" · "), media }) },
});

const newsPost = defineType({
  name: "newsPost", title: "Novost / blog", type: "document", icon: DocumentTextIcon,
  components: { input: EditorGuide },
  groups: [
    { name: "basics", title: "Osnovni podaci", default: true },
    { name: "photo", title: "Fotografija", icon: ImageIcon },
    { name: "text", title: "Tekst objave", icon: DocumentTextIcon },
  ],
  fields: [
    sourceKey,
    defineField({ name: "title", title: "Naslov", type: "string", group: "basics", description: "Naslov koji roditelji vide na sajtu. Neka jasno najavi temu priče.", validation: (rule) => rule.required().max(160) }),
    defineField({ name: "slug", title: "Adresa objave", type: "slug", group: "basics",
      description: "Kliknite Generate nakon unosa naslova. Objavljenu adresu menjajte pažljivo zbog postojećih linkova.",
      options: { source: "title", maxLength: 100, slugify: (value) => value.replace(/[đĐ]/g, "dj").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 100).replace(/-$/g, "") },
      validation: (rule) => rule.required().custom((value) => !value?.current || /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value.current) || "Koristite mala slova bez kvačica, brojeve i crtice.") }),
    defineField({ name: "publishedAt", title: "Datum objave", type: "date", group: "basics", options: { dateFormat: "DD.MM.YYYY" }, description: "Stvarni datum teksta. Datum ne zakazuje objavu; sadržaj se objavljuje klikom na Publish.", validation: (rule) => rule.required() }),
    defineField({ name: "category", title: "Vrsta teksta", type: "string", group: "basics", initialValue: "Iz vrtića", description: "Tekstovi Za roditelje pojavljuju se i u Kutku za roditelje.", options: { layout: "radio", list: ["Iz vrtića", "Za roditelje", "Obaveštenja"] }, validation: (rule) => rule.required().custom(oneOf("Iz vrtića", "Za roditelje", "Obaveštenja")) }),
    defineField({ name: "image", title: "Naslovna fotografija", type: "contentImage", group: "photo", description: "Glavna slika članka i kartice novosti. Dodajte i kratak opis onoga što se vidi.", validation: (rule) => rule.required() }),
    defineField({ name: "excerpt", title: "Kratak uvod", type: "text", group: "text", rows: 3, description: "Jedna ili dve rečenice za karticu novosti. Ako ostavite prazno, koristi se početak teksta.", validation: (rule) => rule.max(350) }),
    defineField({ name: "body", title: "Sadržaj", type: "articleBody", group: "text", description: "Napišite priču. Možete dodavati podnaslove, liste, linkove i fotografije.", validation: (rule) => rule.required().min(1) }),
  ],
  orderings: [{ title: "Najnovije prvo", name: "dateDesc", by: [{ field: "publishedAt", direction: "desc" }] }],
  preview: { select: { title: "title", date: "publishedAt", category: "category", media: "image" },
    prepare: ({ title, date, category, media }) => ({ title: title || "Nova priča", subtitle: [category, typeof date === "string" ? date.split("-").reverse().join(".") + "." : "Dodajte datum"].filter(Boolean).join(" · "), media }) },
});

const teamMember = defineType({
  name: "teamMember", title: "Zaposleni", type: "document", icon: UserIcon,
  components: { input: EditorGuide },
  groups: [
    { name: "about", title: "Predstavljanje", default: true, icon: UserIcon },
    { name: "photo", title: "Portret", icon: ImageIcon },
    { name: "display", title: "Mesto u timu" },
  ],
  fields: [
    sourceKey,
    defineField({ name: "name", title: "Ime i prezime", type: "string", group: "about", validation: (rule) => rule.required().max(100) }),
    defineField({ name: "profession", title: "Grupa u timu", type: "string", group: "display", description: "Odredjuje u kojoj celini stranice Naš tim se prikazuje ova osoba.", options: { list: [
      { title: "Vaspitači", value: "vaspitaci" }, { title: "Pedagozi", value: "pedagozi" },
      { title: "Psiholozi", value: "psiholozi" }, { title: "Logopedi", value: "logopedi" }, { title: "Doktori", value: "doktori" },
    ] }, validation: (rule) => rule.required().custom(oneOf("vaspitaci", "pedagozi", "psiholozi", "logopedi", "doktori")) }),
    defineField({ name: "title", title: "Uloga / zvanje", type: "string", group: "about", description: "Na primer: Vaspitač ili Stručni saradnik — pedagog.", validation: (rule) => rule.required().max(100) }),
    defineField({ name: "description", title: "Kratko predstavljanje", type: "text", group: "about", rows: 3, description: "Nekoliko rečenica o iskustvu i pristupu radu sa decom.", validation: (rule) => rule.required().max(600) }),
    defineField({ name: "image", title: "Portret", type: "contentImage", group: "photo", description: "Izaberite jasnu portretnu fotografiju. U opis slike možete upisati ime i ulogu.", validation: (rule) => rule.required() }),
    defineField({ name: "order", title: "Redosled u grupi", type: "number", group: "display", description: "Manji broj dolazi ranije unutar iste profesije. Predlog: 10, 20, 30...", initialValue: 10, validation: (rule) => rule.required().integer().min(0) }),
  ],
  orderings: [{ title: "Redosled u timu", name: "orderAsc", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "name", subtitle: "title", media: "image" } },
});

const recipe = defineType({
  name: "recipe", title: "Jelo / recept", type: "document", icon: BookIcon,
  components: { input: EditorGuide },
  groups: [
    { name: "basics", title: "O jelu", default: true },
    { name: "photo", title: "Fotografija", icon: ImageIcon },
    { name: "recipe", title: "Sastojci i priprema", icon: BookIcon },
  ],
  fields: [
    sourceKey,
    defineField({ name: "title", title: "Naziv jela", type: "string", group: "basics", description: "Naziv na kartici u Panoramica kuvaru.", validation: (rule) => rule.required().max(140) }),
    defineField({ name: "description", title: "Kratak opis", type: "text", group: "basics", rows: 3, description: "Jedna ili dve rečenice koje predstavljaju jelo roditeljima.", validation: (rule) => rule.required().max(400) }),
    defineField({ name: "order", title: "Redosled u kuvaru", type: "number", group: "basics", initialValue: 10, description: "Manji broj se prikazuje ranije. Predlog: 10, 20, 30... Broj jela nije ograničen na tri.", validation: (rule) => rule.required().integer().min(0) }),
    defineField({ name: "image", title: "Fotografija jela", type: "contentImage", group: "photo", description: "Dodajte fotografiju i opis za pristupačnost. Kartica koristi vodoravan kadar; podesite crop i hotspot po potrebi.", validation: (rule) => rule.required() }),
    defineField({ name: "ingredients", title: "Sastojci sa količinama", type: "text", group: "recipe", rows: 6, description: "Unesite sve sastojke i količine, u pasusu ili svaki u svom redu.", validation: (rule) => rule.required().max(3000) }),
    defineField({ name: "preparation", title: "Kratka priprema", type: "text", group: "recipe", rows: 8, description: "Opišite korake pripreme. Novi redovi ostaju vidljivi na sajtu.", validation: (rule) => rule.required().max(5000) }),
  ],
  orderings: [{ title: "Redosled u kuvaru", name: "orderAsc", by: [{ field: "order", direction: "asc" }, { field: "title", direction: "asc" }] }],
  preview: { select: { title: "title", order: "order", media: "image" },
    prepare: ({ title, order, media }) => ({ title: title || "Novo jelo", subtitle: typeof order === "number" ? `Mesto u kuvaru: ${order}` : "Dodajte redosled", media }) },
});

const menuDay = defineType({
  name: "menuDay", title: "Dan", type: "object", icon: CalendarIcon,
  fields: [
    defineField({ name: "day", title: "Dan", type: "string", options: { list: weekdays }, validation: (rule) => rule.required().custom(oneOf(...weekdays)) }),
    ...[
      ["breakfast", "Doručak"], ["fruit", "Voćna užina"], ["lunch", "Ručak"], ["snack", "Popodnevna užina"],
    ].map(([name, title]) => defineField({ name, title, type: "string", validation: (rule) => rule.required().max(400) })),
  ],
  preview: { select: { title: "day", subtitle: "lunch" } },
});

const weeklyMenu = defineType({
  name: "weeklyMenu", title: "Nedeljni jelovnik", type: "document", icon: CalendarIcon,
  components: { input: EditorGuide },
  groups: [
    { name: "meals", title: "Jelovnik", default: true, icon: CalendarIcon },
    { name: "period", title: "Period i napomena" },
  ],
  description: "Jedan važeći jelovnik za oba objekta. Ažurirajte ovu tabelu i objavite izmene.",
  initialValue: { title: "Nedeljni plan ishrane", days: weekdays.map((day, index) => ({ _type: "menuDay", _key: `day-${index}`, day })) },
  fields: [
    defineField({ name: "title", title: "Naslov", type: "string", group: "meals", validation: (rule) => rule.required().max(140) }),
    defineField({ name: "validFrom", title: "Važi od", type: "date", group: "period", options: { dateFormat: "DD.MM.YYYY" }, description: "Opciono. Datum služi za prikaz perioda, ne za automatsko zakazivanje." }),
    defineField({ name: "validTo", title: "Važi do", type: "date", group: "period", options: { dateFormat: "DD.MM.YYYY" }, validation: (rule) => rule.custom((value, context) => {
      const start = context.document?.validFrom;
      return !value || typeof start !== "string" || value >= start || "Završetak ne može biti pre početka.";
    }) }),
    defineField({ name: "note", title: "Napomena", type: "text", group: "period", rows: 2, description: "Opciono. Kratka poruka koja će se prikazati roditeljima uz jelovnik.", validation: (rule) => rule.max(500) }),
    defineField({ name: "days", title: "Obroci po danima", type: "array", group: "meals", description: "Otvorite svaki dan da izmenite doručak, voćnu užinu, ručak i popodnevnu užinu.", of: [defineArrayMember({ type: "menuDay" })], validation: (rule) => rule.required().length(5).custom((value) => {
      const days = (value || []).map((item) => (item as { day?: string }).day);
      return days.length !== 5 || new Set(days).size === 5 || "Svaki radni dan mora biti unet tačno jednom.";
    }) }),
  ],
  preview: { select: { title: "title", subtitle: "validFrom" } },
});

export const schemaTypes = [contentImage, body, galleryPhoto, newsPost, teamMember, recipe, menuDay, weeklyMenu];

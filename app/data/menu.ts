export type MenuDay = { day: string; breakfast: string; fruit: string; lunch: string; snack: string };
export type WeeklyMenu = { title: string; validFrom?: string; validTo?: string; note?: string; days: MenuDay[] };

export const demoMenu: WeeklyMenu = {
  title: "Primer nedeljnog plana ishrane",
  days: [
    { day: "Ponedeljak", breakfast: "Palenta sa sirom i jogurt", fruit: "Jabuka", lunch: "Pileća supa, piletina sa pirinčem i salata", snack: "Domaća proja i kiselo mleko" },
    { day: "Utorak", breakfast: "Integralni hleb, kajgana i jogurt", fruit: "Kruška", lunch: "Čorba od povrća, ćuftice sa pire krompirom i salata", snack: "Sutlijaš sa cimetom" },
    { day: "Sreda", breakfast: "Ovsena kaša sa bananom", fruit: "Sezonsko voće", lunch: "Grašak sa junetinom, integralni hleb i salata", snack: "Domaći voćni kolač" },
    { day: "Četvrtak", breakfast: "Pita sa sirom i jogurt", fruit: "Banana", lunch: "Supa, pečena riba sa krompirom i salata", snack: "Hleb sa mlečnim namazom" },
    { day: "Petak", breakfast: "Integralni hleb, maslac, džem i mleko", fruit: "Jabuka i kruška", lunch: "Čorba od povrća, ćuretina sa testeninom i salata", snack: "Griz sa voćem" },
  ],
};

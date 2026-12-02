export type Recipe = {
  id: string;
  title: string;
  image: string;
  alt: string;
  description: string;
  ingredients: string;
  preparation: string;
};

// Family recipe ideas; these are not the kitchen's confirmed recipes.
export const demoRecipes: Recipe[] = [
  {
    id: "proja",
    title: "Proja za zajednički sto",
    image: "/images/recipes/proja.webp",
    alt: "Zlatno pečeni komadi domaće proje sa sirom na keramičkom tanjiru",
    description: "Mekana proja sa sirom, za doručak uz jogurt ili malu pauzu izmedju igre i novih avantura.",
    ingredients: "2 jaja, 200 ml jogurta, 60 ml ulja, 150 g kukuruznog i 100 g pšeničnog brašna, 150 g sira i 1 kesica praška za pecivo.",
    preparation: "Umutite jaja, jogurt i ulje. Dodajte brašno, prašak za pecivo i izmrvljen sir. Sipajte u podmazan pleh i pecite oko 30 minuta na 200\u00a0°C, dok proja ne porumeni.",
  },
  {
    id: "corba",
    title: "Šarena čorba od povrća",
    image: "/images/recipes/corba.webp",
    alt: "Domaća čorba sa šargarepom, krompirom, graškom i tikvicom u svetloj činiji",
    description: "Šargarepa, grašak i tikvica u toploj činiji koja poziva mališane da upoznaju nove boje i ukuse.",
    ingredients: "1 glavica luka, 2 šargarepe, 1 krompir, 1 tikvica, 100 g graška, 1 l vode, 1 kašika ulja i malo peršuna.",
    preparation: "Na ulju kratko dinstajte luk i šargarepu. Dodajte ostalo povrće isečeno na kockice i nalijte vodom. Kuvajte 25–30 minuta, dok ne omekša, pa dodajte sitno seckan peršun.",
  },
  {
    id: "vocni-kolac",
    title: "Voćni kolač iz rerne",
    image: "/images/recipes/vocni-kolac.webp",
    alt: "Komadi domaćeg kolača sa jabukama i zlatnom koricom na keramičkom tanjiru",
    description: "Jednostavan kolač sa sočnim jabukama, za mirisno porodično popodne i male trenutke uživanja.",
    ingredients: "2 jaja, 80 g šećera, 150 ml jogurta, 60 ml ulja, 200 g brašna, 1 kesica praška za pecivo i 2 jabuke.",
    preparation: "Umutite jaja i šećer, pa dodajte jogurt i ulje. Umešajte brašno sa praškom za pecivo i jabuke isečene na kockice. Sipajte u obložen pleh i pecite 30–35 minuta na 180\u00a0°C.",
  },
];

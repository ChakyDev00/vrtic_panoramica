# Vrtić Panoramica

Radna verzija sajta Panoramice, izrađena u postojećem Next.js projektu prema `PRD.md` i naknadnim korisnikovim odlukama: početna, Naš mali svet, Naša dva objekta, Ishrana, Eko-škola, CLIL način rada, Kontakt i četiri stranice programa.

## Pokretanje

```sh
npm ci
npm run dev
```

Otvori http://localhost:3000.

Kontakt stranica: http://localhost:3000/kontakt/. U statičkom izvozu je na `/vrtic_panoramica/kontakt/`.

Nove stranice: [Naš mali svet](http://localhost:3000/o-vrticu/), [Naša dva objekta](http://localhost:3000/objekti/) i [Ishrana](http://localhost:3000/ishrana/). Sve imaju zajednički završni CTA, navigaciju i footer; produkcioni prefiks važi i za njihove adrese.

[Eko-škola](http://localhost:3000/eko-skola/) prati strukturu i dizajn CLIL stranice: tirkizni uvodni blok sa originalnim logotipom, četiri koraka jedne aktivnosti, šest koristi, tri ilustrativna primera, četiri česta pitanja roditelja i završni CTA. Do nje vode linkovi sa početne, svih programa, stranice o vrtiću i footera.

## GitHub Pages

Produkcijska adresa je https://chakydev00.github.io/vrtic_panoramica/.

`npm run build` izvozi sajt u `out/` sa prefiksom `/vrtic_panoramica`, završnom kosom crtom i isključenom serverskom optimizacijom slika. Komponenta `SiteImage` dodaje isti prefiks lokalnim slikama u zaglavlju, sadržaju, galeriji i uvećanom prikazu; sam `basePath` ne menja njihove `src` putanje. CSS, JavaScript i lokalni fontovi koriste Next.js prefiks.

Cache Components i Partial Prefetching isključeni su samo za produkcioni izvoz. `npm run dev` zadržava razvoj na http://localhost:3000/ bez prefiksa. Produkcioni `out/` pregledati običnim HTTP serverom pod `/vrtic_panoramica/`; `next start` nije namenjen statičkom izvozu.

U Settings → Pages izabrati **Source: GitHub Actions**. Nakon commit-a i push-a svih izmena na `main`, `.github/workflows/deploy-pages.yml` automatski pokreće instalaciju, lint, build i objavu. Workflow ne ubacuje dodatnu konfiguraciju u `next.config.ts`, jer se ona već nalazi u projektu. Dodatne tajne nisu potrebne.

## Provere

```sh
npm run lint
npm run build
```

Početna stranica: `app/page.tsx`. Kontakt stranica: `app/kontakt/page.tsx`, sa zasebnim stilovima i klijentskom proverom forme.
Globalni stilovi: `app/globals.css`.

Komponente u `app/components/` sadrže navigaciju, ilustracije programa, animacije i galeriju sa pristupačnim uvećanjem fotografija. Fredoka je smeštena lokalno u `app/fonts/`, sa priloženom OFL licencom. Za prikaz nisu potrebni Google Fonts zahtevi.

Galerija ima dva neprekidna reda u suprotnim smerovima, unutar zajedničkog kontejnera, bez posebnog dugmeta za pauzu. Pri smanjenom kretanju prikaz je miran. Osam originalnih fotografija ostaje dostupno tastaturom; vizuelna ponavljanja ne dodaju duple stavke u redosled tabulacije. Logo bez pozadine je `public/images/logo-transparent.png`. Primarna dugmad „Pozovite nas” koriste tirkiznu, a u završnom tirkiznom bloku `#FFD56A`; nemaju strelicu, zaobljenje je 15 px i bočni padding je jednak. Galerija i CLIL imaju sekundarni tekstualni link; na tirkiznoj podlozi on je `#FFD56A`.

## Obim ove faze

Implementirane su početna, Kontakt, Naš mali svet, Naša dva objekta, Ishrana, Eko-škola i četiri stranice programa. Stavke „O vrtiću” vode na tri unutrašnje stranice, a „Kontakt” na `/kontakt/`. „Programi” vodi na sekciju početne, čije kartice sada otvaraju zasebne stranice. Novosti i galerija imaju zasebne stranice, povezane iz menija, footera i odgovarajućih sekcija početne. Povezani su i odgovarajući linkovi u sadržaju početne. Interna navigacija i slike podržavaju produkcioni prefiks za GitHub Pages. U zaglavlju je „Pozovite nas” umesto „Upis”. Tokom prezentacije klijentu `PresentationLink` uklanja izlazne adrese, uključujući telefon i e-mail; zadržavaju izgled i imaju `aria-disabled`. Kontakt i Objekti prikazuju ugrađene Google mape obe lokacije. Preostale unutrašnje stranice i Sanity integracija ostaju za naredne faze.

Kontakt podaci, radno vreme, dva objekta i mape nalaze se na `/kontakt/`. Po korisnikovoj odluci od 24. novembra 2026, oba objekta trenutno koriste Vojvode Stepe 363, Beograd. Odvojeni zapisi u `app/data/locations.ts` dele se između Kontakt i Objekti stranica; adresu Junior objekta moguće je naknadno promeniti nezavisno. Zaglavlje, footer i završni CTA zajednički su svim stranicama.

Unutrašnje stranice su **koncept sa demo sadržajem**, prema korisnikovom zahtevu. `/o-vrticu/` predstavlja ustanovu, pristup, Eko-školu, saradnju sa porodicom i tim (`#tim`). Profesije su prikazane jedna ispod druge: vaspitači, pedagozi, psiholozi, logopedi i doktori. Svaka ima naziv, opis i sve članove ispod, bez skrivanja ili paginacije. Koncept sadrži 12 jasno označenih demo imena, fotografija i opisa; stvarni spisak i portrete dostavlja vrtić. `/objekti/` ima dve ravnopravne celine (`#panoramica`, `#panoramica-junior`), zasebne opise, demo uzraste i aktivnosti, po tri fotografije i mapu. `/ishrana/` ima sopstvenu kuhinju i primer nedeljnog jelovnika (`#nedeljni-jelovnik`) u semantičkoj tabeli sa pet radnih dana. Na uskim ekranima tabela se pomera horizontalno dodirom ili tastaturom, bez širenja stranice. Primer nema izmišljene datume i jasno je označen kao demo, dok ne stigne zvaničan jelovnik.

Demo podaci objekata nalaze se u `app/objekti/page.tsx`, jelovnik u `app/ishrana/page.tsx`, a profesije i članovi tima u `app/data/team.ts`. Dodavanjem člana u odgovarajući `members` niz automatski se prikazuje i njegova kartica. Zajednički okvir je `app/components/inner-page.tsx`, sa zasebnim CSS modulom. Koncept se trenutno menja u kodu. Prema poslednjoj korisnikovoj odluci, fotografije, blogovi, jelovnik i zaposleni kasnije će se uređivati kroz Sanity; integracija još nije uvedena.

**Kontakt forma je radni prikaz i još ne šalje e-mail.** Četiri obavezna polja imaju vidljive oznake, maksimalne dužine, proveru praznog/razmaknutog unosa, formata e-maila i fleksibilnog broja telefona. Greške su povezane sa poljima, fokus ide na prvo neispravno polje, a unos ostaje sačuvan. Ispravan unos prikazuje jasnu poruku da slanje nije uključeno; nema lažne potvrde, mrežnog slanja ni čuvanja u CMS-u ili browser skladištu. Podaci ostaju u trenutnoj formi, bez trajnog čuvanja, i brišu se osvežavanjem. HTML metoda je POST da isključen JavaScript ne bi stavio podatke u URL.

Za uključivanje slanja potvrditi primaoca i odabrati serverski endpoint ili servis kompatibilan sa hostingom; GitHub Pages sam ne obrađuje forme. Na serveru sprovesti zahteve iz PRD-a: ponovljenu validaciju, ograničenje dužine i učestalosti, honeypot, bezbednu obradu, autorizovanog pošiljaoca i validirani Reply-To. U UI dodati stanje slanja, sprečavanje duplog slanja i reset tek nakon stvarnog prihvatanja poruke. Pre lansiranja potvrditi prijem test poruke u dogovorenom sandučetu. Tajne se nikada ne stavljaju u klijentski kod.

Mobilno zaglavlje prikazuje samo logo i burger sa zaobljenjem 15 px. „Pozovite nas” je u otvorenom mobilnom meniju umesto broja telefona, na 90% širine ekrana. Naslov objekata je „Dva prostora. Ista ljubav, ista pažnja.”

Radna verzija ima `noindex, nofollow`. Pre javnog lansiranja potvrditi materijale i podatke, završiti ostatak dogovorenog obima i zameniti ovu postavku produkcionim SEO podacima.

## Stranice programa

Programi koriste zajedničke podatke u `app/data/programs.ts` i statički generisani šablon `app/programi/[slug]/page.tsx`. Dostupni su `/programi/prvi-mali-koraci/`, `/programi/mali-istrazivaci/`, `/programi/velika-radoznalost/` i `/programi/spremni-za-novi-svet/`. Svaka stranica sadrži opis, uzrast, ciljeve, primere aktivnosti, saradnju sa porodicom, CLIL/Eko blok, preostala tri programa i završni CTA. Nazivi, uzrasti i detaljni tekstovi su predlog do potvrde klijenta. Cela kartica otvara program, uz jedan link u redosledu tabulacije i fokus oko kartice.

Zajednički CLIL/Eko blok je u `app/components/learning-features.tsx`. Link „Šta je CLIL?” sa početne i svih programa otvara [CLIL način rada](http://localhost:3000/clil/). Stranica objašnjava pristup, tok aktivnosti kroz četiri koraka, šest koristi, tri ilustrativna primera i četiri česta pitanja roditelja. Završava se zajedničkim CTA-om. Eko link vodi na `/eko-skola/`. Blok govori o pristupu ustanove, bez tvrdnje da CLIL obuhvata sve uzraste. Meni koristi naziv „Programi“ i vraća na `#programi` na početnoj; footer sadrži i zaseban CLIL link.

CLIL stranica je `app/clil/page.tsx`, a Eko-škola `app/eko-skola/page.tsx`. Obe koriste iste rasporede, kartice, razmake i responzivna pravila u `app/components/learning-page.module.css`; Eko-škola ima mali dodatni modul za prikaz logotipa. Koriste postojeće ilustracije, `ClilArt` i originalni Eco-Schools logo. Neposredno pre pitanja za roditelje imaju po tri demo fotografije aktivnosti, sa kratkim opisima i uvećanjem. FAQ radi izvornim HTML `details`/`summary` elementima, uključujući tastaturu. Primeri i tekstovi namenjeni su pregledu koncepta; aktuelne aktivnosti i konačne materijale potvrđuje vrtić. Četiri koraka Eko-stranice prikazuju primer toka jedne aktivnosti, ne zvaničnu metodologiju programa u sedam koraka. Obe stranice su uključene u statički izvoz sa istim produkcionim prefiksom.


Portreti tima su lokalni WebP u `public/images/team-demo/`. Polje `photo` u `app/data/team.ts` zamenjuje se stvarnom fotografijom; `photoPosition` opciono podešava kadar. Fotografija zauzima celu visinu leve strane kartice, uz podatke desno. Stranica o vrtiću koristi isti zajednički CLIL/Eko blok `LearningFeatures` kao početna i programi, sa oba aktivna linka. Na računaru su dve celine jedna pored druge, a na telefonu jedna ispod druge.

## Materijali za potvrdu

- Logo i reference su iz dostavljenog `public/images/` foldera; reference nisu korišćene kao fotografije vrtića.
- Fotografije prostora, kuhinje i tri arhivske objave preuzete su sa postojećeg sajta. Izvori su evidentirani u `docs/ASSETS.md`.
- Hero trenutno koristi fotografije prostora. Zameniti ih odobrenim fotografijama aktivnosti i druženja prema odgovoru 7.
- Pripadnost fotografija pojedinačnim objektima, konačni kontakt podaci, nazivi i uzrasti programa čekaju potvrdu pre lansiranja. Privremeno zajednička adresa oba objekta potvrđena je za ovaj prikaz.
- Predlozi kratkih tekstova i kreativnih naslova programa služe za pregled; nisu predstavljeni kao odobreni zvanični nazivi grupa.

## Provere interakcija

Proveriti meni klikom i tastaturom, zatvaranje tasterom Escape, hero na telefonu, svih osam galerijskih fotografija, listanje strelicama i dugmadima, vraćanje fokusa i sistemsko smanjenje animacija. Ciljne širine su 360, 390, 768, 1024 i 1440 px.
"# vrtic_panoramica" 

## Novosti i priče i galerija

[Novosti i priče](http://localhost:3000/novosti/) prikazuju tri demo objave, sortirane po datumu. Svaka vodi na sopstvenu stranicu: /novosti/slana-soba/, /novosti/prilagodjavanje-deteta-na-vrtic/ i /novosti/privrzenost-kao-oslonac-za-odrastanje/. Pojedinačna objava ima datum, fotografiju, formatiran tekst, sadržaj sa linkovima na podnaslove, povratak i povezane priče. Datumi i naslovne fotografije su arhivski; tela tekstova su označeni demo primeri. Nepoznat slug vraća 404. Podaci su u app/data/news.ts, zajedničke kartice u app/components/news-cards.tsx, a šablon u app/novosti/[slug]/page.tsx. Tri objave ne zahtevaju paginaciju; ona se dodaje sa rastom arhive.

[Galerija](http://localhost:3000/galerija/) sadrži 16 fotografija: osam prostora iz arhive, šest označenih demo primera aktivnosti i dva demo događaja. Filteri Sve, Prostor, Aktivnosti i Događaji prikazuju broj rezultata i rade bez nove stranice. Nepopunjene kategorije se automatski izostavljaju. Uvećanje listanjem prati aktivni filter, uz kružni prelaz, Escape, kontrole, Tab/Shift+Tab i vraćanje fokusa. Zajednička komponenta app/components/photo-lightbox.tsx koristi se i na početnoj. Podaci i njen izbor fotografija su u app/data/gallery.ts. Nove fotografije su lokalni WebP iz public/images/gallery-demo/; izvori su u docs/ASSETS.md.

Obe stranice imaju zajedničko zaglavlje, footer i završni CTA. Desktop i mobilna navigacija, početna i footer vode na nove lokalne rute. Statički izvoz uključuje sve blogove i produkcioni prefiks /vrtic_panoramica. Fotografije, blogovi, jelovnik i zaposleni su planirani budući Sanity sadržaji, prema novoj korisnikovoj odluci; ova faza je lokalni demo bez CMS integracije ili objave.

Galerija ima i izbor „Svi objekti”, „Panoramica” i „Panoramica Junior”. Objekat i kategorija objedinjeni su u jednom panelu „Filteri galerije”, sa jasnim grupama, ujednačenim dugmadima, sažetkom izbora, brojem rezultata i poništavanjem oba filtera. Izbori se kombinuju, a uvećanje lista samo rezultate. Naziv objekta vidi se na fotografiji i u uvećanom prikazu. Svaki objekat trenutno ima osam fotografija sa demo raspodelom, do potvrde klijenta. Polje `locationId` u podacima predstavlja tu vezu i kasnije se može popuniti iz CMS-a. Ako kategorija nije dostupna za izabrani objekat, prikaz se vraća na „Sve”.

Na telefonu (do 750 px) filteri su početno sklopljeni u dugme sa ikonicom, brojem fotografija i oznakom aktivnih filtera. Klik ili Enter otvara i zatvara panel, uz `aria-expanded` i očuvanje izbora. Skriveni filteri nisu u redosledu tabulacije. Na većim ekranima panel ostaje otvoren.

Tematske galerije na `/eko-skola/#galerija-aktivnosti` i `/clil/#galerija-aktivnosti` koriste `ActivityGallery` i isti skup `galleryPhotos` kao glavna galerija. `getActivityPhotos()` izdvaja fotografije preko `activityIds` (`eko-skola`, `clil`), a `activityDescription` daje kratak opis na tematskoj kartici. Dodavanje ili izmena zajedničkog zapisa ažurira oba prikaza; nije potreban poseban spisak slika po stranici. Isti princip treba preneti u budući Sanity unos aktivnosti i fotografija. CMS još nije povezan. Sve tematske fotografije su odobreni demo primeri, vidljivo označeni, bez tvrdnje da su nastali u Panoramici.

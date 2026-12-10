# Vrtić Panoramica

## Sanity CMS — aktuelna integracija

Sajt je povezan sa Sanity projektom `l5bwhvuy`, dataset `production`. [Sanity Studio](https://panoramica-l5bwhvuy.sanity.studio/) obuhvata fotografije (uključujući CLIL/Eko i izbor početne), novosti/blog, zaposlene, nedeljni jelovnik i **Panoramica kuvar**. Njegov kod je u `studio/`. Sajt čita samo objavljene dokumente. Prvobitni uvoz je uneo 31 nacrt; dodatna tri recepta unose se komandom `npm run studio:seed:recipes`. Lokalni primeri se ne vraćaju automatski kada je CMS prazan.

Razvoj: `npm run dev` i u drugom terminalu `npm run studio:dev`. Instalacija Studija: `npm --prefix studio ci`. Serverski build: `npm run build:server`, zatim `npm start`; na Vercelu to podešava `vercel.json`. Postojeći `npm run build` i GitHub Pages workflow zadržavaju lokalni prezentacioni sadržaj i prefiks `/vrtic_panoramica`.

Detaljna konfiguracija, rad urednika, uvoz, CORS, webhook, hosting i provere: [docs/SANITY.md](docs/SANITY.md). `.env.example` sadrži primere promenljivih; token nije potreban za javno čitanje. Slanje formulara i javno lansiranje ostaju zasebni koraci. Opisi prethodnih faza ispod predstavljaju istoriju razvoja; navodi da CMS još nije uveden zamenjeni su ovim odeljkom.

U serverskoj verziji i na Vercelu `/studio` služi kao ulaz koji preusmerava na objavljeni Sanity Studio, uz očuvanje unutrašnjih putanja. Kada se poveže konačni domen, klijent može koristiti `https://www.panoramica.rs/studio`. GitHub Pages koristi direktnu Sanity adresu.

Radna verzija sajta Panoramice, izrađena u postojećem Next.js projektu prema `PRD.md` i naknadnim korisnikovim odlukama: početna, Naš mali svet, Naša dva objekta, Ishrana, Eko-škola, CLIL način rada, Kontakt i četiri stranice programa.

Po korisnikovoj korekciji od 27. novembra, javni prikaz nema oznake demo sadržaja, statusne trake ili footer napomene o radnoj verziji. Footer sadrži potpis „Made by Chaky Agency”, sa aktivnim linkom na [sajt agencije](https://chaky.agency). Podaci i poreklo fotografija i dalje se dokumentuju interno; uklanjanje oznaka ne aktivira slanje obrazaca ili CMS.

Na `/o-vrticu/nas-tim/#postani-deo-naseg-tima`, ispod svih zaposlenih, nalaze se dve kartice za buduće kolege, a u `#prijava-za-posao` formular sa lokalnom proverom podataka i uputstvom za slanje CV-ja e-mailom. Komponenta i stilovi su u `app/o-vrticu/nas-tim/careers.tsx` i `careers.module.css`. Sadržaj je prilagođen postojećoj stranici Karijera; konkurs sa isteklim rokom 03.07.2024. nije predstavljen kao aktuelan. Adresu za prijave `nevena.dinic@panoramica.rs` korisnik je potvrdio 5. decembra 2026; prikaz prati postojeći prezentacioni režim e-mail linkova. Za pitanja postoji aktivan interni link ka Kontakt formi.

## Pokretanje

Važeća struktura od 8. decembra 2026: **O vrtiću · Vaspitno-obrazovni rad · Više od vrtića · Život u vrtiću · Galerija · Kutak za roditelje · Kontakt**. Glavne kategorije otvaraju podmenije; Galerija i Kontakt vode direktno na stranice. Podteme su sekcije stranica sa direktnim linkovima. Upis je u podmeniju Kutka za roditelje. Dalji opisi ranijih faza predstavljaju istoriju razvoja.

- O vrtiću: `/o-vrticu/o-nama/` (O nama), `/o-vrticu/objekti-i-prostor/` (Objekti i prostor), `/o-vrticu/grupe/` (Grupe), `/o-vrticu/nas-tim/`. Grupe su prikazane u šest uzrasnih celina sa tekstovima i fotografijama sa prethodnog sajta; stara adresa `/grupe/` preusmerava na novu.
- Vaspitno-obrazovni rad: prva podstavka istog naziva vodi na `/vaspitno-obrazovni-rad/`, gde je uvodni tekst „Godine uzleta“, bez kartica programa. Četiri kartice po uzrastu ostaju na početnoj u `/#programi`. Zatim slede „Redovne aktivnosti” (sekcija `/vaspitno-obrazovni-rad/aktivnosti/#redovne-aktivnosti`), „Dodatne aktivnosti” (ista stranica, sekcija `#dodatne-izborne-aktivnosti`) i „Priredbe i događaji” (`/vaspitno-obrazovni-rad/projekti-i-dogadjaji/`). Sadržaj je sačuvan, a stari URL-ovi preusmeravaju na nove (HTTP 308 na serveru; preusmeravanje u pregledaču i rezervni link u statičkom izvozu).
- Više od vrtića: `/vise-od-vrtica/eko-skola/`, `/vise-od-vrtica/clil/`, `/vise-od-vrtica/slana-soba/`, `/vise-od-vrtica/nasa-mala-biblioteka/` i `/vise-od-vrtica/humanitarne-akcije/`. Humanitarna stranica sadrži postojeće tekstove i logotipe SOS Dečijih sela, Čepa za hendikep i Budi human, uz novi NURDOR prikaz i zvanični logo. Na projektima je sekcija `#projekti` iznad priredbi; konkretne tekstove o projektima naknadno dostavlja klijentkinja. Stari humanitarni URL i fragment sa projekata vode na novu stranicu.
- Život u vrtiću: `/zivot-u-vrticu/jedan-dan-u-panoramici/`, `/zivot-u-vrticu/ishrana/`, `/zivot-u-vrticu/aktuelnosti/` (Aktuelnosti iz vrtića).
- Galerija: direktna stavka glavnog menija ispred Kutka za roditelje, vodi na postojeću `/zivot-u-vrticu/galerija/`. U footer-u link ostaje dostupan u grupi Život u vrtiću.
- Kutak za roditelje: `/kutak-za-roditelje/`, sa pet sažetih celina prema korisnikovoj slici: polazak u vrtić, odvajanje, dečje griženje, postepeni prestanak dojenja i ljubav uz jasne granice. Svaka ima svoju lokalnu fotografiju i tri praktične smernice. Prethodni FAQ, savetovalište, radionice, kartice tekstova i preuzimanje materijala uklonjeni su. Leva kolona prati tekst pri skrolovanju iznad 750 px, a na telefonu ostaje iznad njega. Link iz Upisa i dalje vodi na `#adaptacija-deteta`; meni i footer prikazuju objedinjeni Kutak i zaseban Upis.
- `/kutak-za-roditelje/upis/`: šest sekcija i dve demo forme. Obrasci proveravaju unos bez slanja ili trajnog čuvanja podataka. Za proveru koristiti izmišljene podatke.

Sve javne adrese sada prate kategorije menija; kompletna mapa i preusmeravanja su u [docs/ROUTES.md](docs/ROUTES.md). Prva podstavka vaspitno-obrazovnog rada vodi na `/vaspitno-obrazovni-rad/`.

Navigacija se deli kroz `app/components/site-pages.ts`. Po korisnikovoj korekciji od 27. novembra, sekcija „Video iz Panoramice” uklonjena je iz galerije; dostavljeni video ostaje u hero sekciji početne. Materijal za preuzimanje je `public/materials/pitanja-za-prvi-susret.txt`. Tekstovi, teme saradnika, plan dana i ideje za kuvar su demo predlozi. CMS i objavljivanje ostaju za kasnije.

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

Obični interni linkovi otvaraju stranice od vrha. `data-scroll-behavior="smooth"` na zajedničkom `<html>` omogućava Next.js-u da pri promeni stranice isključi glatko skrolovanje; `SamePageScrollReset` vraća na vrh pri ponovnom izboru već otvorene stranice i za „Nazad na vrh”. Logo uvek vodi na početnu, a namenski linkovi sa `#` zadržavaju skok na svoju sekciju.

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

Programi koriste zajedničke podatke u `app/data/programs.ts` i statički generisani šablon `app/programi/[slug]/page.tsx`. Dostupni su `/programi/prvi-mali-koraci/`, `/programi/mali-istrazivaci/`, `/programi/velika-radoznalost/` i `/programi/spremni-za-novi-svet/`. Svaka stranica sadrži opis, uzrast, ciljeve, primere aktivnosti, saradnju sa porodicom, zajedničku sekciju sa pet posebnosti, preostala tri programa i završni CTA. Nazivi, uzrasti i detaljni tekstovi su predlog do potvrde klijenta. Cela kartica otvara program, uz jedan link u redosledu tabulacije i fokus oko kartice.

Zajednička sekcija `ExperienceFeatures` u `app/components/experience-features.tsx` prikazuje pet kartica ovim redom: CLIL, Eko Škola, Aktivnosti, Naša biblioteka, Priredbe i događaji. Koristi se jednom na početnoj, stranici o vrtiću i svakom programu. Aktivnosti vode na vrh `/vaspitno-obrazovni-rad/aktivnosti/`, a priredbe na `/vaspitno-obrazovni-rad/projekti-i-dogadjaji/`. Kartice slane sobe, kampova i prespavanjca uklonjene su iz ovog bloka; stranica `/nas-svet/kampovi/` i svi linkovi ka njoj uklonjeni su iz aplikacije. Podaci su u `app/data/experiences.ts`. Ilustracija razgovora za detaljnu CLIL stranicu izdvojena je u `app/components/clil-art.tsx`. Slana soba ostaje dostupna iz menija i footera. Tekst sajta, metapodaci, pristupačni opisi i tekstualni materijal za preuzimanje koriste „dj” umesto „đ”, prema ranijoj korisnikovoj odluci; naziv „Priredbe i događaji” po novijem izričitom zahtevu koristi „đ”.

CLIL stranica je `app/vise-od-vrtica/clil/page.tsx`, a Eko-škola `app/vise-od-vrtica/eko-skola/page.tsx`. Uvodni blokovi dele raspored i responzivna pravila iz `app/components/learning-page.module.css`; Eko-škola ima mali dodatni modul za originalni Eco-Schools logo i link ka PDF sertifikatu. Prema korekciji od 8. decembra, Eko-škola posle uvoda prikazuje dve tekstualne sekcije: „Zelena patrola” i „Dok čuvamo prirodu, rastemo i mi”. Koriste zajednički `ContentSection`, sa naslovom koji prati skrolovanje u dve kolone. Raniji koraci, mreža koristi, ilustrativne kartice aktivnosti i FAQ uklonjeni su sa Eko-stranice. Obe stranice zadržavaju tematsku galeriju sa uvećanjem i zajednički završni CTA; CLIL zadržava svoje primere i FAQ. Obe su uključene u statički izvoz sa produkcionim prefiksom.


Portreti tima su lokalni WebP u `public/images/team-demo/`. Polje `photo` u `app/data/team.ts` zamenjuje se stvarnom fotografijom; `photoPosition` opciono podešava kadar. Fotografija zauzima celu visinu leve strane kartice, uz podatke desno. Stranica o vrtiću pre tima prikazuje istu sekciju `ExperienceFeatures` kao početna i programi. Na računaru su CLIL i Eko Škola dve široke kartice, a ostale tri popunjavaju naredni red. Na tabletu su dve kolone, na telefonu jedna. Tim ostaje u zasebnoj detaljnoj sekciji.

## Više od vrtića

Grupa menija i footera sadrži medjunarodnu Eko-školu, CLIL metodu, slanu sobu, malu biblioteku i humanitarne akcije. Aktivnosti i projekti pripadaju vaspitno-obrazovnom radu. Navigacija je u `app/components/site-pages.ts` i prikazuje samo stranice, istim stilom kao ostale grupe. Upis je poslednja podstavka Kutka za roditelje. Svi podmeniji imaju isti zeleni hover.

`/slana-soba/` i biblioteka koriste zajednički prikaz `MoreExperiencePage`; sadržaj je u `app/data/more-experiences.ts`. `/vaspitno-obrazovni-rad/aktivnosti/` prvo prikazuje pet redovnih aktivnosti (engleski po CLIL metodi, ritmika, muzičke radionice, korektivna gimnastika, emocionalni razvoj), zatim četiri dodatne/izborne (Likovna radionica, Sportić, Hor Panoramica, Vikend kampovi za decu). Prema korekciji od 5. decembra, Hor Panoramica zamenjuje folklor, a Montessori program je uklonjen. Za hor i kampove nisu zadati termini, uzrast ili cene. Sekcija kampova vodi na `/vaspitno-obrazovni-rad/vikend-kampovi/`, sa svih pet tekstualnih celina sa korisnikove slike i po jednom ilustrativnom fotografijom ispod svakog podnaslova. Tekstovi i slike su u `app/data/camps.ts`; autentične fotografije i datumi dodaju se kasnije. Ranije dostavljeni opisi i učestalost ostalih radionica su sačuvani. Prema korekciji od 8. decembra, uklonjeni su uvodni podnaslov, tačke iz glavnog naslova i naziv „Veseli prstići”. Noćenja, izleti i kulturne posete ostaju ispod kao samostalne sekcije. Uvod „Druženja i istraživanje”, ekološke aktivnosti i interaktivna soba su uklonjeni; fotografija sadnje prikazuje se uz „Zelenu patrolu” na stranici Eko-škola. Podaci su u `app/data/additional-activities.ts`. Odvojene stranice `/izleti-i-ekskurzije/` i `/nas-svet/prespavanjac/` uklonjene su, a zajednička kartica Aktivnosti vodi na početak objedinjene stranice. `/vaspitno-obrazovni-rad/projekti-i-dogadjaji/` nosi naziv „Priredbe i događaji” i posle uvoda prikazuje „Priredbe i manifestacije”; sekcija „Projekti” uklonjena je prema korekciji od 8. decembra. Humanitarni sadržaj premešten je na `/vise-od-vrtica/humanitarne-akcije/`, sa sva četiri logotipa, uključujući NURDOR. Izvori arhivskih tekstova i lokalnih WebP materijala evidentirani su u `docs/ASSETS.md`.

Po korekciji od 27. novembra, sa svih stranica uklonjena su zaobljena dugmad sa strelicom nadole za skok do sekcija, uključujući izbor objekta. Sekcije zadržavaju svoje ID oznake i podršku za direktne linkove.

## Materijali za potvrdu

- Logo i reference su iz dostavljenog `public/images/` foldera; reference nisu korišćene kao fotografije vrtića.
- Fotografije prostora, kuhinje i tri arhivske objave preuzete su sa postojećeg sajta. Izvori su evidentirani u `docs/ASSETS.md`.
- Hero koristi dostavljeni video `public/videos/panoramica-hero-hq.webm` i poster `public/images/panoramica-hero-poster-hq.webp`. Komponenta `HeroVideo` pokreće tihu petlju i nudi pauzu i uključivanje/isključivanje zvuka u donjem desnom uglu. Uz smanjeno kretanje ostaje poster do korisnikovog pokretanja. Reprodukcija se pauzira van vidljivog dela stranice i u skrivenoj kartici preglednika; putanje podržavaju produkcioni prefiks.
- Pripadnost fotografija pojedinačnim objektima, konačni kontakt podaci, nazivi i uzrasti programa čekaju potvrdu pre lansiranja. Privremeno zajednička adresa oba objekta potvrđena je za ovaj prikaz.
- Sekcija „Veliki svet počinje malim koracima” koristi novu montažu `public/videos/panoramica-about-tour.mp4` iz dva dostavljena originala: 15,3 sekunde, šest kadrova, blagi prelazi i kadar 576 × 640 koji čuva izvornu širinu. Zaobljeni okvir i zasebne kontrole ostaju; poster je `panoramica-about-tour-poster.webp`. Ponovljiva montaža je u `scripts/build-about-video.mjs`, a izvori i podešavanja u `docs/ASSETS.md`.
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

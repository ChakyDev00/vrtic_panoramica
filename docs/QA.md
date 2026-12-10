# Provera početne stranice

Datum: 18. novembar 2026. Obim: lokalna radna verzija početne stranice.

## Build i statičke provere

- `npm run lint` — prolazi.
- `npm run build` — prolazi, uključujući TypeScript i statičko generisanje početne.
- Produkcioni lokalni server vraća HTTP 200 za početnu.
- Srpska latinica, jedan H1, ispravni lokalni fragmenti i učitavanje fotografija provereni su u browseru. Podnaslov sadrži traženi zarez.

## Browser i ponašanje

Chrome Headless Shell 159 / Playwright 1.65.1, Windows, lokalni produkcioni server. Nema JavaScript grešaka u pregledanim tokovima.

| Širina prikaza | Širina dokumenta | Lokalni LCP | Lokalni CLS | Funkcionalna provera |
| --- | --- | --- | --- | --- |
| 360 px | 360 px | 92 ms | 0.000 | Prolazi |
| 390 px | 390 px | 80 ms | 0.000 | Prolazi |
| 768 px | 768 px | 112 ms | 0.000 | Prolazi |
| 1024 px | 1024 px | 104 ms | 0.000 | Prolazi |
| 1440 px | 1440 px | 108 ms | 0.000 | Prolazi |

Ovo su pojedinačna lokalna merenja, bez ograničenja mreže i procesora, pri visini prikaza 844 px na telefonima i 1000 px na većim širinama. Prikazuju ponašanje lokalnog build-a; ne predstavljaju produkcioni Lighthouse izveštaj ili terenske rezultate. Konačne performanse ponovo proveriti nakon izbora fotografija, CMS povezivanja i hostinga.

Provereno:

- Bez neželjenog horizontalnog skrola na svih pet širina.
- Mobilni meni: otvaranje, zatvaranje tasterom Escape i prelazak na sekciju.
- Desktop podmeni: otvaranje klikom i zatvaranje tasterom Escape.
- Zaglavlje ostaje vidljivo i postaje kompaktnije pri skrolu.
- Galerija ima osam fotografija; uvećavanje, sledeća/prethodna, strelice tastature, kružno listanje i Escape rade na svim širinama.
- Fokus se vraća na fotografiju koja je otvorila dijalog; pozadinski skrol se oslobađa zatvaranjem.
- Hero fotografije razmiču se pri hover-u kada su animacije dozvoljene; ostaju stabilne sa smanjenim kretanjem na desktopu.
- Sve sekcije animirane pri skrolu postaju vidljive. Statičan sadržaj dostupan je i bez JavaScript-a.
- Fotografije u pregledanim tokovima učitavaju se bez grešaka.

## Pristupačnost i vizuelni pregled

Automatska axe-core provera izvršena je za početnu i otvoreni galerijski dijalog na 390 i 1440 px, sa pravilima WCAG 2 A/AA, WCAG 2.1 AA i best-practice. Posle korekcija proverena su i uključena i smanjena kretanja, ukupno osam pregleda. Provera sa animacijama izvršena je nakon završetka ulaznih prelaza. Nema prijavljenih kršenja u tim pregledima. Ovo nije sertifikacija niti potpuna ručna provera pristupačnosti.

Vizuelno pregledani su hero na 360, 768, 1024 i 1440 px, programi na telefonu i računaru, završni CTA, celina desktop stranice i mobilno uvećanje fotografije. Posle korekcija galerija ima dva neprekidna reda u suprotnim smerovima na telefonu i računaru. Svaki red ponavlja četiri originalne fotografije; pri smanjenom kretanju ostaje miran i može se pregledati horizontalno. Programske kartice imaju četiri kolone na većim, dve na srednjim i jednu na uskim ekranima.

## Provera prve četiri naknadne korekcije

Ovaj pregled prethodi sledećim korekcijama hijerarhije dugmadi i uklanjanju kontrole pauze.

- Transparentni PNG ima alfa kanal i čuva proporcije 349:93. Logo je pregledan na krem i tamnoj podlozi, a bele podloge njegovih kontejnera su uklonjene.
- Svih pet glavnih dugmadi koristi zajednički stil. Osnovna boja je `#25B4BC`, hover `#087D84`, a unutar CLIL i završnog tirkiznog bloka `#FFD56A`.
- Na 390 i 1440 px proverena su oba smera galerije, širina ponovljenih grupa, isti prikaz neposredno pre i posle granice ciklusa, pauza i nastavak, otvaranje vizuelne kopije i vraćanje fokusa na original.
- Tastaturom se prolazi kroz osam različitih fotografija, bez duplih stavki; svaka fokusirana fotografija ostaje vidljiva. Dijalog i reduced-motion prikaz i dalje rade.
- Sve tri kartice novosti imaju okvir od 1 px, zaobljenje 26 px i fotografiju uklopljenu u okvir. Pregledane su na 390 i 1440 px.
- Nakon ovih izmena ponovo prolaze lint, produkcioni build i funkcionalna provera na svih pet ciljnih širina. Nema JavaScript grešaka u pregledanim tokovima.

## Priprema za prezentaciju i poslednje korekcije

- Uklonjena je kontakt traka iznad footera i broj pored završnog dugmeta. Footer sadrži oba telefona, e-mail, adresu i radno vreme.
- Spoljni linkovi, telefon i e-mail nemaju aktivan `href`; provereni klikovi ne menjaju stranicu i ne otvaraju druge tabove. Lokalni fragmenti ostaju aktivni.
- Na svih pet ciljnih širina provereno je da granice oba galerijska reda tačno prate zajednički kontejner i da nema horizontalnog preliva stranice. Oba smera i neprimetan spoj petlje prolaze ponovnu proveru.
- Uklonjeno je dugme za pauzu. Uvećavanje, tastatura, povratak fokusa i miran prikaz uz smanjeno kretanje i dalje rade.
- Sva tri primarna dugmeta sada glase „Pozovite nas”, nemaju strelicu, imaju zaobljenje 15 px i jednake leve/desne unutrašnje razmake. Ikonica telefona nema dodatnu levu marginu. Stavka „Kontakt” vodi na kontakt sekciju.
- Galerija i CLIL koriste sekundarni tekstualni stil. CLIL link ima tekst, strelicu i donju liniju `#FFD56A`; završni primarni CTA zadržava popunu `#FFD56A` i pri hover-u.
- Ponovljeni lint i produkcioni build prolaze. Nema JavaScript grešaka u pregledanim tokovima. Poslednja axe provera prezentacione verzije na 390/1440 px i u otvorenom dijalogu nema prijavljenih kršenja.
- Posle prijave da je CLIL link i dalje taman, direktno je proverena aktivna razvojna verzija na `localhost:3000`. Ona je služila CSS bez poslednjeg pravila za boju. Nakon osvežavanja pravila, tekst, SVG strelica i donja linija imaju `rgb(255, 213, 106)` u običnom i hover stanju na 390 i 1440 px. Sačuvani su pregledi `previews/clil-390.png` i `previews/clil-1440.png`.

## Sačuvani pregledi

Završni mobilni CTA je proširen na 100% širine tekstualnog dela kontakt bloka. Na 360 i 390 px izmerena je jednaka širina dugmeta i sadržaja. „Sve novosti i priče” je ispod svih kartica i centrirano na svih pet ciljnih širina; stari uvodni tekst iz zaglavlja novosti je uklonjen. Nema horizontalnog preliva ni JavaScript grešaka, a lint i build prolaze. Pregledi novosti i kontakt sekcije su osveženi.

Poslednja korekcija mobilnog zaglavlja proverena je direktno u aktivnoj razvojnoj verziji na svih pet ciljnih širina. Na mobilnim širinama zaglavlje sadrži logo i burger, burger ima 15 px zaobljenje, a meni sadrži primarni CTA širine tačno 90% ekrana, bez prikaza ranijeg broja telefona. Otvaranje, Escape, povratak fokusa, Kontakt navigacija i prezentaciono isključen poziv rade. Desktop CTA ostaje vidljiv. Novi naslov „Dva prostora. Ista ljubav, ista pažnja.” provereno je ispisan. Nema horizontalnog preliva ni JavaScript grešaka; lint i build prolaze. Razvojni server je ponovo pokrenut da bi prestao da prikazuje zastareli CSS.

- [Otvoren mobilni meni](previews/mobile-menu-390.png)
- [Novi naslov na telefonu](previews/locations-title-390.png)
- [Novi naslov na računaru](previews/locations-title-1440.png)

- [Cela početna na računaru](previews/desktop.png)
- [Cela početna na telefonu](previews/mobile.png)
- [Hero na računaru](previews/desktop-hero.png)
- [Hero na telefonu](previews/mobile-hero.png)
- [Nova galerija na računaru](previews/gallery-1440.png)
- [Nova galerija na telefonu](previews/gallery-390.png)
- [Kartice novosti na računaru](previews/news-1440.png)
- [Kartice novosti na telefonu](previews/news-390.png)

## Kartice ključnih prednosti — 23. novembar 2026.

- Tri kartice odmah navode sertifikat međunarodne Eko-škole, CLIL metodu učenja i stručni tim sa pedagogom, psihologom, logopedom i doktorom, prema dostavljenom klijentovom mejlu.
- Dodate su ikonice sertifikata i tima. Opisi koriste 14 px na telefonu i velikom ekranu, odnosno 13 px na kompaktnom desktop prikazu.
- U aktivnoj razvojnoj verziji proverene su širine 360, 390, 768, 1024 i 1440 px. Svi tekstovi su potpuni, bez odsecanja i horizontalnog preliva; nema JavaScript grešaka u ovim pregledima. Vizuelno su pregledane kartice na 390 i 1440 px.
- `npm run lint` i `npm run build` prolaze. Razvojni server je ponovo pokrenut radi učitavanja poslednjih CSS izmena.

## CLIL i Eko-škola u zajedničkom bloku — 24. novembar 2026.

- Tirkizni blok sada ima dve celine, sa CLIL sadržajem levo i Eko-školom desno. Svaki sekundarni link je ispod pripadajućeg teksta, a linkovi su poravnati na dnu u prikazu sa dve kolone.
- Proverene su širine 360, 390, 768, 1024 i 1440 px. Na telefonu su celine jedna ispod druge; nema odsečenog sadržaja, horizontalnog preliva ili JavaScript grešaka u pregledima.
- Vizuelno su pregledani prikazi na 390, 768 i 1440 px. Oba linka zadržavaju žutu boju `#FFD56A` i prezentaciono isključena spoljna odredišta.
- `npm run lint` i `npm run build` prolaze. Razvojni keš je osvežen da aktivni prikaz učita novi raspored.

## Preostalo za konačan sadržaj i narednu fazu

Fotografije aktivnosti i druženja za hero nisu dostavljene. Identitet fotografija oba objekta, nazivi i uzrasti programa i kontakt podaci čekaju potvrdu. Oznake radnog sadržaja vidljive su na stranici. Izvori su u [ASSETS.md](ASSETS.md).

Ostale unutrašnje stranice, harmonike programa, Sanity sadržaj, stvarno slanje kontakt forme i javno lansiranje pripadaju ostatku projekta. Kontakt stranica je dodata u sledećem pregledu. Početna trenutno koristi arhivske objave i lokalne fotografije; spoljni linkovi su privremeno isključeni za prezentaciju. Radna verzija ima noindex/nofollow.

## Kontakt stranica — 24. novembar 2026.

Obim: lokalni `/kontakt/` i produkcioni statički izvoz `/vrtic_panoramica/kontakt/`. Objava nije pokrenuta.

- `npm.cmd run lint` i `npm.cmd run build` prolaze, bez prijavljenih upozorenja u završnom build-u. Izvoz uključuje početnu i kontakt stranicu. Tailwind loader se primenjuje samo na običan CSS; CSS Modules koristi ugrađenu Next.js obradu.
- Chrome Headless Shell / Playwright, Windows: razvojni prikaz i statički izvoz provereni su na 360, 390, 768, 1024 i 1440 px. Širina dokumenta jednaka je širini prikaza, bez horizontalnog preliva. Sve lokalne fotografije učitane su bez greške.
- Kontakt je dostupan iz desktop i mobilnog menija. Povratak ka programima na početnoj i ponovno otvaranje Kontakta rade sa produkcionim prefiksom. Mobilni meni se zatvara navigacijom i tasterom Escape, koji vraća fokus na burger. Aktivna stranica označena je atributom `aria-current`.
- Provereni su sva četiri obavezna polja, prazan unos, samo razmaci, neispravan e-mail i telefon, fleksibilan međunarodni telefon i očuvan unos. Fokus se prebacuje na prvo neispravno polje. Ispravan unos daje obaveštenje da poruka nije poslata; potvrđeno je da nema POST zahteva aplikaciji i da podaci ostaju u formi.
- Automatizovana axe-core provera kontakt stranice sa popunjenom formom, na 390 i 1440 px u razvojnom i produkcionom prikazu, ne prijavljuje kršenja WCAG 2 A/AA, WCAG 2.1 AA i best-practice pravila. Ovo nije potpuna provera niti sertifikacija. Mali naslov na zelenoj pozadini potamnjen je radi kontrasta.
- Oba objekta imaju istu adresu po korisnikovoj odluci. Google embed sa izvornog sajta prikazuje Vojvode Stepe 363 sa markerom; oba iframe-a imaju različite opisne naslove, rezervisanu visinu i odloženo učitavanje. Prikaz mapa zavisi od Google servisa i mreže. Za mrežnu proveru u ovom lokalnom headless okruženju korišćen je kontekst `ignoreHTTPSErrors`; to nije podešavanje aplikacije.
- Dodatno su na 390 i 1440 px provereni prikaz sa uključenim animacijama, otkrivanje svih sekcija pri skrolu, učitane mape oba objekta i redosled Tab kretanja kroz četiri polja. Nema JavaScript grešaka. Pregledi mapa: [računar](previews/contact-page-maps-1440.png) i [telefon](previews/contact-page-maps-390.png).
- Pozivi, e-mail i izdvojeni spoljni linkovi ostaju prezentaciono isključeni. Kontakt stranica nasleđuje `noindex/nofollow`. Ugrađene mape su aktivne.
- Kontakt forma još nema serversku obradu. Isporuka e-maila, serverska validacija, ograničenje učestalosti i stvarna antispam obrada nisu provereni niti predstavljeni kao završeni; zahtevaju potvrđenog primaoca i servis.

Sačuvani pregledi: [Kontakt na računaru](previews/contact-page-1440.png), [Kontakt na telefonu](previews/contact-page-390.png), [prvi ekran na računaru](previews/contact-page-top-1440.png), [prvi ekran na telefonu](previews/contact-page-top-390.png).

## Naš mali svet, objekti i ishrana — 24. novembar 2026.

Obim: tri nove lokalne stranice, `/o-vrticu/`, `/objekti/` i `/ishrana/`, sa zajedničkim CTA-om, zaglavljem i footer-om. Korisnik je odobrio demo sadržaj za prikaz koncepta pre dostavljanja konkretnih podataka klijenta.

- `npm.cmd run lint` i `npm.cmd run build` prolaze. Statički izvoz uključuje svih pet izrađenih stranica. Postojeća konfiguracija za GitHub Pages je očuvana.
- Razvojni prikaz i produkcioni statički izvoz provereni su u Chromium-u na 360, 390, 768, 1024 i 1440 px. Sve tri nove stranice vraćaju 200, fotografije su učitane, a širina dokumenta odgovara širini ekrana. Svaka ima jednu glavnu temu i završni CTA kao poslednju sekciju sadržaja.
- Provereni su stvarni prelazi kroz sve tri stavke u desktop i mobilnom meniju, oznake aktivne stranice, zatvaranje menija, Escape i povratak fokusa. Interni linkovi, fragmenti, footer link ka timu i povratak na vrh rade i pod produkcionim prefiksom `/vrtic_panoramica`.
- Sekcija `#tim` sadrži vaspitače i četiri kartice potvrđenih stručnih uloga. Imena i portreti nisu izmišljeni. Oba objekta imaju zaseban opis, demo uzraste i aktivnosti, po tri fotografije i ugrađenu mapu. Adrese se dele sa Kontakt stranicom kroz `app/data/locations.ts`.
- Google mape oba objekta učitane su i vizuelno pregledane na 390 i 1440 px. U početnoj ograničenoj mrežnoj proveri pojavio se `ERR_NETWORK_ACCESS_DENIED`; završna provera sa dozvoljenim mrežnim pristupom prolazi. Mape koriste postojeći Google embed i odloženo učitavanje. Prikaz u snimku cele dugačke stranice može ostati prazan kada iframe nije u vidljivom delu; zasebni snimci mapa prikazuju stvarno učitane mape.
- Jelovnik ima pet radnih dana, semantički označena zaglavlja redova i kolona, vidljiv naslov i objašnjenje da je demo. Na uskim ekranima tabela se pomera unutar fokusabilnog kontejnera; proveren je i pomeraj strelicom tastature. Stranica nema horizontalni preliv.
- Automatizovane axe-core provere sve tri stranice na 390 i 1440 px, u razvojnom prikazu i statičkom izvozu, ne prijavljuju kršenja WCAG 2 A/AA, WCAG 2.1 AA i best-practice pravila. Sitni tirkizni tekst na zelenim podlogama potamnjen je radi kontrasta. Ovo nije potpuna ručna provera niti sertifikacija.
- Na 390 i 1440 px dodatno su proverene uključene animacije: sve sekcije se otkrivaju pri skrolovanju, a desktop podmeni radi tasterom Enter i zatvara se tasterom Escape uz vraćanje fokusa. Provereni su i miran reduced-motion prikaz i dostupnost početne i Kontakt stranice posle promena zajedničke navigacije. Nema JavaScript grešaka u pregledanim tokovima.
- Pozivi i e-mail ostaju prezentaciono isključeni. Novi sadržaj nasleđuje `noindex/nofollow`. Jelovnik, demo uzrasti, aktivnosti i raspodela fotografija objekata čekaju konačne materijale; ništa od toga nije povezano sa CMS-om ili predstavljeno kao aktuelan zvanični plan.

Pregledi: [Naš mali svet, računar](previews/o-vrticu-page-1440.png), [telefon](previews/o-vrticu-page-390.png); [objekti, računar](previews/objekti-page-1440.png), [telefon](previews/objekti-page-390.png); [ishrana, računar](previews/ishrana-page-1440.png), [telefon](previews/ishrana-page-390.png); [tim](previews/tim-1440.png). Zasebni prikazi mapa: [Panoramica na telefonu](previews/objekti-panoramica-map-390.png), [Junior na računaru](previews/objekti-panoramica-junior-map-1440.png).

## Tim po profesijama i stranica Eko-škole — dopuna 24. novembra 2026.

- Na stranici o vrtiću profesije se sada prikazuju jedna ispod druge. Svaka ima naziv i opis, a zatim listu zaposlenih. Koncept prikazuje svih 12 demo članova: šest vaspitača, dva pedagoga, jednog psihologa, dva logopeda i jednog doktora. Imena su označena kao demo; kartice nemaju ograničenje broja ili skrivene članove.
- Na 360, 390, 768, 1024 i 1440 px provereni su svi članovi i njihov raspored ispod opisa pripadajuće profesije. Profesije se ne mešaju između redova; na telefonu članovi imaju jednu kolonu. Nema horizontalnog preliva.
- Dugme u sekciji `#eko-skola` vodi na `/eko-skola/`, a nova stranica ima povratak ka timu i zajednički završni CTA. Obe putanje i oznaka aktivne stranice u footer-u proverene su i u produkcionom izvozu pod `/vrtic_panoramica`. I početna vodi na novu stranicu.
- `npm.cmd run lint` i `npm.cmd run build` prolaze. Izvoz uključuje svih šest izrađenih stranica. Nema JavaScript grešaka u pregledanim tokovima.
- Axe-core provere stranice o vrtiću i nove Eko-škole, na 390 i 1440 px u razvojnom prikazu i statičkom izvozu, nemaju prijavljena kršenja WCAG 2 A/AA, WCAG 2.1 AA i best-practice pravila. To nije potpuna provera pristupačnosti ili sertifikacija.
- Izvori opšteg opisa Eko-škole i status demo imena evidentirani su u `ASSETS.md`; članovi se menjaju u `app/data/team.ts`. Portreti nisu dodavani.

Pregledi: [tim na računaru](previews/tim-1440.png), [tim na telefonu](previews/tim-390.png), [novo dugme](previews/eco-button-390.png), [Eko-škola na računaru](previews/eko-skola-page-1440.png) i [na telefonu](previews/eko-skola-page-390.png).

## Kontinuitet Eko-sekcije i portreti preko visine kartica — 24. novembar 2026.

- Eko-predstavljanje stranice o vrtiću sada koristi istu komponentu kao početna i programi. Proverene su tirkizna pozadina `#25B4BC`, krem podloga logotipa i žuta boja `#FFD56A` teksta, strelice i donje linije linka. Link je tekstualan, bez posebne popune, prema poslednjem vizuelnom zahtevu korisnika.
- U završnom razvojnom prikazu naslov ima iste stilove kao na početnoj. Razvojni server je osvežen jer je prethodno prikazivao staru verziju globalnog CSS-a. Klik na „O našoj Eko-školi” vodi na ispravnu lokalnu stranicu.
- Svih 12 članova ima lokalnu demo fotografiju. Na 360, 390, 768, 1024 i 1440 px izmereno je da fotografija prati celu unutrašnju visinu i levu ivicu kartice, bez unutrašnjeg razmaka. Tekst ostaje desno; nema horizontalnog preliva ili JavaScript grešaka.
- Fotografije su vizuelno pregledane na telefonu i računaru, uz korekciju kadra jednog portreta. Demo status i izvori dokumentovani su u `ASSETS.md`. Ukupna veličina 12 WebP portreta je približno 319 kB; učitavaju se lokalno, bez zahteva ka Pexels-u tokom posete sajtu.
- Lint i produkcioni build prolaze. Pregledi `eco-button-390.png`, `eco-button-1440.png`, `tim-390.png`, `tim-1440.png` i cele stranice o vrtiću osveženi su nakon završne korekcije. Ova provera potvrđuje traženi vizuelni kontinuitet i raspored, a ne predstavlja novu potvrdu potpune pristupačnosti.


## ?etiri stranice programa ? 24. novembar 2026.

Obim: ?Programi? u navigaciji, aktivne kartice po?etne i ?etiri stati?ki generisane stranice `/programi/[slug]/`, sa opisima, ciljevima, primerima aktivnosti, CLIL/Eko blokom, preostala tri programa i zajedni?kim zavr?nim CTA-om. Zasebna CLIL stranica ostavljena je za kasnije; postoje?a Eko stranica je sa?uvana.

- `npm.cmd run lint` i `npm.cmd run build` prolaze. Sve ?etiri rute uklju?ene su u stati?ki izvoz. Nije pokrenuta objava.
- Chrome / Playwright na Windows-u: sva ?etiri programa proverena su na 360, 390, 768, 1024 i 1440 px u razvojnom prikazu i produkcionom izvozu, ukupno 40 pregleda. Rute vra?aju 200, svaka ima jednu glavnu temu, sopstven naslov i opis, u?itane slike i tri ispravna linka ka drugim programima. Nema horizontalnog preliva.
- Stvarni prelazi sa svake kartice po?etne, klik po celoj kartici, Enter na karticama drugih programa, povratak preko desktop i mobilne navigacije na `#programi`, Escape i vra?anje fokusa provereni su na 390 i 1440 px u oba okru?enja. Produkcioni prefiks `/vrtic_panoramica` ostaje u odredi?tima.
- CLIL i Eko blok je dostupan na svakom programu. CLIL link nema izlazni `href` i ima obja?njenje da detaljna stranica tek dolazi; Eko link otvara sa?uvanu lokalnu stranicu. Telefon i e-mail ostaju prezentaciono neaktivni.
- Provereni su miran reduced-motion prikaz, otkrivanje svih sekcija sa uklju?enim animacijama i 404 za nepoznat program u razvoju. Nema JavaScript gre?aka u pregledanim tokovima. Next.js u razvoju zadr?ava skrivene prethodne stranice; provere tokom navigacije uzimaju u obzir samo vidljiv sadr?aj.
- Axe-core provere sva ?etiri programa na 390 i 1440 px u oba okru?enja proveravaju WCAG 2 A/AA, WCAG 2.1 AA i best-practice pravila. Prema poslednjoj vizuelnoj odluci iz PRD-a 29, ?uti sekundarni link ostaje direktno na tirkiznoj podlozi; axe prijavljuje njegov kontrast od oko 1,79:1. Ova odluka je zadr?ana i nije predstavljena kao zadovoljen zahtev kontrasta. Ostali provereni kriterijumi ne prijavljuju kr?enja. Ovo nije potpuna sertifikacija pristupa?nosti.
- Tekstovi, ciljevi i aktivnosti ozna?eni su kao koncept do potvrde vrti?a. CLIL blok govori o ustanovi i ne tvrdi da metoda obuhvata sve uzraste.

Pregledi: [prvi program, ra?unar](previews/program-prvi-mali-koraci-page-1440.png), [telefon](previews/program-prvi-mali-koraci-page-390.png), [pred?kolski program](previews/program-spremni-za-novi-svet-top-390.png), [drugi programi](previews/program-related-1440.png) i [CLIL/Eko blok](previews/program-learning-390.png).

## CLIL stranica — 24. novembar 2026.

- Nova `/clil/` stranica ima objašnjenje pristupa, četiri koraka rada, šest koristi, tri ilustrativna primera i četiri česta pitanja roditelja. Završni CTA koristi zajedničku komponentu.
- `npm.cmd run lint` i `npm.cmd run build` prolaze. CLIL je uključen u statički izvoz, uz postojeće stranice i produkcioni prefiks `/vrtic_panoramica`.
- Razvojna verzija i produkcioni statički izvoz provereni su u Chromium-u na 360, 390, 768, 1024 i 1440 px. Stranica vraća 200, ima jedan glavni naslov, nema horizontalnog preliva, neispravnih lokalnih fragmenata ili JavaScript grešaka. Sve lokalne slike su učitane.
- Sva četiri FAQ odeljka proverena su tasterom Enter za otvaranje i zatvaranje. Provereni su mobilni meni, Escape i vraćanje fokusa, miran reduced-motion prikaz i otkrivanje svih sekcija sa uključenim animacijama na 390 i 1440 px.
- Stvarni prelazi „Šta je CLIL?” sa početne i sva četiri programa otvaraju novu stranicu i u statičkom izvozu. Linkovi imaju odredište i nisu označeni kao neaktivni; ranija poruka o budućoj stranici uklonjena je. Footer označava CLIL kao aktuelnu stranicu.
- Praktični primeri i koristi opisani su kao mogućnosti pristupa; aktuelni uzrast, grupe i raspored potvrđuje vrtić. Izvori su evidentirani u `ASSETS.md`. Pozivi i e-mail zadržavaju prezentacioni režim; ova izmena nije objava sajta ili nova sertifikacija pristupačnosti.

Pregledi: [CLIL na računaru](previews/clil-page-1440.png), [CLIL na telefonu](previews/clil-page-390.png), [prvi ekran na računaru](previews/clil-page-top-1440.png) i [prvi ekran na telefonu](previews/clil-page-top-390.png).

## Eko-škola prema strukturi CLIL stranice — 24. novembar 2026.

- Postojeća `/eko-skola/` proširena je na uvod, tirkizni prikaz programa sa originalnim logotipom, četiri koraka jedne aktivnosti, šest koristi, tri ilustrativna primera, četiri česta pitanja roditelja i zajednički završni CTA. Saradnja sa porodicom ostaje u sadržaju koristi i pitanja.
- CLIL i Eko-škola sada dele `app/components/learning-page.module.css`. Na 390 i 1440 px upoređeni su izračunati stilovi uvodnog bloka, koraka, kartica koristi, primera i FAQ-a: rasporedi, razmaci, zaobljenja i boje odgovaraju. Tirkizna je `#25B4BC`, a sekundarni link je `#FFD56A` bez posebne popune, prema korisnikovom zahtevu.
- `npm.cmd run lint` i `npm.cmd run build` prolaze. Obe stranice su uključene u statički izvoz sa postojećim prefiksom `/vrtic_panoramica`.
- Eko-škola je proverena u Chromium-u na 360, 390, 768, 1024 i 1440 px, u razvojnoj verziji i produkcionom izvozu. Rute vraćaju 200, postoji jedan glavni naslov, slike se učitavaju, svi lokalni fragmenti postoje i nema horizontalnog preliva ili JavaScript grešaka u pregledanim tokovima.
- Četiri FAQ odeljka rade tasterom Enter. Provereni su mobilni meni, Escape i povratak fokusa, smanjene animacije i otkrivanje sadržaja sa uključenim animacijama na 390 i 1440 px.
- Stvarni prelazi ka Eko-školi sa početne, stranice o vrtiću i sva četiri programa rade u oba okruženja. Footer označava Eko-školu kao aktuelnu stranicu. CLIL je ponovo proveren u produkcionom izvozu na svih pet širina posle izdvajanja zajedničkih stilova; postojeći sadržaj, pitanja i linkovi rade.
- Vizuelno su pregledani prvi ekran na telefonu i računaru, puna mobilna stranica, koraci rada i kartice primera. Četiri koraka predstavljaju primer toka jedne aktivnosti, ne zvaničnu metodologiju programa u sedam koraka. Izvori i status ilustrativnih aktivnosti evidentirani su u `ASSETS.md`; konkretne projekte i fotografije dostavlja vrtić. Ovo nije objava sajta ni nova sertifikacija pristupačnosti.

Pregledi: [Eko-škola na računaru](previews/eko-skola-page-1440.png), [Eko-škola na telefonu](previews/eko-skola-page-390.png), [prvi ekran na računaru](previews/eko-skola-page-top-1440.png) i [prvi ekran na telefonu](previews/eko-skola-page-top-390.png).

## Novosti, pojedinačne priče i galerija po objektima — 24. novembar 2026.

- Napravljene su `/novosti/`, tri stranice `/novosti/[slug]/` i `/galerija/`. Novosti čuvaju arhivske datume; tela tekstova su vidljivo označeni demo primeri. Galerija ima 12 fotografija i dva nezavisna filtera: objekat i kategorija. Raspodela fotografija po objektima je označena kao demo.
- Lint i produkcijski build prolaze. Sve rute su uključene u statički izvoz sa prefiksom `/vrtic_panoramica`; Sanity integracija i objavljivanje nisu pokrenuti.
- Chromium provere na 360, 390, 768, 1024 i 1440 px obuhvatile su svih pet novih stranica, u razvojnom prikazu i statičkom izvozu: 50 provera stranica, bez horizontalnog preliva, neispravnih slika, lokalnih fragmenata ili JavaScript grešaka. Provereni su naslovi, datumi, povezane objave, zajednički CTA i `noindex` za radni prikaz.
- U oba okruženja provereno je ukupno 120 kombinacija galerije, uključujući kategorije za sve objekte i svaku kategoriju oba objekta. Brojači i fotografije odgovaraju filterima; promena ne otvara novu stranicu. Uvećanje prikazuje samo filtrirane fotografije. Provereni su strelice, dugmad, kružni prelaz, Escape, vraćanje fokusa, Tab i zaključavanje skrolovanja. Kod jednog rezultata nema dugmadi za listanje.
- Stvarni prelazi sa početne, naslova blog kartica, putanje stranice, desktop i mobilnog menija i footera provereni su na 390 i 1440 px, u oba okruženja. Galerija početne zadržava osam fotografija i ispravno uvećanje. Nepostojeći blog vraća 404; izvezeni blog fajlovi postoje.
- Axe-core provere pet stranica i otvorenog galerijskog dijaloga na telefonu i računaru, u oba okruženja, nisu prijavile kršenja proveravanih WCAG 2 A/AA, WCAG 2.1 AA i best-practice pravila. Ovo je ograničena automatska provera, ne potpuna sertifikacija pristupačnosti.
- Vizuelno su pregledani lista novosti, pojedinačna priča, galerija i izabrani Junior objekat. Naslov uvećane fotografije ima zaseban stil: 16 px na telefonu i 22 px na računaru. Izvori četiri novih demo fotografija i budući Sanity obim zabeleženi su u dokumentaciji.

Pregledi: [novosti na računaru](previews/novosti-page-1440.png), [novosti na telefonu](previews/novosti-page-390.png), [pojedinačna priča](previews/blog-page-1440.png), [galerija](previews/galerija-page-1440.png), [Junior na telefonu](previews/galerija-junior-390.png) i [uvećana fotografija](previews/galerija-junior-lightbox-390.png).

## Panoramica logo bez Eco-Schools oznake — 24. novembar 2026.

- Zaglavlje i footer svih stranica koriste zajednički `PanoramicaLogo`. Prikazuje se samo Panoramica deo izvornog transparentnog logotipa, uz sačuvane proporcije, slogan i kompletan točak. Alt opis više ne uključuje Eco-Schools.
- `npm run lint` i `npm run build` prolaze. U Chromium-u je pregledano svih 16 sadržajnih stranica statičkog izvoza na 360, 390, 768, 1024 i 1440 px: ukupno 80 provera, bez horizontalnog preliva ili JavaScript grešaka. Provereni su logo pre i posle skupljanja sticky zaglavlja, footer, učitavanje slike i kadar koji isključuje celu Eco-Schools oznaku.
- Zaseban `eco-schools-logo.png` se učitava i ostaje vidljiv na početnoj, stranici o vrtiću, sva četiri programa i stranici Eko-škole. Proverena je i razvojna verzija početne, stranice o vrtiću i Eko-škole na svih pet širina: još 15 provera.
- Vizuelno su pregledani zaglavlje i footer na 390 i 1440 px. Izvorne slike su sačuvane, a način prikaza dokumentovan u `ASSETS.md`.

Pregledi: [zaglavlje na računaru](previews/panoramica-logo-header-1440.png), [zaglavlje na telefonu](previews/panoramica-logo-header-390.png), [footer na računaru](previews/panoramica-logo-footer-1440.png) i [footer na telefonu](previews/panoramica-logo-footer-390.png).

## Zajednički CLIL/Eko blok na stranici o vrtiću — 24. novembar 2026.

- Samostalni Eko blok zamenjen je istom komponentom `LearningFeatures` sa početne. Ostaje pre tima, sa CLIL-om levo i Eko-školom desno na računaru i vertikalnim prikazom na telefonu. Naslovi na ovoj stranici koriste h2, dok početna i programi zadržavaju h3.
- `npm.cmd run lint` i `npm.cmd run build` prolaze. Razvojna verzija i statički izvoz provereni su u Chromium-u na 360, 390, 768, 1024 i 1440 px. Sadržaj i izračunati stilovi bloka odgovaraju početnoj; nema horizontalnog preliva ili JavaScript grešaka u pregledanim tokovima.
- Oba linka proverena su tasterom Enter i otvaraju `/clil/` i `/eko-skola/`, uključujući produkcioni prefiks. Fragmenti `#clil` i `#eko-skola` postoje jednom, a svih 12 članova tima i dalje se prikazuje. Vizuelno su pregledani blokovi na telefonu i računaru.

Pregledi: [zajednički blok na računaru](previews/about-learning-1440.png) i [na telefonu](previews/about-learning-390.png).

## Fotografije aktivnosti i objedinjeni filteri — 24. novembar 2026.

- Eko-škola i CLIL imaju po tri demo fotografije neposredno pre `#pitanja`. Svih šest zapisa nalazi se i u glavnoj galeriji, bez dupliranih unosa. Provereni su identični izvori fotografija u oba prikaza i oznake demo statusa.
- Panel „Filteri galerije” obuhvata objekat, vrstu sadržaja, sažetak izbora, broj rezultata i poništavanje. Galerija ima 16 fotografija, po osam po objektu; kategorije imaju osam prostora, šest aktivnosti i dva događaja. Brojači prate izabrani objekat.
- `npm.cmd run lint` i `npm.cmd run build` prolaze. Lint prijavljuje jedno ranije postojeće upozorenje za neiskorišćeni `assert` u lokalnom `.work/about-learning-shots.mjs`; nema novih grešaka ili upozorenja u izmenjenim komponentama. Produkcioni izvoz sadrži nove fotografije i čuva prefiks `/vrtic_panoramica`.
- U Chromium-u su CLIL, Eko-škola i Galerija provereni na 360, 390, 768, 1024 i 1440 px, u razvojnoj verziji i statičkom izvozu: 30 prikaza bez horizontalnog preliva, neispravnih slika ili JavaScript grešaka. U oba okruženja proverene su sve kombinacije tri objekta i četiri kategorije, ukupno 120 kombinacija, sa tačnim brojem rezultata i vraćanjem na sve fotografije.
- Na telefonu i računaru provereni su otvaranje tematskih fotografija tasterom Enter, prethodna/sledeća fotografija, kružni prelaz, Escape, Tab/Shift+Tab, zaključavanje skrolovanja i vraćanje fokusa. U glavnoj galeriji uvećanje prati rezultate oba filtera. FAQ i dalje radi tastaturom. Galerija početne zadržava osam fotografija i listanje.
- Axe-core provere novih tematskih sekcija, panela filtera i rezultata galerije na 390 i 1440 px, u oba okruženja, nisu prijavile kršenja proveravanih WCAG 2 A/AA, WCAG 2.1 AA i best-practice pravila. Provera je ograničena na izmenjene delove; ne predstavlja sertifikaciju celog sajta.
- Vizuelno su pregledane obe tematske sekcije i objedinjeni filteri. Provereni su i otkrivanje novog sadržaja uz uključene animacije i miran prikaz uz smanjeno kretanje. CMS povezivanje i objavljivanje nisu pokrenuti.
- Posle mobilne korekcije, Galerija je ponovo proverena na svih pet širina u razvojnom i produkcionom prikazu. Na 360 i 390 px početni panel zauzima manje od 120 px visine; ikonica otvara/zatvara filtere klikom i tasterom Enter. `aria-expanded`, čuvanje oba izbora pri zatvaranju, oznaka aktivnih filtera i broj rezultata rade. Na 768, 1024 i 1440 px filteri ostaju otvoreni. Provere kombinovanja, poništavanja, uvećanja i pristupačnosti izmenjenog panela ponovo prolaze.

Pregledi: [Eko fotografije](previews/eko-skola-activity-gallery-1440.png), [CLIL fotografije](previews/clil-activity-gallery-1440.png), [CLIL na telefonu](previews/clil-activity-gallery-390.png), [filteri na računaru](previews/gallery-filters-1440.png), [sklopljeni filteri na telefonu](previews/gallery-filters-390.png) i [otvoreni filteri na telefonu](previews/gallery-filters-open-390.png).

## Sklopive grupe mobilnog menija — 24. novembar 2026.

- Mobilna navigacija ima četiri glavne stavke kao desktop. „O vrtiću” otvara tri, a „Život u vrtiću” dve podstavke, ispod svog naslova. Otvaranje druge grupe sklapa prethodnu; zatvaranje menija i izbor linka vraćaju sklopljeno stanje.
- Chromium provere razvojne verzije i statičkog izvoza obuhvataju 360, 390, 768, 960, 1024 i 1440 px. Provereni su dodir, Enter, razmak, Tab, Escape i vraćanje fokusa, klik izvan menija, svih sedam navigacionih odredišta i oznaka aktuelne stranice. Nema horizontalnog preliva ni JavaScript grešaka u pregledanim tokovima.
- Provereno je da otvorene podstavke pomeraju naredne stavke naniže. Na ekranu visine 500 px meni se pomera unutar raspoloživog prostora i dugme „Pozovite nas” ostaje dostupno. Escape zatvara vidljivu grupu i nakon promene između mobilne i desktop širine.
- Axe-core provera zaglavlja na 390 i 1440 px, u oba okruženja, nema prijavljenih kršenja proveravanih WCAG 2 A/AA, WCAG 2.1 AA i best-practice pravila. Ovo je ograničena provera izmenjene navigacije.
- Produkcioni build i lint prolaze. Ostaje jedno ranije postojeće lint upozorenje za neiskorišćeni `assert` u `.work/about-learning-shots.mjs`; izmenjene komponente nemaju nova upozorenja.

Pregledi: [glavne stavke na telefonu](previews/mobile-menu-390.png) i [otvorene podstavke](previews/mobile-menu-open-390.png).

- Posle dizajnerske korekcije uklonjena je zelena pozadina cele grupe. Na 390 px vizuelno je potvrđena zajednička krem podloga; posle dodira linka i ponovnog otvaranja menija samo aktuelna podstavka ima zelenu pozadinu. Ostale podstavke ostaju bez popune. Pregled otvorenog menija je osvežen. Build i lint prolaze, uz isto ranije postojeće upozorenje.

## Hero i šest posebnosti — 27. novembar 2026.

- Hero koristi doslovno traženi naslov i uvodni tekst. Tri ranije kartice i zajednički tirkizni CLIL/Eko blok zamenjeni su jednom novom sekcijom na početnoj. Ista komponenta prikazuje se na stranici o vrtiću i svim četiri programa, bez ponavljanja sekcije na istoj stranici.
- Chromium provera statičkog izvoza sa prefiksom `/vrtic_panoramica` obuhvata početnu, stranicu o vrtiću, četiri programa i tri nove uvodne stranice na 360, 390, 768, 1024 i 1440 px: **45 prikaza**. Svi vraćaju 200, imaju jedan glavni naslov, bez dupliranih ID oznaka, horizontalnog preliva, neispravnih slika ili JavaScript grešaka. Svaka zajednička sekcija ima tačno šest kartica i ista odredišta.
- Proverene su dve široke i četiri manje kartice na računaru, dve kolone na tabletu i jedna na telefonu. Sve četiri demo fotografije imaju vidljivu oznaku; originalni Eco-Schools logo ostaje na Eko kartici. Svih 12 demo članova tima ostaje na stranici o vrtiću.
- Svih šest odredišta provereno je direktno i otvaranjem tastaturom na 390 i 1440 px, ukupno **12 provera Enter tasterom**, uz vidljiv fokus. CLIL i Eko vode na postojeće detaljne stranice, slana soba na postojeću priču, a biblioteka, kampovi i prespavanjac na nove uvodne stranice. Fotografije novih stranica i tekstovi označeni su kao demo/predlog.
- Axe-core provere Hero-a i nove sekcije na 390 i 1440 px nemaju prijavljenih kršenja proveravanih WCAG 2 A/AA, WCAG 2.1 AA i best-practice pravila. Ovo je ograničena automatska provera izmenjenih delova. Provereno je otkrivanje kartica pri skrolovanju sa uključenim animacijama i miran raspored uz smanjeno kretanje.
- Razvojni server dodatno vraća ispravne stranice sa novom sekcijom na svih šest izmenjenih ruta. `npm.cmd run build`, `npm.cmd run lint` i `git diff --check` prolaze. Lint zadržava ranije postojeće upozorenje za neiskorišćen `assert` u lokalnom `.work/about-learning-shots.mjs`; nema novih grešaka. CMS i objava nisu pokrenuti.

Pregledi: [nova sekcija na računaru](previews/experiences-1440.png), [nova sekcija na telefonu](previews/experiences-390.png), [Hero na računaru](previews/hero-welcome-1440.png) i [Hero na telefonu](previews/hero-welcome-390.png).

- Naknadna korekcija istog dana: svih šest kartica ima belu pozadinu `#FFFFFF` kroz zajednički stil. Izračunata boja proverena je na početnoj, stranici o vrtiću i četiri programa, na 390 i 1440 px (12 prikaza). Fotografije, raspored i sekundarni linkovi ostaju isti. Pregledi kartica su osveženi; build i lint prolaze, uz isto ranije postojeće lint upozorenje.

## Hero video — 27. novembar 2026.

- Dostavljeni WebM zamenjuje tri hero fotografije; poster ostaje tokom učitavanja i pri grešci snimka. Snimak ima VP9 video 1280 × 720 i Opus audio zapis, u trajanju od 11,042 sekunde.
- Chromium provere razvoja na `localhost:3000` i statičkog izvoza sa prefiksom `/vrtic_panoramica` prošle su na 360, 390, 768, 1024 i 1440 px. Potvrđeni su tiha automatska reprodukcija, ispravno dekodiranje videa, uključivanje i isključivanje zvuka, pauza/nastavak klikom i tastaturom i pauza/nastavak pri izlasku hero sekcije iz vidljivog dela stranice. Kontrole nemaju vidljiv tekst i ne prekrivaju sadržaj.
- Izračunate boje reči „Panoramica” i eyebrow-a proverene su kao `rgb(37, 180, 188)` u oba okruženja, prema poslednjoj korekciji. Razvojni server je restartovan jer je vraćao ranije keširane globalne stilove. Tamni preliv je dodatno ojačan iza teksta radi čitljivosti primarne tirkizne.
- Provereni su ponavljanje snimka, poster bez automatskog pokretanja uz smanjeno kretanje, pokretanje korisnikovom radnjom i pauziranje pri promeni sistemske postavke na smanjeno kretanje. Pri simuliranom neuspehu učitavanja ostaju poster i hero sadržaj, a neupotrebljive kontrole se uklanjaju. Obuhvaćena je i greška koja nastaje pre povezivanja React događaja.
- Nema horizontalnog preliva ili JavaScript grešaka u pregledanim tokovima. Ograničene axe-core provere hero sekcije na 390 i 1440 px nemaju prijavljenih kršenja proveravanih WCAG 2 A/AA, WCAG 2.1 AA i best-practice pravila. Ovo nije provera svih mogućih kadrova ili svih preglednika.
- `npm.cmd run build`, `npm.cmd run lint` i `git diff --check` prolaze. Lint zadržava ranije upozorenje za neiskorišćeni `assert` u `.work/about-learning-shots.mjs`; izmenjena komponenta nema novih upozorenja. Objavljivanje nije pokrenuto.

Pregledi: [hero sa videom na računaru](previews/hero-video-1440.png) i [hero sa videom na telefonu](previews/hero-video-390.png).

## Nova struktura stranica i Upis — 27. novembar 2026.

- `npm.cmd run build` prolazi sa svim novim statičkim rutama. `npm.cmd run lint` prolazi bez grešaka; ostaje jedno ranije upozorenje za neiskorišćen `assert` u `.work/about-learning-shots.mjs`. `git diff --check` nema prijavljenih grešaka. Razvojni `/upis/` vraća HTTP 200.
- Chromium provera produkcionog izvoza sa prefiksom `/vrtic_panoramica` pokriva 11 novih ili reorganizovanih stranica na 360, 390, 768, 1024, 1280 i 1440 px: **66 prikaza**. Svaki ima HTTP 200 i jedan glavni naslov; svi traženi fragmenti su prisutni, bez dupliranih ID oznaka, horizontalnog preliva ili JavaScript grešaka.
- Provereno je **1.390 internih linkova** kroz kompletan izvoz, uključujući odredišne stranice, fragmente i novi materijal za preuzimanje. Sačuvani su stari URL-ovi, obe lokacije i uvodni fragment o timu. Nova stranica tima prikazuje svih 12 demo zaposlenih.
- Meni je proveren klikom i tastaturom: Enter, razmak, Escape, vraćanje fokusa na burger, automatsko sklapanje druge grupe i zatvaranje pri izboru linka. Na 1280 i 1440 px nema preklapanja desktop stavki; do 1240 px koristi se sklopivi meni. FAQ se otvara tasterom Enter.
- Obe forme su proverene na svim navedenim širinama: obavezna polja, neispravan e-mail i telefon, datum u prošlosti, ispravan unos, fokus na prvoj grešci, očuvan unos i jasno obaveštenje da ništa nije poslato ili rezervisano. Tokom provera nema POST zahteva. Bez JavaScript-a oba dugmeta ostaju onemogućena.
- Vizuelno pregledani snimci menija i forme na 390 i 1440 px i Edukativnog kutka potvrđuju postojeće boje, Fredoka font, responzivan raspored, zajednički CTA i novu strukturu footera. Skripta i izveštaj su u lokalnom `.work/structure-qa.mjs` i `.work/structure-qa-production.json`.
- Provera je lokalna i odnosi se na demo fazu. Slanje e-maila, rezervacije, CMS i produkciono objavljivanje nisu aktivirani.

Pregledi: [desktop meni](previews/navigation-new-1440.png), [mobilni meni](previews/navigation-new-390.png), [demo prijava na računaru](previews/enrollment-form-1440.png), [demo prijava na telefonu](previews/enrollment-form-390.png), [Edukativni kutak na računaru](previews/parents-new-1440.png) i [Edukativni kutak na telefonu](previews/parents-new-390.png).

## Više od vrtića — 27. novembar 2026.

- Produkcioni build uključuje sve tražene stranice. Zadržani su CLIL, Eko-škola, stare adrese biblioteke i prespavanjca, kampovi i arhivska priča o slanoj sobi. Nova tematska Slana soba ima zasebnu rutu, a zajedničke kartice posebnosti sada vode na nju.
- Chromium provera statičkog izvoza sa prefiksom `/vrtic_panoramica` pokriva sedam tematskih stranica, početnu i staru priču o slanoj sobi na 360, 390, 768, 1024, 1280 i 1440 px: **54 prikaza**. Svi vraćaju HTTP 200 i imaju jedan glavni naslov, bez dupliranih ID oznaka, horizontalnog preliva ili JavaScript grešaka. Fotografije pet novih ili proširenih stranica uspešno se dekodiraju.
- Meni sadrži svih sedam stranica i pet podsekcija sa dostavljene slike. Provereni su otvaranje klikom, Enter i razmak, automatsko sklapanje druge grupe, Escape i povratak fokusa, oznake aktuelne stranice, izbor fragmenta na istoj stranici i zatvaranje menija pri navigaciji. Na visini ekrana od 500 px poslednja podstavka ostaje dostupna pomeranjem menija. Desktop zaglavlje nema preklapanja na 1280 i 1440 px.
- Provereno je **2.366 internih linkova** kroz ceo statički izvoz, uključujući odredišne stranice i fragmente. Footer svake proverene stranice prikazuje svih sedam tematskih linkova. Pitanja roditelja na proširenim stranicama otvaraju se tastaturom.
- **16 ograničenih axe-core provera** na 390 i 1440 px nema prijavljenih kršenja proveravanih WCAG 2 A/AA, WCAG 2.1 AA i best-practice pravila: pet novih/proširenih stranica u celini, zaglavlje/footer postojećih CLIL i Eko stranica i otvoreni podmeni. Kontrast aktuelne stavke mobilnog menija popravljen je tamnijom tirkiznom `#09686D` na postojećoj zelenoj podlozi.
- Tokom početne šire probe zabeležen je ranije postojeći nedovoljan kontrast žutog linka ka `#kako-funkcionise` u Eko sadržaju. Taj sadržaj i prethodno potvrđena boja nisu menjani; navedene ograničene provere ne predstavljaju proveru celih ranijih CLIL/Eko stranica. Video reprodukcija nije deo ove provere navigacije; njene zasebne ranije provere ostaju dokumentovane iznad.
- Vizuelno pregledani mobilni i desktop meni, biblioteka, projekti, izleti i slana soba potvrđuju postojeći dizajn, font, boje, kartice, raspored i zajednički CTA. `npm.cmd run build` prolazi, a lint ima samo ranije upozorenje za neiskorišćeni `assert` u `.work/about-learning-shots.mjs`. Lokalna skripta i izveštaj: `.work/more-than-qa.mjs` i `.work/more-than-qa-production.json`.
- Novi tekstovi i fotografije označeni su kao demo gde je primenljivo. CMS, slanje i objavljivanje nisu aktivirani.

Pregledi: [desktop meni](previews/more-menu-1440.png), [mobilni meni](previews/more-menu-390.png), [slana soba](previews/more-slana-soba-1440.png), [biblioteka](previews/more-biblioteka-390.png), [noćenja](previews/more-prespavanjac-390.png), [izleti](previews/more-izleti-i-ekskurzije-1440.png) i [projekti](previews/more-projekti-i-dogadjaji-1440.png).

### Korekcija hovera i strukture podmenija

- „Više od vrtića” sada prikazuje samo sedam stranica. Sekcije izleta i projekata ostaju dostupne na samim stranicama. Uklonjeni su posebna širina podmenija, uvučeni linkovi, dodatni razdelnici i posebne klase; sve četiri grupe koriste isti prikaz.
- Hover svih podstavki koristi zelenu `#EAF0E2` i tamnu tirkiznu `#09686D`, na računaru i u sklopivom meniju. Razvojni server je restartovan jer je isporučivao prethodni CSS i nakon izmene izvora.
- Chromium poređenje razvoja na portu 3000 i produkcionog izvoza na 390 i 1440 px obuhvata **16 prikaza grupa i 68 hover provera**. Potvrđeni su ista širina, font, padding i zaobljenje, direktni linkovi samo ka stranicama, isti zeleni hover, Escape i vraćanje fokusa, zatvaranje menija pri navigaciji i očuvane sekcije izleta. Nema JavaScript grešaka u ovim proverama. Build prolazi; lint ima samo ranije postojeće upozorenje za `.work/about-learning-shots.mjs`.
- Skripta i izveštaj: `.work/menu-consistency-qa.mjs` i `.work/menu-consistency-results.json`. Ranija šira skripta je usklađena sa sedam linkova u ovoj grupi.

Ispravljeni pregledi: [računar](previews/menu-corrected-production-1440.png) i [telefon](previews/menu-corrected-production-390.png).

## Uklanjanje prečica i oznaka radne verzije — 27. novembar 2026.

- Uklonjeni su redovi dugmadi za skok do sekcija sa svih 15 stranica na kojima su postojali, uključujući izbor objekta. Uklonjeni su zajednička komponenta i njeni stilovi.
- Sa svih stranica uklonjene su gornje statusne trake, oznake demo sadržaja i fotografija, napomene o konceptu i footer odeljak o radnoj verziji. Potpis „Made by Chaky Agency” ima aktivan link na `https://chaky.agency`, sa otvaranjem u novoj kartici.
- Chromium provera obuhvata svih **28 stranica na 390 i 1440 px, ukupno 56 prikaza**. Nema preostalih demo/koncept oznaka u tekstu, metapodacima i pristupačnim opisima, uklonjenih kontrola, horizontalnog preliva ili JavaScript grešaka. Svaka stranica ima jedan glavni naslov i ispravan potpis agencije.
- Provereno je **2.009 internih linkova i fragmenata**, uključujući povratak na vrh posle premeštanja ID oznaka na zaglavlje. Četiri provere uvećanih fotografija nemaju demo oznake; dve provere obrasca potvrđuju da se za neposlatu prijavu ne prikazuje uspešno slanje. Razvojna početna, Ishrana i Kontakt takođe prikazuju nove izmene.
- Vizuelno pregledani početna, Ishrana i footer na telefonu i računaru. Build i lint prolaze; ostaje ranije postojeće lint upozorenje za neiskorišćeni `assert` u `.work/about-learning-shots.mjs`. Lokalni izveštaji i pregledi su u `.work/section-nav-removal-results.json`, `.work/clean-site-results.json` i `.work/clean-site-*.png`.

## Instant navigacija dinamičkih stranica — 27. novembar 2026.

- Reprodukovano upozorenje `instant-shell-url-data` na šablonima `/nas-svet/[slug]`, `/programi/[slug]` i `/novosti/[slug]`. Dodati su `loading.tsx` fajlovi, kojima Next.js obuhvata čitanje `params` Suspense granicom. Zajednički prikaz učitavanja koristi postojeće zaglavlje, stilove, CTA i footer.
- Chromium provera svih deset detaljnih stranica na 390 i 1440 px obuhvata 20 direktnih poseta i šest navigacija preko internih linkova. Nema Instant upozorenja, JavaScript grešaka ili horizontalnog preliva; sadržaj i glavni naslov se pravilno prikazuju. Navigacije su potvrđene bez ponovnog učitavanja dokumenta.
- `npm.cmd run build` prolazi; svih deset detaljnih stranica ostaje statički izvezeno sa prefiksom `/vrtic_panoramica`. `npm.cmd run lint` prolazi uz postojeće upozorenje za `.work/about-learning-shots.mjs`.
- Lokalna provera i izveštaj: `.work/instant-route-qa.mjs` i `.work/instant-route-results.json`.

## Otvaranje stranica od vrha — 27. novembar 2026.

- Reprodukovano zadržavanje skrola pri dnu nakon klika na obične linkove, na računaru i telefonu. Zajednički HTML sada označava glatko skrolovanje atributom `data-scroll-behavior="smooth"`, kako bi ga Next.js privremeno isključio pri promeni stranice.
- `SamePageScrollReset` obrađuje ponovni izbor već otvorene stranice i eksplicitni `#top`, bez ponovnog učitavanja dokumenta. Logo u zaglavlju i footer-u uvek vodi na početnu. Provereno je da promena visine zaglavlja ne ostavlja mali pomeraj nakon povratka na vrh.
- Chromium provera pokriva svih **28 stranica na 390 i 1440 px**, u razvoju i statičkom izvozu sa prefiksom `/vrtic_panoramica`: ukupno **120 provera otvaranja stranice**, osam izbora iz desktop/mobilnog menija, osam prelaza preko programskih kartica i osam namenskih linkova ka sekcijama. Obični prelazi završavaju na `scrollY = 0`; namenski linkovi zadržavaju odredišnu sekciju. Provereni su i ponovni klik, Enter, putanja stranice, oba načina povratka na početnu i „Nazad na vrh”. Nema JavaScript grešaka ili Instant upozorenja u ovim proverama.
- `npm.cmd run build` prolazi. `npm.cmd run lint` prolazi bez grešaka, uz ranije postojeće upozorenje za neiskorišćeni `assert` u `.work/about-learning-shots.mjs`.
- Skripta: `.work/scroll-navigation-qa.mjs`; izveštaji: `.work/scroll-navigation-development.json` i `.work/scroll-navigation-production.json`.

## Misija, vizija i vrednosti — 27. novembar 2026.

- Tekst sekcije na `/o-vrticu/` usklađen je sa misijom i vizijom postojećeg sajta Panoramice. Zadržane su tri kartice i postojeći stilovi.
- Produkcioni izvoz pregledan je na 390 i 1440 px. Obe širine prikazuju sve tri kartice bez horizontalnog preliva.
- `npm.cmd run build` prolazi. `npm.cmd run lint` nema grešaka; ostaje ranije upozorenje za neiskorišćeni `assert` u `.work/about-learning-shots.mjs`.

Pregledi: [računar](previews/mission-values-1440.png) i [telefon](previews/mission-values-390.png).

## Postani deo našeg tima — 27. novembar 2026.

- „Rastemo i kao tim” sada sadrži uvod i dve kartice: očekivanja od kandidata i podršku za profesionalni razvoj. Ispod je sekcija za elektronsku prijavu i CV. Sadržaj prati [izvorni Karijera sadržaj](https://www.panoramica.rs/karijera/); konkurs sa rokom 03.07.2024. i njegovi vremenski osetljivi uslovi nisu predstavljeni kao aktuelan oglas.
- Produkcioni statički izvoz sa prefiksom `/vrtic_panoramica` proveren je u Chromium-u na 360, 390, 768, 1024 i 1440 px; razvojni prikaz dodatno na 390 i 1440 px. Svuda su prisutni jedan glavni naslov, svih 12 zaposlenih, dve kartice i odgovarajući redosled sekcija. Nema horizontalnog preliva, dupliranih ID oznaka ili JavaScript grešaka.
- Link „Imaš pitanje? Javi nam se” proveren je tasterom Enter na svih sedam prikaza: otvara Kontakt stranicu na fragmentu `#kontakt-forma`. Adresa za CV ostaje `nevena.dinic@gmail.com`, odvojena od opšteg kontakta, sa isključenim izlaznim linkom prema postojećoj prezentacionoj postavci.
- Dve ograničene axe-core provere novih sekcija na 390 i 1440 px nemaju prijavljenih kršenja proveravanih WCAG 2 A/AA, WCAG 2.1 AA i best-practice pravila. Vizuelno pregledani snimci potvrđuju raspored kartica, prelamanje e-mail adrese, tipografiju i paletu; na telefonu su kartice jedna ispod druge.
- `npm.cmd run build` i `npm.cmd run lint` prolaze; lint ima samo postojeće upozorenje za neiskorišćeni `assert` u `.work/about-learning-shots.mjs`. CMS, slanje prijava i objavljivanje nisu aktivirani. Lokalna provera i izveštaji su u `.work/careers-qa.mjs`, `.work/careers-qa-production.json` i `.work/careers-qa-development.json`.

Pregledi: [računar](previews/team-careers-1440.png) i [telefon](previews/team-careers-390.png).

## Doktori i logopedi — 27. novembar 2026.

- Na `/nas-tim/` su proverene dve medicinske kartice sa nedeljnim posetama pedijatra iz Doma zdravlja Vizim i godišnjim pregledima fizijatara i stomatologa. Prethodni demo profil doktora zamenjen je ovim sadržajem; ostalih 11 portreta i kartica zaposlenih ostaje.
- Logopedska sekcija sadrži tri nove informativne kartice o pravovremenoj podršci, kreativnom radu sa detetom i saradnji sa roditeljima, iznad postojećih portreta. Izvori su [Doktor](https://www.panoramica.rs/doktor/) i [Logoped u vrtiću](https://www.panoramica.rs/logoped-u-vrticu/).
- Chromium je proverio statički izvoz sa prefiksom `/vrtic_panoramica` na 360, 390, 768, 1024 i 1440 px i razvojni prikaz na 390 i 1440 px. Nema horizontalnog preliva, elemenata novih sekcija van ekrana ili JavaScript grešaka. Potvrđeni su sadržaj, broj kartica, jedan glavni naslov i odsustvo demo imena i portreta doktora. Novi sadržaj ostaje vidljiv sa uključenim i smanjenim animacijama.
- Vizuelno su pregledane obe sekcije na 390 i 1440 px. Build prolazi; lint nema greške, uz ranije postojeće upozorenje za neiskorišćeni `assert` u `.work/about-learning-shots.mjs`. Provera i izveštaj su u `.work/team-support-qa.mjs` i `.work/team-support-results.json`.

Pregledi doktora: [računar](previews/team-doctors-1440.png), [telefon](previews/team-doctors-390.png). Pregledi logopeda: [računar](previews/team-speech-1440.png), [telefon](previews/team-speech-390.png).

## PDF sertifikat Eko-škole — 27. novembar 2026.

- Razvojna `/eko-skola/` vraća HTTP 200 i prikazuje „Dokaz o sertifikatu”, sa direktnim PDF linkom, `target="_blank"` i `rel="noopener noreferrer"`. Prethodni naziv linka više nije prisutan na ovoj stranici.
- PDF vraća HTTP 200 i `application/pdf`; svih 274.405 bajtova odgovara originalnom dostavljenom fajlu. Produkcioni izvoz sadrži isti PDF i link sa prefiksom `/vrtic_panoramica`.
- `npm.cmd run build` i `npm.cmd run lint` prolaze. Lint prijavljuje samo ranije postojeće upozorenje za neiskorišćeni `assert` u `.work/about-learning-shots.mjs`.

## Objedinjeni plavi panel logopeda — 27. novembar 2026.

- Naslov, uvod i tri tekstualne celine logopeda sada dele jednu svetloplavu površinu. Bele kartice zamenjene su kolonama sa tankim razdelnicima; na telefonu se sadržaj ređa vertikalno. Tekstovi, ikonice i dva portreta su sačuvani.
- Postojeća Chromium provera ponovljena je za statički izvoz na 360, 390, 768, 1024 i 1440 px i razvoj na 390 i 1440 px. Nema horizontalnog preliva ili JavaScript grešaka; sadržaj je dostupan uz uključene i smanjene animacije. Vizuelno pregledani ažurirani [računar](previews/team-speech-1440.png) i [telefon](previews/team-speech-390.png).
- Build prolazi. Lint nema greške, uz ranije postojeće upozorenje u `.work/about-learning-shots.mjs`.

## Stavka „Postani deo tima” — 27. novembar 2026.

- Podmeni „O vrtiću” i footer prikazuju novi link odmah ispod „Naš tim”; odredište je `/nas-tim/#postani-deo-naseg-tima`, sekcija „Rastemo i kao tim”. Oznaka aktuelne stranice ostaje samo na „Naš tim”.
- Chromium provera na 390 i 1440 px u razvoju i produkcionom izvozu sa prefiksom `/vrtic_panoramica` potvrđuje redosled, klik iz druge stranice, navigaciju do sekcije unutar iste stranice, ponovni izbor tasterom Enter i ponovni izbor iz footer-a. Meni se zatvara, sekcija ostaje ispod zaglavlja i nema horizontalnog preliva, JavaScript grešaka ili upozorenja o dupliranim React ključevima.
- Provereni su i „Nazad na vrh” i običan link „Naš tim”: oba vraćaju na vrh. Build i lint prolaze, uz postojeće lint upozorenje u `.work/about-learning-shots.mjs`. Rezultati: `.work/team-menu-link-results.json`.

## Svetlija hero pozadina — 27. novembar 2026.

- Smanjen je intenzitet oba sloja preliva: centralni sa 68% na 28%, a vertikalni sa 64–80% na 42–64%. Video je vidljiviji; senka oko naslova, eyebrow-a, uvoda i sekundarnog linka podržava čitljivost preko svetlijih kadrova. Tirkizna boja i kontrole sa ikonicama su sačuvane.
- Vizuelno je pregledano šest prikaza: kadrovi na 0, 4 i 8 sekundi na 390 i 1440 px. Izračunati stilovi potvrđuju novi preliv i senke; nema horizontalnog preliva ni JavaScript grešaka. Osveženi su [računarski](previews/hero-video-1440.png) i [mobilni pregled](previews/hero-video-390.png). Rezultati su u `.work/hero-lighter-qa.json`.
- Build i lint prolaze, uz postojeće upozorenje za neiskorišćeni `assert` u `.work/about-learning-shots.mjs`. `git diff --check` prolazi.

## Upis, dodatne aktivnosti i humanitarni rad — 28. novembar 2026.

- Produkcioni statički izvoz sa prefiksom `/vrtic_panoramica` proveren je u Chromium-u na 360, 390, 768, 1024 i 1440 px, a razvojni prikaz na 390 i 1440 px. Na obe izmenjene stranice nema horizontalnog preliva, dupliranih ID oznaka, sadržaja izvan ekrana ili JavaScript grešaka. Svih 14 fotografskih celina i tri humanitarna logotipa uspešno se učitavaju.
- Tastaturom su provereni podmeniji, poslednja pozicija stavke „Upis” u Kutku za roditelje i prelazak na `/upis/`, uključujući zatvaranje mobilnog menija i oznaku aktuelne grupe. Upis više nije na glavnom nivou. Footer ima samo jedan Upis link, a Više od vrtića samo jednu objedinjenu stavku Dodatne aktivnosti umesto noćenja i izleta.
- FAQ nove stranice otvara se tasterom Enter. Postojeća kartica prespavanjca na početnoj proverena je na 390 i 1440 px: vodi direktno do `/dodatne-aktivnosti/#nocenja-u-vrticu`. Uklonjene adrese noćenja i izleta više nisu generisane niti povezane iz aplikacije. Provera svih 2.425 internih linkova i njihovih odredišnih sekcija u izvozu nema grešaka.
- Na projektima su provereni SOS Dečija sela Srbija, Čep za hendikep i Budi human, kao i potpuno odsustvo sekcije `#posebni-projekti-i-dogadjaji`. Vizuelno su pregledani humanitarni prikaz i aktivnosti na 390 i 1440 px. Kvadratni prikaz interaktivne sobe čuva ceo izvorni poster bez odsecanja teksta.
- `npm.cmd run build` prolazi. `npm.cmd run lint` nema grešaka; ostaje ranije postojeće upozorenje za neiskorišćeni `assert` u `.work/about-learning-shots.mjs`. `git diff --check` prolazi. Skripta i rezultati: `.work/additional-activities-qa.mjs` i `.work/additional-activities-results.json`.

Pregledi aktivnosti: [računar](previews/additional-activities-1440.png), [telefon](previews/additional-activities-390.png). Humanitarna sekcija: [računar](previews/charity-1440.png), [telefon](previews/charity-390.png).

## Praćenje naslova humanitarne sekcije — 28. novembar 2026.

- Chromium provera produkcionog izvoza na 360, 390, 750, 751, 768, 1024 i 1440 px i razvoja na 390 i 1440 px potvrđuje da nadnaslov i naslov prate desnu kolonu na širinama iznad 750 px. Ostaju na 110 px od vrha prozora, ispod zaglavlja, i zaustavljaju se tačno na donjoj ivici sadržaja sekcije.
- Do 750 px naslov se pomera u redovnom toku iznad sadržaja. Nema horizontalnog preliva ni JavaScript grešaka. Prethodna sekcija ostaje bez lepljivog naslova. Vizuelno su pregledani [računar tokom skrolovanja](previews/charity-sticky-1440.png) i [telefon](previews/charity-sticky-390.png). Rezultati: `.work/charity-sticky-results.json`.
- Build prolazi; lint nema grešaka, uz ranije postojeće upozorenje za neiskorišćeni `assert` u `.work/about-learning-shots.mjs`. `git diff --check` prolazi.

## Slana soba — 28. novembar 2026.

- `/slana-soba/` sada koristi sadržaj sa izvorne stranice: datum otvaranja, opis ambijenta i halogeneratora, igračke, pratnju vaspitača i saglasnost roditelja. Svih šest izvornih fotografija je preuzeto, optimizovano u WebP i prikazano u galeriji. Arhivski raspored nije predstavljen kao aktuelan; nisu preneta zdravstvena obećanja i uputstva o ograničenju unosa vode.
- Chromium provera statičkog izvoza sa prefiksom `/vrtic_panoramica` na 360, 390, 768, 1024 i 1440 px i razvoja na 390 i 1440 px prolazi. Nema horizontalnog preliva, sadržaja van ekrana, dupliranih ID oznaka ili JavaScript grešaka. Sve fotografije se učitavaju, postoji jedan glavni naslov i četiri funkcionalna FAQ pitanja.
- Tastaturom su provereni otvaranje fotografije tasterom Enter, kružno listanje strelicama, Tab/Shift+Tab unutar dijaloga, Escape i povratak fokusa na fotografiju. Dugme za sledeću fotografiju i interni link do Kontakt forme rade. Cele portretne i horizontalne fotografije ostaju vidljive u galeriji; uvećanje koristi njihove stvarne dimenzije.
- Vizuelno su pregledani uvod, fotografija prostora i galerija na telefonu i računaru. `npm.cmd run build` prolazi; `npm.cmd run lint` nema grešaka, uz postojeće upozorenje u `.work/about-learning-shots.mjs`. Skripta i rezultati: `.work/salt-room-qa.mjs` i `.work/salt-room-results.json`. Nema objavljivanja ili CMS povezivanja.

Pregledi: [računar](previews/salt-room-1440.png), [telefon](previews/salt-room-390.png).

## Pet posebnosti i uklanjanje kampova — 28. novembar 2026.

- Zajednički blok na početnoj, stranici o vrtiću i sve četiri stranice programa proveren je u Chromium-u na 360, 390, 768, 1024 i 1440 px. Svuda ima pet kartica redom: CLIL, Eko Škola, Dodatne aktivnosti, Naša biblioteka, Projekti i dogadjaji. Na računaru su raspoređene u dva reda sa dve i tri kartice; na telefonu u jednoj koloni, bez horizontalnog preliva. Fotografije se uspešno učitavaju.
- Deset provera tasterom Enter na 390 i 1440 px potvrđuje vidljiv fokus i ispravna odredišta svih pet kartica. Dodatne aktivnosti vode na početak objedinjene stranice; postojeće noćenje i ostalih 13 aktivnosti ostaju dostupni. Sekcija izleta nema link za kampove.
- `/nas-svet/kampovi/` nije u statičkom izvozu i u razvoju vraća HTTP 404. Biblioteka sada koristi zasebnu statičku rutu; stari dinamički šablon i neiskorišćeni uvodni tekstovi uklonjeni su. Sva 29 generisanih HTML dokumenata nemaju sadržaj/linkove kampova ni slova „đ”/„Đ”. Tekstualni materijal za preuzimanje takođe koristi „dj”.
- Razvojna početna proverena je na 390 i 1440 px. Ukupno su prošle 34 provere rasporeda i 10 provera linkova tastaturom, bez JavaScript grešaka. Vizuelno su pregledani [računar](previews/experiences-1440.png), [telefon](previews/experiences-390.png) i izleti bez dugmeta na [računaru](previews/excursions-without-camps-1440.png) i [telefonu](previews/excursions-without-camps-390.png).
- `npm.cmd run build` i `git diff --check` prolaze. Lint nema grešaka; ostaje isto ranije postojeće upozorenje za neiskorišćeni `assert` u `.work/about-learning-shots.mjs`. Lokalna skripta i rezultati: `.work/experience-refresh-qa.mjs` i `.work/experience-refresh-results.json`.

## Sekcija „Dobro je da znate” — 28. novembar 2026.

- Naslov i uvod dele levu kolonu, tri pitanja desnu, a dva odvojena tekstualna linka zajednički donji red. Na telefonu se sve celine redjaju vertikalno. Svetle kartice, kružne strelice i tirkizni otvoreni odgovor vizuelno su pregledani u zatvorenom i otvorenom stanju.
- Chromium provera produkcionog izvoza sa prefiksom `/vrtic_panoramica` na 360, 390, 768, 1024 i 1440 px i razvojnog prikaza na 390 i 1440 px nema horizontalnog preliva, sadržaja van ekrana ili JavaScript grešaka. Sva tri odgovora otvaraju se i zatvaraju tasterom Enter, uz vidljiv fokus. Potvrdjeni su razmaci izmedju linkova, njihova odredišta i prelazak na Kontakt.
- `npm.cmd run build` prolazi; lint nema grešaka, uz postojeće upozorenje u `.work/about-learning-shots.mjs`. Skripta i rezultati su `.work/activities-faq-review.mjs` i `.work/activities-faq-results.json`.

Pregledi: [računar](previews/activities-faq-1440.png), [telefon](previews/activities-faq-390.png).

## Kuvar sa fotografijama i receptima — 28. novembar 2026.

- Produkcioni statički izvoz proveren je u lokalnom Chromium-u na 360, 390, 768, 1024 i 1440 px. Nadnaslov, naslov i uvod su centrirani; ispod su tri kartice, u jednoj, dve ili tri kolone prema širini ekrana. Na tabletu je poslednja kartica centrirana u drugom redu.
- Sve tri lokalne WebP fotografije uspešno se učitavaju sa produkcionim prefiksom `/vrtic_panoramica`. Imaju alt opise, rezervisane dimenzije i odloženo učitavanje. Svaka kartica sadrži opis, sastojke i kratku pripremu. Nema horizontalnog preliva, teksta izvan ekrana ili JavaScript grešaka.
- Vizuelno su pregledani [računar](previews/recipes-1440.png) i [telefon](previews/recipes-390.png). Razvojna stranica `http://localhost:3000/ishrana/` vraća HTTP 200 sa novom sekcijom i sve tri slike. Direktno otvaranje korisničkog pregleda kroz CUA nije bilo dostupno zbog nedostupne native pipe veze; vizuelna provera završena je kroz postojeći lokalni Chromium.
- `npm.cmd run build` prolazi. `npm.cmd run lint` nema grešaka; ostaje jedno ranije postojeće upozorenje za neiskorišćeni `assert` u `.work/about-learning-shots.mjs`. `git diff --check` prolazi. Rezultati rasporeda: `.work/recipe-layout-results.json`.

## Praćenje naslova sekcije „Ritam dana” — 28. novembar 2026.

- Produkcioni izvoz sa prefiksom `/vrtic_panoramica` proveren je u Chromium-u na 360, 390, 750, 751, 768, 1024 i 1440 px, a razvojni prikaz na 390 i 1440 px. Iznad 750 px nadnaslov i naslov ostaju na 110 px od vrha, ispod zaglavlja, tokom skrolovanja desnog sadržaja i zaustavljaju se tačno na njegovoj donjoj ivici. Do 750 px ostaju u redovnom toku iznad sadržaja.
- Nema horizontalnog preliva ni JavaScript grešaka; naredna sekcija ostaje bez lepljivog naslova. Pregledi: [računar tokom skrolovanja](previews/day-sticky-1440.png), [telefon](previews/day-sticky-390.png). Rezultati: `.work/day-sticky-results.json`.
- Build i `git diff --check` prolaze. Lint nema grešaka, uz ranije postojeće upozorenje za neiskorišćeni `assert` u `.work/about-learning-shots.mjs`.

## Objedinjeni Kutak za roditelje i praćenje levog sadržaja — 28. novembar 2026.

- Nova `/kutak-za-roditelje/` objedinjuje adaptaciju, saradnju i podršku roditeljima i edukaciju, tim redom. Sačuvani su tri koraka adaptacije, pet odgovora, savetovalište, radionice, zajedničke aktivnosti, dva postojeća teksta za roditelje, stručne teme i materijal za preuzimanje. Meni i footer imaju link na objedinjenu stranicu i Upis; iz Upisa se dolazi direktno do adaptacije.
- Sve tri stare stranice su uklonjene iz izvornog koda i produkcionog izvoza. Njihove adrese vraćaju HTTP 404 u razvoju i u lokalnom pregledu statičkog izvoza. Linkovi na nove stranice i njihove fragmente provereni su prema izvezenim fajlovima; materijal `.txt` uspešno se preuzima sa ispravnim produkcionim prefiksom.
- Produkcioni Chromium pregled na 360, 390, 750, 751, 768, 1024 i 1440 px i razvojni pregled na 390 i 1440 px prolaze bez horizontalnog preliva, sadržaja van ekrana i JavaScript grešaka. Svih pet pitanja otvara se i zatvara tasterom Enter uz vidljiv fokus. Provereni su meni na telefonu i računaru, aktivna stranica, očuvan Upis i link nazad do adaptacije.
- Iznad 750 px cela leva kolona svake od tri sekcije prati desni sadržaj na 110 px od vrha prozora. Merenjem u sredini i na kraju svake sekcije potvrdjeni su položaj pri skrolovanju i zaustavljanje na donjoj ivici sadržaja. Na 750 px i užim ekranima leva kolona ostaje u redovnom toku. Vizuelno su pregledana sva tri stanja na računaru i mobilni raspored.
- `npm.cmd run build` prolazi i generiše objedinjenu rutu. Lint nema grešaka; ostaje prethodno upozorenje za neiskorišćeni `assert` u `.work/about-learning-shots.mjs`. Skripta i rezultati su `.work/parents-merged-qa.mjs` i `.work/parents-merged-results.json`. Korisnički pregled kroz CUA nije mogao da se otvori jer native pipe nije dostupan; vizuelna provera završena je kroz postojeći lokalni Chromium. Postojeći razvojni server je zadržan.

Pregledi: [stranica na računaru](previews/parents-merged-1440.png), [stranica na telefonu](previews/parents-merged-390.png), [adaptacija pri skrolovanju](previews/parents-sticky-adaptacija-deteta-1440.png), [saradnja pri skrolovanju](previews/parents-sticky-saradnja-i-podrska-1440.png) i [edukacija pri skrolovanju](previews/parents-sticky-edukacija-1440.png).

## Panoramica kuvar u Sanity CMS-u — 28. novembar 2026.

- Prošli su lint, svih sedam CMS testova, oba Next.js builda, Studio provera tipova i Studio build. CMS testovi pokrivaju sva polja recepta, više od tri jela, nekompletne dokumente, prazno stanje, grešku API-ja i potpisan webhook za `recipe`; svi javni zahtevi koriste published perspective, bez tokena.
- Izolovana početna sa stvarnom StudioHome komponentom i mock routerom proverena je na 360, 390, 768, 1024 i 1440 px. Prisustvuje svih pet celina, „Dodaj jelo” vodi na create intent za `recipe`, a „Sva jela” na `/structure/recipe`. Fredoka se učitava, pomoć radi tastaturom i nema horizontalnog prelivanja ili JavaScript grešaka. Ovo ne predstavlja proveru prijavljenog rada Sanity formi.
- Statički kuvar sa produkcionim prefiksom proveren je na istih pet širina; sve tri slike se učitavaju odloženo, kartice imaju sastojke i pripremu, bez prelivanja. Na tabletima su dodatno provereni četiri i pet jela: paran poslednji red čuva dve kolone, a samostalna poslednja kartica je centrirana. Skripte i rezultati su u `.work/recipe-studio-qa.mjs`, `.work/recipe-studio-preview-results.json`, `.work/cms-recipe-layout.mjs` i `.work/cms-recipe-layout-results.json`.
- CLI je potvrdio objavu šeme i Studija u postojeću aplikaciju. HTTP provera početne i sadržaja vraća 200; objavljeni branded bundle, logo i font identični su lokalnim fajlovima. Stvarni API je potvrdio tri kompletna nacrta sa WebP fotografijama i redosledom 10/20/30, ukupno 34 nacrta i nula objavljenih recepata. Ponovni uvoz kreira nula zapisa i preskače tri. Javni sajt nije ponovo objavljivan.

## Video u predstavljanju vrtića na početnoj — 2. decembar 2026.

- Chromium pregled na 360, 390, 768, 1024 i 1440 px potvrđuje reprodukciju postojećeg WebM snimka u zaobljenom okviru, bez tamnog preliva i horizontalnog prelivanja. Kontrole ostaju unutar okvira, svaki video ima jedinstven ID, a JavaScript grešaka nema. Vizuelno su pregledani telefon i računar.
- Na 390 i 1440 px provereni su pauza, nastavak, uključivanje i isključivanje zvuka i pauziranje van ekrana. Uz smanjeno kretanje nema automatske reprodukcije; ručno pokretanje radi. Pri blokiranom WebM zahtevu ostaje učitan poster, bez neupotrebljivih kontrola.
- Lint prolazi bez grešaka i upozorenja; produkcioni Next.js build i TypeScript provera prolaze. Lokalna provera i rezultati su `.work/about-video-check.mjs` i `.work/about-video-results.json`, a pregledi `.work/about-video-390.png` i `.work/about-video-1440.png`.
## Zamena Hero videa originalnim snimkom — 2. decembar 2026.

- Razvojni i produkcioni statički prikaz sa prefiksom `/vrtic_panoramica` provereni su u Chromium-u na 360, 390, 768, 1024 i 1440 px. Mobilni prikaz bira 720p MP4, ostali 1080p MP4. Nema horizontalnog preliva, preklapanja kontrola sa sadržajem ili JavaScript grešaka. Mrežni zahtevi potvrđuju da se učitava samo odabrana verzija.
- Prošli su automatska tiha reprodukcija, uključivanje i isključivanje zvuka, pauza i nastavak klikom i tastaturom, petlja, pauziranje van ekrana i nastavak po povratku. Smanjeno kretanje zadržava poster do izričitog pokretanja; promena sistemske preference pauzira video.
- Ako mobilni izvor ne uspe, desktop izvor se reprodukuje sa dostupnim kontrolama. Ako oba izvora ne uspeju, poster i sadržaj ostaju vidljivi, a neupotrebljive kontrole se uklanjaju. Axe provera Hero sekcije nema prijavljene prekršaje na 390 i 1440 px; ona sama ne dokazuje kontrast svakog video kadra.
- Vizuelno su provereni kadrovi na 18, 32, 65, 100 i 111 sekundi na telefonu i računaru, uz postojeći tamni preliv i bez senke teksta. Video je ceo, sa originalnim zvukom; desktop zadržava 1080p i 25 fps. Uzorkovano SSIM poređenje daje 0,988667. Veličine, poreklo i parametri kodiranja su u `ASSETS.md`.
- `npm run lint`, `npm run build` i `git diff --check` prolaze. Skripte i rezultati su u `.work/hero-original/`, `.work/hero-original-qa-development.json` i `.work/hero-original-qa-production.json`. Pregledi: [telefon](previews/hero-original-390.png), [računar](previews/hero-original-1440.png). Javni sajt nije objavljen.

## Tekst pripremnog predškolskog programa — 2. decembar 2026.

- Na `/programi/spremni-za-novi-svet/` postojeći blok „O programu” prikazuje dostavljeni naslov i sva tri pasusa. Sačuvani su ilustracija, uzrast i ostale sekcije stranice.
- Chromium pregled na 360, 390, 768, 1024 i 1440 px potvrđuje HTTP 200, tri pasusa, Fredoka font i odsustvo horizontalnog preliva, teksta van ekrana i JavaScript grešaka. Vizuelno su pregledani telefon i računar; rezultati i snimci su u `.work/preschool-text-layout.json` i `.work/preschool-text-{390,1440}.png`.
- `npm run lint` i `npm run build` prolaze. Javni sajt nije objavljen.

## Podela redovnih i dodatnih aktivnosti — 2. decembar 2026.

- Na `/dodatne-aktivnosti/` potvrdjeni su redosled pet redovnih i tri dodatne aktivnosti prema korisnikovoj slici, kao i svi pasusi šest dostavljenih opisa. „Muzikanti” i samostalni „Ples” više nisu izborni programi; prikazuju se muzičke radionice, emocionalni razvoj i folklor. Prema naknadnoj potvrdi, šest preostalih postojećih sadržaja ostaje ispod novih grupa.
- Chromium provera konačnog statičkog izvoza sa prefiksom `/vrtic_panoramica` na 360, 390, 768, 1024 i 1440 px, kao i razvojnog prikaza na 390 i 1440 px, prolazi bez horizontalnog preliva, teksta van ekrana, dupliranih ID oznaka i JavaScript grešaka. Grupe imaju h2, aktivnosti h3; prvi FAQ odgovor otvara se tasterom Enter. Vizuelno su pregledani telefon i računar.
- `npm run lint`, `npm run build` i `git diff --check` za promenjene fajlove prolaze. Tokom završnog builda otkriven je neuskladjen tip fotografija biblioteke; zajednički LightboxPhoto sada dozvoljava oznaku „Biblioteka”, bez promene kategorija glavne galerije. Skripta, rezultati i pregledi su u `.work/activities-copy-review.mjs`, `.work/activities-copy-results.json` i `.work/activities-copy-*.png`. Javni sajt nije objavljen.

## Nova montaža videa iz dva originala — 2. decembar 2026.

- FFmpeg provera potvrđuje 15,3 sekunde, 459 kadrova, H.264 576 × 640 pri 30 fps, AAC zvuk i ispravno dekodiranje celog fajla bez grešaka. Pregledani su kontaktni prikaz svih šest kadrova i početak/kraj prelaza za petlju. Novi MP4 ima 4.913.602 bajta, a odgovarajući WebP poster 53.632 bajta.
- Razvojni Chromium pregled na 360, 390, 768, 1024 i 1440 px potvrđuje novi MP4, očekivane dimenzije i trajanje, automatsku tihu reprodukciju, kadar bez tamnog preliva, kontrole unutar okvira i odsustvo horizontalnog preliva i JavaScript grešaka. Vizuelno su pregledani telefon i računar.
- Na 390 i 1440 px rade pauza, nastavak, zvuk i pauziranje van ekrana. Smanjeno kretanje isključuje automatsko pokretanje; ručno pokretanje i prelazak kraja petlje rade. Ako novi MP4 ne može da se učita, ostaje novi poster, a neupotrebljive kontrole se uklanjaju.
- `npm run lint` prolazi. `npm run build` uspešno kompajlira aplikaciju, ali provera tipova staje na nezavisnoj izmeni `app/data/more-experiences.ts:49–50`: kategorija „Biblioteka” nije deo tipa `GalleryCategory`. Ovaj fajl nije menjan u okviru video zadatka; uspešan produkcioni build trenutno nije potvrdjen.
- Provera i rezultati su `.work/about-montage/check-page.mjs` i `.work/about-video-results.json`; vizuelni pregledi su `.work/about-video-390.png` i `.work/about-video-1440.png`. Parametri montaže i izvori su u `ASSETS.md`, a ponovljiv postupak u `scripts/build-about-video.mjs`. Sajt nije objavljen.

## CLIL sadržaj i English Club partner — 2. decembar 2026.

- Razvojni prikaz i novi statički izvoz sa prefiksom `/vrtic_panoramica` provereni su u Chromium-u na 360, 390, 768, 1024 i 1440 px. CLIL sadržaj, svih pet pitanja, partnerska sekcija i slike prikazuju se bez horizontalnog prelivanja, teksta van ekrana ili JavaScript grešaka. Pitanja se otvaraju i zatvaraju tasterom Enter.
- Uzrast 4–6 godina dosledan je u uvodu, odgovorima roditeljima, metapodacima i zajedničkoj kartici na početnoj, stranici o vrtiću i sva četiri programa. Svih šest kratkih prikaza vodi na `/clil/`, uz odgovarajući prefiks u izvozu.
- English Club je poslednja sadržajna sekcija, odmah pre zajedničkog CTA. Originalni logo uspešno se učitava lokalno u obe verzije, čuva proporcije i ne uvećava se preko izvornih 240 px. Link vodi na `https://englishclub.rs/ko-smo-mi/`, otvara novu karticu i ima `noopener noreferrer` i pristupačnu napomenu.
- Vizuelno su pregledani telefon i računar. Nova kartica podrške koristi zaseban lokalni stil: pasusi i lista na telefonu ostaju u punoj širini i ne preklapaju se. Nisu menjani zajednički stilovi CLIL/Eko stranica.
- Lint, TypeScript provera (`tsc --noEmit`) i provera razlika prolaze. Produkcioni prikaz proveren je prema generisanom statičkom izvozu. Provere i rezultati su `.work/clil-content-qa.mjs`, `.work/clil-static-qa.mjs` i `.work/clil-content-results{,-production}.json`. Pregledi: [CLIL na telefonu](previews/clil-content-390.png), [CLIL na računaru](previews/clil-content-1440.png), [partner na telefonu](previews/clil-partner-390.png) i [partner na računaru](previews/clil-partner-1440.png). Sajt nije objavljen.

## Partnerski blok Doma zdravlja Vizim — 2. decembar 2026.

- `npm run lint` i produkcioni `npm run build` prolaze, uključujući TypeScript i svih 27 stranica. `git diff --check` prolazi.
- Razvojni i statički produkcioni prikaz `/nas-tim/#tim-doktori` provereni su u Chromium-u na 360, 390, 768, 1024 i 1440 px. Dve stare kartice su uklonjene; prikazani su oba dostavljena pasusa, originalni logo i oba aktivna linka. Logo se učitava sa odgovarajućim produkcionim prefiksom i čuva proporcije 500:188. Nema horizontalnog preliva, sadržaja van ekrana ili JavaScript grešaka.
- Oba linka vode na `https://www.vizim.co.rs/`, otvaraju novu karticu i imaju vidljiv fokus tastature. Partnerski blok je vidljiv sa redovnim i smanjenim animacijama. Vizuelno su pregledani [telefon](previews/vizim-partnership-390.png) i [računar](previews/vizim-partnership-1440.png).
- Lokalna provera: `.work/vizim-qa.mjs`; rezultati: `.work/vizim-development-results.json` i `.work/vizim-production-results.json`. Javni sajt nije objavljen.

## Tekst i fotografije male biblioteke — 2. decembar 2026.

- Stranica `/nas-svet/biblioteka/` prikazuje svih pet dostavljenih pasusa i istaknutu završnu poruku. Aktivnosti, FAQ i zajednička kartica uskladjeni su sa pozajmljivanjem, čitanjem sa roditeljima, darivanjem i ponovnom upotrebom oštećenih knjiga. Novi opis i fotografija provereni su na početnoj, stranici o vrtiću i sve četiri stranice programa.
- Chromium pregled na 360, 390, 768, 1024 i 1440 px potvrđuje Fredoka font, uspešno učitavanje fotografija, cele portretne kadrove u galeriji i odsustvo horizontalnog preliva ili teksta van ekrana. Na 390 i 1440 px rade Enter za otvaranje, kružno listanje strelicom, Escape, vraćanje fokusa i FAQ tastaturom, bez JavaScript grešaka.
- Statički izvoz sa prefiksom `/vrtic_panoramica` dodatno je proveren na 390 i 1440 px: tekst, obe fotografije, njihove putanje i uvećani prikaz rade. Vizuelno su pregledani [uvod na telefonu](previews/library-top-390.png), [uvod na računaru](previews/library-top-1440.png) i [galerija](previews/library-gallery-1440.png).
- `npm run lint` i `npm run build` prolaze, uključujući TypeScript; provera razlika izmenjenih fajlova biblioteke je čista. Lokalne provere i rezultati: `.work/library-qa.mjs`, `.work/library-qa-results.json`, `.work/library-static-qa.mjs` i `.work/library-static-results.json`. Sajt nije objavljen.

## Tekstovi slane sobe — 2. decembar 2026.

- Dostavljeni tekstovi provereni su u statičkom izvozu `/vrtic_panoramica/slana-soba/`: datum otvaranja, nova celina o haloterapiji, svih šest potencijalnih blagodeti, ambijent, boravak tokom 10 radnih dana, trajanje 20–45 minuta, hidratacija, pisana saglasnost i preporuka pedijatra. FAQ ima pet uskladjenih odgovora.
- Chromium pregled na 360, 390, 768, 1024 i 1440 px potvrdjuje HTTP 200, jedan glavni naslov, jedinstvene ID oznake, učitavanje svih fotografija i odsustvo horizontalnog preliva, teksta van ekrana i JavaScript grešaka. Vizuelno su pregledani uvod, haloterapija i organizacija boravka na telefonu i računaru.
- Na svih pet širina rade otvaranje šest galerijskih fotografija tasterom Enter, kružno listanje strelicama, Escape, vraćanje fokusa i otvaranje/zatvaranje svih pet FAQ odgovora tastaturom. Kontakt link vodi na odgovarajuću formu sa očuvanim prefiksom.
- `npm run lint`, `npm run build` sa proverom tipova i provera razlika izmenjenih fajlova prolaze. Provera i rezultati: `.work/salt-room-content-qa.mjs` i `.work/salt-room-content-results.json`. Pregledi: [telefon](previews/salt-room-content-390.png) i [računar](previews/salt-room-content-1440.png). Sajt nije objavljen.

## O vrtiću, objekti, tim i prijava za posao — 2. decembar 2026.

- `npm.cmd run lint`, `npm.cmd run build` sa proverom TypeScript-a i `git diff --check` za izmenjene fajlove prolaze. Šest testova `node --import tsx --test tests/job-application.test.mts` pokriva obavezna polja, sve pozicije, neispravan kontakt, prazne vrednosti, dužine i granicu PDF fajla.
- Produkcioni statički izvoz sa prefiksom `/vrtic_panoramica` proveren je na `/o-vrticu/`, `/objekti/` i `/nas-tim/`, na 360, 390, 768, 1024 i 1440 px: ukupno 15 kombinacija, bez horizontalnog prelivanja, duplih ID oznaka, sadržaja van ekrana ili JavaScript grešaka. Fotografije su učitane; svaka stranica ima jedan glavni naslov i zadržava postojeće navigacione fragmente.
- Provereni su uzrast u predstavljanju, svih sedam stavki misije i šest pravaca vizije, novi sadržaj tima i direktan link ka postojećoj sekciji podrške roditeljima. Nema uredničkih napomena iz priloga u javnom tekstu. Redovno i smanjeno kretanje ostavljaju novi sadržaj vidljivim.
- Oba objekta imaju po četiri fotografije prostora, bez kuhinje i doktorske sobe. Enter otvara sliku, strelice listaju, Escape zatvara, a fokus se vraća na fotografiju. Provere su prošle na 390 i 1440 px. Pripadnost fotografija objektima ostaje prethodna ilustrativna raspodela za završnu potvrdu.
- Formular ima svih šest pozicija iz priloga. Prazna prijava pokazuje šest povezanih grešaka i fokusira ime; neispravan kontakt i nedostajući CV fokusiraju odgovarajuće polje. DOCX, prazan PDF, fajl veći od 5 MB i lažni PDF nastavak odbijeni su; fajl sa PDF potpisom na granici od 5 MB prolazi lokalnu proveru. Izbor, zamena i uklanjanje CV-ja rade, a dugačko ime fajla se prelama na telefonu.
- Ispravan unos ostaje u formi i fokusira jasnu poruku da prijava i CV nisu poslati. Tokom celog testa nije poslat nijedan POST zahtev. Bez JavaScript-a su polja i dugme onemogućeni, uz uputstvo za e-mail. Stvarna isporuka nije proveravana jer servis za slanje nije konfigurisan.
- Skripte i rezultati su `.work/about-team-content-qa.mjs`, `.work/about-team-content-results.json` i `.work/about-team-previews.mjs`. Dugački pregledi sekcija snimljeni su sa privremeno sakrivenim lepljivim zaglavljem, kako ono ne bi prekrilo sadržaj na samom snimku; stil sajta time nije izmenjen.

Vizuelno pregledani: [predstavljanje vrtića](previews/about-introduction-1440.png), [misija i vizija na računaru](previews/about-mission-vision-1440.png), [misija i vizija na telefonu](previews/about-mission-vision-390.png), [objekti](previews/locations-content-1440.png), [uvod u tim](previews/team-introduction-1440.png), [poziv za pridruživanje timu](previews/careers-content-1440.png), [formular na telefonu](previews/job-application-390.png) i [formular na računaru](previews/job-application-1440.png). Izmene su lokalne; sajt i CMS sadržaj nisu objavljivani.

## Praćenje naslova u podeljenim sekcijama — 2. decembar 2026.

- `npm.cmd run lint` i produkcioni `npm.cmd run build` prolaze, uključujući TypeScript i svih 27 generisanih stranica. Posle dorade granice praktičnih pitanja ponovljeni su build i lint izmenjenog JSX fajla. Provera razlika je čista.
- Chromium je proverio 79 kombinacija stranica i širina u produkcionom statičkom izvozu sa prefiksom `/vrtic_panoramica`: svih 16 stranica koje imaju ovaj raspored na 390, 768, 1024 i 1440 px, plus slanu sobu, CLIL i dodatne aktivnosti na 360, 750, 751, 850 i 851 px.
- Izmereni su položaj od 110 px ispod vrha prozora tokom praćenja i zaustavljanje na kraju pripadajuće kolone. Naslovi ostaju u normalnom toku kada se kolone slože vertikalno. Provereni su i naslovi sa fotografijom, sve četiri stranice programa i prijava za posao. Nema horizontalnog prelivanja ili JavaScript grešaka.
- Praktična pitanja dodatnih aktivnosti imaju odvojenu granicu praćenja iznad dva postojeća linka. Naslov se zaustavlja pre linkova i ne prelazi preko njih.
- Dodatnih deset pregleda sa redovnim animacijama na 390 i 1440 px pokriva haloterapiju, CLIL korake i FAQ, prijavu za posao i praktična pitanja. FAQ se otvara klikom, zatvara i ponovo otvara tastaturom. Vizuelno su pregledani desktop haloterapija i CLIL pitanja i mobilna praktična pitanja. Opsežna geometrijska provera koristi smanjeno kretanje; izvorni CSS sticky radi u oba režima bez dodatne animacije.
- Lokalna skripta, rezultati i snimci su `.work/scroll-follow-qa.mjs`, `.work/scroll-follow-results.json` i `.work/scroll-follow-*.png`.

## Navigacija vaspitno-obrazovnog rada — 3. decembar 2026.

- Prolaze `npm.cmd run lint`, statički `npm.cmd run build`, serverski `npm.cmd run build:server` i provera TypeScript-a. Serverski build je zbog mrežnog ograničenja koristio postojeću obradu nedostupnog Sanity servisa; CMS sadržaj nije menjan niti je njegovo učitavanje predmet ove provere.
- Chromium je proverio razvojnu, statičku i serversku verziju na 360, 390, 768, 1024, 1241 i 1440 px: ukupno 18 kombinacija, bez horizontalnog prelivanja ili JavaScript grešaka. Proveren je redosled svih šest glavnih stavki i tačno tri stavke novog podmenija; „Više od vrtića” ima četiri preostale stavke.
- Enter otvara podmeni, otvaranje druge grupe zatvara prethodnu, Escape vraća fokus na naslov, a izbor linka sklapa navigaciju. Novi linkovi otvaraju obe stranice, sa označenom aktuelnom grupom. Prva podstavka vodi na postojeće `/#programi` i sa početne i sa unutrašnje stranice; sva četiri programa su sačuvana.
- Stari URL-ovi preusmeravaju na nove, uz očuvane query parametre i fragmente sekcija. Serverski odgovori imaju HTTP 308. Statički pregled ispravno dodaje prefiks `/vrtic_panoramica`. Footer i zajedničke kartice koriste nove direktne linkove.
- Poredjenje sa prethodnim verzijama potvrdjuje identičan sadržaj posle uvodnih blokova obe stranice, identične premeštene CSS fajlove i neizmenjenu početnu. Izmenjeni su samo pripadnost navigaciji, adrese, uvodna kategorija i putanja stranice.
- Skripta i rezultati: `.work/education-navigation-qa.mjs`, `.work/education-navigation-static-development-results.json` i `.work/education-navigation-server-results.json`. Vizuelno pregledani: [meni na računaru](previews/education-menu-static-1440.png) i [meni na telefonu](previews/education-menu-static-390.png). Sajt nije objavljen.

## Adrese svih stranica prema meniju — 3. decembar 2026.

- Prolaze lint, statički i serverski build sa proverom TypeScript-a, sedam CMS testova, šest testova prijave za posao i `git diff --check`. Serverski build je uspešno pročitao javni Sanity sadržaj uz mrežni pristup; CMS dokumenti nisu menjani.
- Proverene su sve 24 javne stranice: statički pregled na 360, 390, 768, 1024 i 1440 px i serverski pregled na 390 i 1440 px, ukupno 168 otvaranja. Sve vraćaju HTTP 200, imaju jedan H1 i nemaju horizontalno prelivanje ili JavaScript greške.
- Provereno je 7.965 internih linkova u statičkom pregledu, uključujući navigaciju, footer, kartice, tekstualne linkove, dokumente i fragmente sekcija. Sva odredišta i navedene ID oznake postoje. Nijedan pregledani interni link ne koristi staru adresu.
- Svih 17 podstavki menija izabrano je na telefonu i računaru, u obe verzije: ukupno 68 navigacija. Podmeniji se otvaraju tasterom Enter, a linkovi klikom otvaraju tačna odredišta; navigacija se sklapa posle izbora. Prva podstavka vaspitno-obrazovnog rada ostaje `/#programi`; poziv budućim članovima tima zadržava svoj fragment.
- Proverena je 21 konkretna stara adresa, uključujući sva četiri programa i tri postojeće objave, u obe verzije. Server vraća HTTP 308 direktno na novu adresu; statički pregled preusmerava uz prefiks `/vrtic_panoramica`. Query parametri i fragmenti ostaju sačuvani. Bez JavaScript-a stara adresa nudi ispravan rezervni link.
- Strukturno poredjenje svih 39 premeštenih fajlova potvrdjuje identičan sadržaj i ponašanje uz promenu import putanja, internih URL-ova i roditeljske kategorije u putanji stranice. CSS fajlovi su identični izvornim. Vizuelno su pregledani uvodi O nama i CLIL na telefonu; prikazuju novu pripadnost kategoriji bez promene postojećeg dizajna.
- Kompletna mapa je u [ROUTES.md](ROUTES.md). Skripta i rezultati: `.work/all-routes-qa.mjs`, `.work/all-routes-static-results.json` i `.work/all-routes-server-results.json`. Sajt nije objavljen.

## Korekcija dodatnih aktivnosti — 5. decembar 2026.

- Prolaze `npm.cmd run lint`, statički `npm.cmd run build` sa proverom TypeScript-a i `git diff --check`.
- Chromium je proverio produkcioni statički prikaz `/vrtic_panoramica/vaspitno-obrazovni-rad/dodatne-aktivnosti/` na 360, 390, 768, 1024 i 1440 px. Montessori program i folklor nisu u sadržaju ni metapodacima; izborna grupa prikazuje Veseli prstići, Sportić, Hor Panoramica i Vikend kampovi za decu. Ostaje pet redovnih aktivnosti i pet celina druženja i istraživanja.
- Provereni su direktni fragmenti obe nove aktivnosti, učitavanje postojeće fotografije kampovanja, prelazak na Kontakt i otvaranje/zatvaranje praktičnog pitanja tasterom Enter. Nema horizontalnog prelivanja ili JavaScript grešaka. Vizuelno su pregledani Hor Panoramica na telefonu i vikend kampovi na računaru.
- Skripta, rezultati i snimci su `.work/additional-activities-update-qa.mjs`, `.work/additional-activities-update-results.json` i `.work/activities-*.png`. Sajt nije objavljen.

## Projekti i zasebna humanitarna stranica — 5. decembar 2026.

- `npm.cmd run lint`, produkcioni `npm.cmd run build` (uključujući TypeScript i 50 generisanih stranica) i `git diff --check` prolaze.
- Chromium je proverio obe stranice u razvojnom i produkcionom statičkom prikazu sa prefiksom `/vrtic_panoramica`, na 360, 390, 768, 1024 i 1440 px: ukupno 20 prikaza bez horizontalnog preliva, teksta van ekrana, dupliranih ID oznaka ili JavaScript grešaka. Fredoka font se učitava.
- „Projekti” su neposredno iznad sačuvanih priredbi; humanitarna sekcija i organizacije nisu više u sadržaju te stranice. Nova humanitarna stranica prikazuje sva četiri naziva, teksta i uspešno učitana lokalna logotipa: SOS Dečija sela, Čep za hendikep, Budi human i NURDOR. Levi naslov ostaje lepljiv iznad 750 px, sa razmakom 110 px; na telefonu je u redovnom toku.
- Desktop i mobilni meni otvoreni su tastaturom u obe verzije. „Humanitarne akcije” su u grupi „Više od vrtića”; izbor otvara novu stranicu i sklapa meni. Provereni su oznaka aktuelne stranice i prelazi iz footera.
- Stari `/humanitarne-akcije/`, kao i `#humanitarne-akcije` na obe adrese projekata, stižu na novu stranicu uz query parametre, fragment i produkcioni prefiks. Proveren je i naknadni `hashchange`. Posle ponovnog učitavanja Next.js konfiguracije server vraća HTTP 308 za stari humanitarni URL, uz očuvan query. Statička stara adresa bez JavaScript-a nudi ispravan rezervni link.
- Vizuelno su pregledani [projekti na telefonu](previews/projects-updated-390.png) i humanitarne organizacije na [telefonu](previews/charities-organizations-390.png) i [računaru](previews/charities-organizations-1440.png). Skripta i objedinjeni rezultati su `.work/projects-charities-qa.mjs` i `.work/projects-charities-results.json`. Sajt nije objavljen.

## Naši saradnici na početnoj — 5. decembar 2026.

- Prolaze `npm.cmd run lint`, produkcioni `npm.cmd run build` sa proverom TypeScript-a i `git diff --check` za izmenjene fajlove. Završni build uključuje korisnikovu korekciju bez dugmeta za pauziranje.
- Chromium je proverio statički izvoz sa prefiksom `/vrtic_panoramica` na 360, 390, 768, 1024 i 1440 px, kao i razvojni prikaz na 390 i 1440 px, sa redovnim i smanjenim kretanjem: ukupno 14 prikaza bez horizontalnog preliva stranice ili JavaScript grešaka. Sekcija je neposredno pre `#kontakt`.
- Svaki prikaz ima osam izvornih saradnika, šest učitanih lokalnih logotipa sa očuvanim proporcijama i četiri aktivna spoljna linka. Fiskulturko i Kućica sreće ostaju bez odredišta; muzički saradnik i saradnik za ritmiku imaju tekstualne nazive. Ponovljena grupa nije u redosledu tastature ili pristupačnoj listi.
- Potvrdjeni su neprekidan spoj animacije, pauza pri pokazivanju, mirna ručno pomerljiva lista uz smanjeno kretanje i prolazak kroz sva četiri linka tasterom Tab, uključujući dovodjenje poslednjeg linka u vidljivi deo trake i vidljiv fokus. Sekcija nema dugmad.
- Klik na Vizim u svakom prikazu otvara novu karticu sa tačnim odredištem. Dodatno su provereni klik na ponovljeni English Club logo pri kraju petlje i dodir Vizima u mobilnom prikazu sa simulacijom dodira. Odredišta su presretnuta lokalnim odgovorom radi provere navigacije, bez učitavanja spoljnih stranica tokom ovih testova.
- Vizuelno su pregledani [računar](previews/partners-1440.png) i [telefon](previews/partners-390.png). Skripte i rezultati su `.work/partners-qa.mjs`, `.work/partners-click-qa.mjs` i `.work/partners-results.json`. Sajt nije objavljen.
- Posle naknadnog uklanjanja vidljivog scrollbara, Chromium je na 390 i 1440 px, sa redovnim i smanjenim kretanjem, potvrdio skriven scrollbar pre i posle fokusa linkova, bez rezervisane visine za skrol traku. Tab i dalje dovodi poslednji link u vidljivi deo. CSS skriva i standardni scrollbar i WebKit prikaz, uz očuvano horizontalno pomeranje.

## Ispravka uzrasta i opisa objekata — 5. decembar 2026.

- Prolaze `npm.cmd run lint`, produkcioni `npm.cmd run build` sa proverom TypeScript-a i `git diff --check`.
- Chromium je proverio `/vrtic_panoramica/o-vrticu/objekti-i-prostor/` na 360, 390, 768, 1024 i 1440 px. Panoramica prikazuje 12 meseci–3 godine i opis za najmladje; Panoramica Junior prikazuje 3–7 godina i opis za stariju decu. Zamenjeni su i nadnaslovi, naslovi i aktivnosti. Nema horizontalnog prelivanja ili JavaScript grešaka.
- Svaki objekat zadržava iste četiri fotografije u istom redosledu; svih osam se uspešno učitava. Uvećavanje, listanje strelicama, Escape i povratak fokusa rade na svim proverenim širinama. Vizuelno su pregledani Panoramica na računaru i Panoramica Junior na telefonu.
- Rezultati i snimci su `.work/locations-correction-results.json` i `.work/locations-corrected-*.png`. Ugradjene mape nisu učitavane u izolovanoj proveri. Sajt nije objavljen.

## Stranica Aktivnosti i nova adresa — 5. decembar 2026.

- Prolaze `npm.cmd run lint` i produkcioni `npm.cmd run build` sa proverom TypeScript-a. Statički izvoz sadrži 51 stranicu; pregled svih HTML linkova nije pronašao odredišta na stare adrese aktivnosti.
- Chromium je na 390 i 1440 px proverio svih šest stranica sa zajedničkom karticom: 12 prelazaka vodi na vrh `/vrtic_panoramica/vaspitno-obrazovni-rad/aktivnosti/`, sa `scrollY: 0`. Putanja stranice i naslov kartice pregledača koriste Aktivnosti; nema horizontalnog prelivanja ili JavaScript grešaka.
- Linkovi menija i footera koriste novu adresu sa fragmentima `#redovne-aktivnosti` i `#dodatne-izborne-aktivnosti`. Klikovi iz footera pravilno pozicioniraju obe sekcije.
- Obe stare adrese u razvojnom serveru vraćaju HTTP 308 direktno na novu adresu uz očuvan query. Statička preusmeravanja proverena su u 12 kombinacija širine, adrese i fragmenta, uz očuvane query parametre i prefiks. Bez JavaScript-a obe stare stranice nude ispravan rezervni link. Sajt nije objavljen.

## Pojednostavljena Eko-škola — 8. decembar 2026.

- Prolaze `npm.cmd run lint`, produkcioni `npm.cmd run build` sa proverom TypeScript-a i `git diff --check`.
- Chromium je proverio novu Eko-stranicu u statičkom izvozu sa prefiksom `/vrtic_panoramica` na 360, 390, 768, 1024 i 1440 px, kao i razvojnu verziju na 390 i 1440 px. Svih sedam prikaza je bez horizontalnog prelivanja, teksta van ekrana, dupliranih ID oznaka ili JavaScript grešaka; Fredoka se učitava.
- Uklonjeni su stari koraci, mreža šest koristi, tri ilustrativna primera i FAQ. Nove sekcije „Zelena patrola” i „Dok čuvamo prirodu, rastemo i mi” imaju tekstove u tonu sajta. Provereni su praćenje levog naslova sa odmakom 110 px u dve kolone i redovan tok na telefonu.
- PDF sertifikat vraća HTTP 200 i link zadržava novu karticu. Sve tri tematske fotografije ostaju; uvećavanje, listanje strelicom, Escape i vraćanje fokusa rade. Zajednički završni CTA ostaje prisutan.
- Vizuelno su pregledane obe nove sekcije na [računaru](previews/eco-zelena-patrola-1440.png) i [telefonu](previews/eco-zelena-patrola-390.png), uključujući „Dok čuvamo prirodu, rastemo i mi” na [računaru](previews/eco-benefiti-1440.png) i [telefonu](previews/eco-benefiti-390.png). Skripta i rezultati su `.work/eco-school-refresh-qa.mjs` i `.work/eco-school-refresh-results.json`. Sajt nije objavljen.

## Galerija u glavnom meniju — 8. decembar 2026.

- Prolaze `npm.cmd run lint`, `npm.cmd run build` sa proverom TypeScript-a i `git diff --check`.
- Pregled statičkog izvoza sa prefiksom `/vrtic_panoramica` na 360, 390, 768, 1024, 1241, 1279, 1280 i 1440 px potvrdio je zaglavlje unutar kontejnera, bez horizontalnog prelivanja. Sklopivi meni koristi se ispod 1280 px.
- Galerija je direktna stavka ispred Kutka za roditelje na računaru i telefonu; uklonjena je iz podmenija Život u vrtiću. Link otvara postojeću adresu galerije, oznaka aktuelne stranice je na Galeriji, a izbor zatvara mobilni meni. Provereni su Enter, Escape i sačuvan link u footer-u.
- Vizuelno su pregledani [računar](previews/gallery-menu-1440.png) i [telefon](previews/gallery-menu-390.png).

## Zasebna stranica vaspitno-obrazovnog rada — 8. decembar 2026.

- Prolaze `npm.cmd run lint`, produkcioni `npm.cmd run build` sa proverom TypeScript-a i `git diff --check`. Nova ruta `/vaspitno-obrazovni-rad/` uključena je u statički izvoz.
- Chromium je proverio razvojnu verziju i statički izvoz sa prefiksom `/vrtic_panoramica` na 360, 390, 768, 1024 i 1440 px. Nova stranica vraća HTTP 200, ima jedan glavni naslov, sva tri tekstualna bloka, UNICEF link u novoj kartici i ispravne metapodatke. Nema kartica programa, horizontalnog prelivanja ili JavaScript grešaka.
- Na početnoj više nema cele sekcije `#programi`, uvodnog teksta niti četiri kartice programa. Hero link vodi na novu stranicu. U oba okruženja na 390 i 1440 px provereni su otvaranje podmenija tastaturom, izbor nove stranice, zatvaranje menija, aktuelna stavka i povratak na vrh preko istog footer linka. Linkovi putanje sa aktivnosti, projekata i pojedinačnog programa takodje otvaraju novu stranicu.
- Vizuelno su pregledani [računar](previews/education-page-1440.png) i [telefon](previews/education-page-390.png). Skripta i rezultati su `.work/education-page-qa.mjs`, `.work/education-page-development-results.json` i `.work/education-page-production-results.json`. Sajt nije objavljen.

## Uklanjanje objekata i novosti sa početne — 8. decembar 2026.

- Prolaze `npm.cmd run lint`, produkcioni `npm.cmd run build` sa proverom TypeScript-a i `git diff --check` za izmenjene fajlove.
- Chromium je proverio statički izvoz sa prefiksom `/vrtic_panoramica` na 360, 390, 768, 1024 i 1440 px: sekcije `#objekti` i `#novosti` i njihovi omotači više ne postoje; nema horizontalnog prelivanja ili JavaScript grešaka. Početna više ne poziva učitavanje novosti.
- Pregledani su rasporedi na računaru i telefonu. Provera koristi lokalne resurse i poster umesto učitavanja videa; snimci i rezultati su `.work/home-sections-removed-1440.png`, `.work/home-sections-removed-390.png` i `.work/home-sections-removed-results.json`. Stranice objekata i aktuelnosti ostaju u produkcionom buildu. Sajt nije objavljen.

## Radionice emocionalnog razvoja na početnoj — 8. decembar 2026.

- Prolaze `npm.cmd run lint` i `npm.cmd run build` sa proverom TypeScript-a.
- Chromium je proverio statički izvoz sa prefiksom `/vrtic_panoramica` na 360, 390, 768, 1024 i 1440 px. Početna ima pet kartica; radionice zamenjuju Projekte i dogadjaje. Fotografija se učitava, ceo naslov je čitljiv i nema horizontalnog prelivanja ni JavaScript grešaka.
- Link je proveren tastaturom na 390 i 1440 px: otvara `/vaspitno-obrazovni-rad/aktivnosti/#emocionalni-razvoj` i pozicionira postojeći opis radionica u vidljivi deo ekrana. Stranica O nama zadržava postojeću karticu projekata.
- Vizuelno su pregledani [računar](previews/emotional-workshops-1440.png) i [telefon](previews/emotional-workshops-390.png). Snimci sekcije privremeno skrivaju lepljivo zaglavlje da ne prekriva kartice; stil sajta se ne menja. Skripta i rezultati su `.work/emotional-workshops-qa.mjs` i `.work/emotional-workshops-results.json`.

## Priredbe i događaji — 8. decembar 2026.

- Prolaze `npm.cmd run lint` i `npm.cmd run build`, uključujući TypeScript i statički izvoz.
- Chromium je proverio razvojnu verziju i produkcioni prikaz sa prefiksom `/vrtic_panoramica` na 360, 390, 768, 1024 i 1440 px. Naziv „Priredbe i događaji” prikazuje se u putanji stranice, metapodacima, meniju, footer-u i zajedničkoj kartici. Cela sekcija `#projekti` je uklonjena; posle uvoda slede priredbe i zajednički završni CTA. Nema horizontalnog prelivanja ni JavaScript grešaka.
- Na 390 i 1440 px provereni su zajednička kartica na stranici O nama, otvaranje podmenija tastaturom, prelazak na stranicu i zatvaranje menija. Stara adresa čuva query parametre, fragment i prefiks pri preusmeravanju; preusmeravanje starog humanitarnog fragmenta ostaje funkcionalno.
- Vizuelno su pregledani [računar](previews/priredbe-i-dogadjaji-1440.png) i [telefon](previews/priredbe-i-dogadjaji-390.png). Skripta i rezultati su `.work/events-qa.mjs`, `.work/events-development-results.json` i `.work/events-production-results.json`.

## Korekcije Aktivnosti i fotografija u Eko-školi — 8. decembar 2026.

- Prolaze `npm.cmd run lint`, produkcioni `npm.cmd run build` sa proverom TypeScript-a i `git diff --check` za izmenjene fajlove.
- Chromium je proverio obe stranice u statičkom izvozu sa prefiksom `/vrtic_panoramica` na 360, 390, 768, 1024 i 1440 px, kao i razvojnu verziju na 390 i 1440 px. Nema horizontalnog prelivanja ni JavaScript grešaka.
- Glavni naslov Aktivnosti nema tačke, a uvodni podnaslov i naziv „Veseli prstići” više nisu prikazani. Uklonjeni su uvod „Druženja i istraživanje”, ekološke aktivnosti i interaktivna soba. Noćenja, izleti i kulturne posete ostaju sa naslovima drugog nivoa. Linkovi footera pravilno pozicioniraju redovne i dodatne aktivnosti.
- Fotografija sadnje učitava se uz „Zelenu patrolu” u oba okruženja. Na računaru leva kolona ostaje lepljiva, a na telefonu fotografija stoji iznad teksta. Glavni naslov i podnaslov Eko-škole ostaju sačuvani.
- Vizuelno su pregledani Aktivnosti na [računaru](previews/activities-updated-1440.png) i [telefonu](previews/activities-updated-390.png), kao i Eko fotografija na [računaru](previews/eco-planting-1440.png) i [telefonu](previews/eco-planting-390.png). Rezultati su `.work/activity-content-review-development.json` i `.work/activity-content-review-production.json`.

## Uklanjanje sekcije „Dobro je da znate” sa Aktivnosti — 8. decembar 2026.

- Prolaze `npm.cmd run lint`, `npm.cmd run build` sa proverom TypeScript-a i `git diff --check` za izmenjene fajlove.
- Provera generisanog HTML-a `/vaspitno-obrazovni-rad/aktivnosti/` potvrdjuje da nema sekcije `#dogovor-sa-porodicom`, njenog nadnaslova, naslova, sva tri pitanja ni oba prateća linka. Svih 12 aktivnosti ostaje u postojećem redosledu; posle kulturnih poseta sledi zajednički završni CTA. Stranica ima jedan glavni naslov.

## Korekcije stranice O nama — 8. decembar 2026.

- Prolaze `npm.cmd run lint` i produkcioni `npm.cmd run build` sa proverom TypeScript-a.
- Chromium je proverio `/vrtic_panoramica/o-vrticu/o-nama/` na 360, 390, 768, 1024 i 1440 px. Naslov glasi „Lepši pogled na detinjstvo”; cela sekcija „Vrtić i porodica / Isti tim, od prvog dana.” je uklonjena. Posle `#tim` sledi zajednički završni CTA `#upoznajte-nas`.
- Svih pet prikaza vraća HTTP 200, ima jedan H1 i nema horizontalnog prelivanja ili JavaScript grešaka. Fotografija predstavljanja se učitava, a novi naslov ostaje unutar kolone. Vizuelno su pregledani računar i telefon; rezultati i snimci su `.work/about-page-updated-results.json`, `.work/about-story-updated-*.png` i `.work/about-team-cta-*.png`.

## Grupe u podmeniju O vrtiću — 8. decembar 2026.

- Prolaze `npm.cmd run lint`, `npm.cmd run build` sa proverom TypeScript-a i statičkim izvozom i `git diff --check`.
- Chromium je proverio `/o-vrticu/grupe/` u razvojnoj verziji i statičkom izvozu sa prefiksom `/vrtic_panoramica` na 360, 390, 768, 1024 i 1440 px. Svih deset prikaza vraća HTTP 200, ima jedan H1, šest celina sa kompletnim opisima, šest učitanih fotografija i podatke o broju dece, ishrani i vremenu boravka. Nema horizontalnog prelivanja, dupliranih ID oznaka ili JavaScript grešaka.
- Na 390 i 1440 px u oba okruženja provereni su redosled **O nama → Objekti i prostor → Grupe → Naš tim → Postani deo tima**, otvaranje podmenija i izbor Grupe tastaturom, zatvaranje nakon izbora, aktuelni link, Escape i vraćanje fokusa. Footer link vraća istu stranicu na vrh. Leva kolona je lepljiva iznad 750 px, a na telefonu ostaje iznad teksta.
- `/grupe/` vraća HTTP 308 u razvojnoj serverskoj verziji. Statička verzija preusmerava u pregledaču. Obe čuvaju query parametre i fragment; statička čuva i produkcioni prefiks.
- Vizuelno su pregledani uvod i prva grupa na [računaru](previews/groups-top-1440.png) i [telefonu](previews/groups-top-390.png), kao i [desktop sadržaj](previews/groups-content-1440.png) i [mobilni sadržaj](previews/groups-content-390.png). Skripta i rezultati su `.work/groups-qa.mjs`, `.work/groups-development-results.json` i `.work/groups-production-results.json`. Sajt nije objavljen.

## Panoramica vikend kampovi — 8. decembar 2026.

- Prolaze `npm.cmd run lint`, `npm.cmd run build` sa proverom TypeScript-a i statičkim izvozom i `git diff --check`.
- Chromium je proverio novu `/vaspitno-obrazovni-rad/vikend-kampovi/` u razvojnoj verziji i statičkom izvozu sa prefiksom `/vrtic_panoramica` na 360, 390, 768, 1024 i 1440 px. Svih deset prikaza vraća HTTP 200, ima jedan glavni naslov, svih pet celina i deset pasusa. Svaka celina ima po jednu različitu, učitanu fotografiju ispod podnaslova; nema horizontalnog prelivanja, dupliranih ID oznaka ili JavaScript grešaka.
- Na 390 i 1440 px u oba okruženja proveren je link iz postojeće sekcije kampova na Aktivnostima, navigacija tastaturom do vrha nove stranice i povratak preko putanje stranice. Kontakt link zadržava ispravno odredište. Leva kolona je lepljiva iznad 750 px, a na telefonu ostaje iznad teksta.
- Vizuelno su pregledani [uvod na računaru](previews/camps-top-1440.png), [uvod na telefonu](previews/camps-top-390.png), [prva celina na računaru](previews/camps-content-1440.png) i [prva celina na telefonu](previews/camps-content-390.png). Skripta i rezultati su `.work/camps-qa.mjs`, `.work/camps-development-results.json` i `.work/camps-production-results.json`. Fotografije i datumi čekaju korisnikove materijale; sajt nije objavljen.

## Uklanjanje ishrane sa početne — 10. decembar 2026.

- Prolaze `npm.cmd run lint`, produkcioni `npm.cmd run build` sa proverom TypeScript-a i statičkim izvozom i `git diff --check` za izmenjene fajlove.
- Chromium je proverio početnu sa prefiksom `/vrtic_panoramica` na 360, 390, 768, 1024 i 1440 px, uz smanjeno kretanje. Cela sekcija `#ishrana` je uklonjena; posle `#o-vrticu` sledi galerija, zatim saradnici i završni CTA. Svih pet prikaza ima jedan H1, učitan Fredoka font i nema horizontalnog prelivanja ili JavaScript grešaka.
- Vizuelno su pregledani prelazi na 390 i 1440 px (`.work/home-without-food-390.png` i `.work/home-without-food-1440.png`); rezultati su `.work/home-without-food-results.json`. Footer link i zasebna stranica `/zivot-u-vrticu/ishrana/` sa jelovnikom ostaju dostupni, uz HTTP 200. Provera je ograničena na lokalne resurse i raspored, bez reprodukcije videa. Sajt nije objavljen.

## Novi sadržaj Kutka za roditelje — 10. decembar 2026.

- Prolaze `npm.cmd run lint`, produkcioni `npm.cmd run build` sa proverom TypeScript-a i statičkim izvozom i `git diff --check` za izmenjene fajlove.
- Chromium je proverio `/kutak-za-roditelje/` u razvojnoj verziji i statičkom izvozu sa prefiksom `/vrtic_panoramica` na 360, 390, 768, 1024 i 1440 px. Svih deset prikaza vraća HTTP 200, ima jedan H1, pet novih celina, 15 praktičnih smernica i pet različitih, učitanih fotografija sa alt opisima. Nema horizontalnog prelivanja, dupliranih ID oznaka ili JavaScript grešaka. Fredoka se učitava; leva kolona je lepljiva iznad 750 px i u redovnom toku na telefonu.
- Prethodne sekcije saradnje i edukacije, FAQ, kartice novosti i link za preuzimanje nisu prikazani. Na 390 i 1440 px u oba okruženja link sa Upisa provereno radi tastaturom i pozicionira novu celinu `#adaptacija-deteta` ispod zaglavlja, uz postojeći prilagodjeni razmak za telefon i računar.
- Vizuelno su pregledani [uvod na računaru](previews/parents-updated-top-1440.png), [uvod na telefonu](previews/parents-updated-top-390.png), cela mobilna stranica i pojedinačne celine na obe širine. Skripta i rezultati su `.work/parents-content-qa.mjs`, `.work/parents-content-development-results.json` i `.work/parents-content-production-results.json`; snimci celina su `.work/parents-updated-*.png`. Provera je lokalna; CMS sadržaj i objavljeni sajt nisu menjani.

## Diskretni ukrasi nedeljnog jelovnika — 10. decembar 2026.

- Prolaze `npm.cmd run lint`, produkcioni `npm.cmd run build` sa proverom TypeScript-a i statičkim izvozom i `git diff --check` za izmenjene fajlove.
- Chromium je proverio `/zivot-u-vrticu/ishrana/` u razvojnoj verziji i statičkom izvozu sa prefiksom `/vrtic_panoramica` na 360, 390, 750, 751, 768, 843, 844, 845, 846, 1024, 1351, 1439 i 1440 px, uz smanjeno kretanje. Svih 26 prikaza vraća HTTP 200, bez horizontalnog prelivanja stranice ili JavaScript grešaka. Ukrasi ostaju unutar sekcije i ne prekrivaju naslov ili tabelu.
- Sačuvano je svih pet radnih dana, pet kolona i 20 polja obroka, sa oznakama redova i kolona. Tabela ima fokus tastature; strelica udesno pomera sadržaj, a poslednja kolona je dostupna. Uputstvo za pomeranje prikazuje se kada tabela prevazilazi širinu kontejnera. SVG ilustracije su dekorativne i izuzete iz čitača ekrana.
- Vizuelno su pregledani [računar](previews/menu-decorated-1440.png) i [telefon](previews/menu-decorated-390.png). Skripta i rezultati su `.work/menu-decoration-qa.mjs`, `.work/menu-decoration-development-results.json` i `.work/menu-decoration-production-results.json`. Sajt nije objavljen.

## Učenje i istraživanje van granica vrtića — 10. decembar 2026.

- Prolaze `npm.cmd run lint`, produkcioni `npm.cmd run build` sa proverom TypeScript-a i statičkim izvozom i `git diff --check` za izmenjene fajlove.
- Chromium je proverio sekciju `#posete-kulturnim-ustanovama` na stranici Aktivnosti u razvojnoj verziji i statičkom izvozu sa prefiksom `/vrtic_panoramica`, na 360, 390, 768, 1024 i 1440 px. Svih deset prikaza ima novi naslov, četiri podnaslova, pet pasusa, tri liste i svih 15 stavki. Sekcija nema linkove ni dugmad; stranica ima jedan H1.
- Fotografija i Fredoka se učitavaju, leva kolona prati skrolovanje iznad 750 px, a na telefonu je iznad teksta. Nema horizontalnog prelivanja, teksta van ekrana ni JavaScript grešaka. Vizuelno su pregledani računar i telefon; snimci i rezultati su `.work/learning-outside-development-*.png`, `.work/learning-outside-production-*.png` i `.work/learning-outside-*-results.json`.

## Mali bočni ukrasi jelovnika — 10. decembar 2026.

- Prolaze `npm.cmd run lint`, `npm.cmd run build` sa TypeScript proverom i statičkim izvozom i `git diff --check` za izmenjene fajlove.
- Chromium je proverio razvojni i produkcioni prikaz `/zivot-u-vrticu/ishrana/` sa prefiksom `/vrtic_panoramica` u statičkoj verziji, na 360, 390, 768, 1024, 1350, 1351, 1440, 2560 i 3304 px. Svih 18 prikaza vraća HTTP 200, bez horizontalnog prelivanja stranice ili JavaScript grešaka. Pet malih SVG motiva ostaje unutar sekcije, uz ivice i bez preklapanja sa sadržajem.
- Najveće CSS dimenzije ikonica su 48 × 64 px. Provera bez njihovih CSS klasa potvrdjuje ograničene dimenzije i nepromenjenu visinu sekcije. Svi ukrasi su apsolutno postavljeni i izuzeti iz čitača ekrana. Postojećih pet dana, pet kolona, 20 polja obroka i pomeranje tabele tastaturom ostaju dostupni.
- Vizuelno su pregledani [računar](previews/menu-side-details-1440.png) i [telefon](previews/menu-side-details-390.png). Provera je u `.work/menu-decoration-qa.mjs`, a rezultati u `.work/menu-sides-development-results.json` i `.work/menu-sides-production-results.json`. Sajt nije objavljen.

## Patern voća i povrća sa lebdenjem — 10. decembar 2026.

- Prolaze `npm.cmd run lint`, `npm.cmd run build` sa TypeScript proverom i statičkim izvozom i `git diff --check` za izmenjene fajlove.
- Chromium je proverio razvojnu i produkcionu `/zivot-u-vrticu/ishrana/` na 360, 390, 768, 1024, 1440 i 2560 px; statički prikaz koristi prefiks `/vrtic_panoramica`. Svih 12 prikaza vraća HTTP 200, bez horizontalnog prelivanja ili JavaScript grešaka. Patern popunjava celu sekciju i ponavlja 12 motiva iz pet SVG crteža. ID oznake su jedinstvene; dekorativni sloj ne prima klikove, a tabela ostaje na neprozirnoj podlozi.
- Provereno je stvarno pomeranje crteža: menjaju se CSS transformacije i snimljeni pikseli kroz vreme. Fokus u tabeli pauzira animaciju; uz smanjeno kretanje animacije nema. Uklanjanje paterna ne menja visinu sekcije. Svih pet dana, pet kolona, 20 polja obroka i horizontalno pomeranje tastaturom ostaju dostupni.
- Vizuelno su pregledani [računar](previews/menu-pattern-1440.png) i [telefon](previews/menu-pattern-390.png). Skripta je `.work/menu-decoration-qa.mjs`; rezultati su `.work/menu-pattern-development-results.json` i `.work/menu-pattern-production-results.json`. Sajt nije objavljen.

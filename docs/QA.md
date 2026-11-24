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

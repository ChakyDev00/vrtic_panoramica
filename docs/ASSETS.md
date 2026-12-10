# Materijali početne stranice

## Fotografije i tekstovi Kutka za roditelje — 10. decembar 2026.

Novi sažeti sadržaj potiče iz korisnikove slike sa tekstovima o polasku u vrtić, odvajanju, griženju, prestanku dojenja i popustljivom roditeljstvu. Stranica koristi pet postojećih, pregledanih lokalnih fotografija: `panoramica/news-adaptation.webp` (polazak), `panoramica/news-connection.webp` (odvajanje), `gallery-demo/creative-workshop.webp` (izražavanje kroz igru), `groups/mladja-jaslena.webp` (rano odrastanje) i `gallery-demo/storytime.webp` (toplina i granice). Nisu generisane niti preuzimane nove fotografije. Izvorna evidencija ovih materijala ostaje u odgovarajućim odeljcima ovog dokumenta; fotografije su ilustracije tema, bez nove tvrdnje o mestu ili učesnicima.

Pri sažimanju zdravstveno osetljivog dela proverene su smernice [HSE o postepenom prestanku dojenja](https://www2.hse.ie/babies-children/breastfeeding/stopping-breastfeeding/). Umesto roka iz priloga koristi se individualni pristup, bez predloga zamene mlečnih obroka za odredjeni uzrast. Pristup griženju proveren je prema [NAEYC smernicama za porodice](https://www.naeyc.org/our-work/families/understanding-and-responding-children-who-bite): mirna granica, briga o povredjenom detetu, posmatranje povoda i bez posramljivanja ili uzvraćanja ugriza.

## Fotografije na stranici objekata — 2. decembar 2026.

Prema novim korisnikovim prilozima, `/objekti/` ponovo koristi svih osam fotografija prostora iz zajedničkog lokalnog `galleryPhotos` skupa: `gallery-1`, `gallery-9`, `gallery-4`, `gallery-8`, `gallery-5`, `room-2`, `gallery-7` i `gallery-6`. Poreklo iz stare galerije evidentirano je ispod. Fotografije kuhinje i doktorske sobe nisu uključene. Postojeća ilustrativna raspodela po objektima nije menjana niti predstavlja novu potvrdu pripadnosti; klijent je finalno proverava pre objave. Nisu preuzimani novi materijali. Najavljene fotografije i klipovi tima iz priloga nisu dostavljeni ovom izmenom.

## Montaža za predstavljanje vrtića — 2. decembar 2026.

Na korisnikov zahtev video u sekciji „Veliki svet počinje malim koracima” ponovo je montiran direktno iz dostavljenih `WhatsApp Video 2026-11-26 at 15.11.11.mp4` i `WhatsApp Video 2026-11-26 at 15.14.03.mp4`. Oba izvora imaju 576 × 1024 px i 30 fps. Nova montaža koristi punu izvornu širinu i kadar 576 × 640, bez prethodnog pretvaranja u široki video i dodatnog gubitka detalja pri popunjavanju okvira. Nije dodavana veštačka HD rezolucija.

- `public/videos/panoramica-about-tour.mp4`: H.264 High/Level 3.1, 576 × 640, 30 fps, AAC 128 kb/s, 15,3 sekunde, 4.913.602 bajta. CRF 18, preset `slow`, `yuv420p`, `+faststart`; blaga korekcija kontrasta, boje i oštrine.
- Šest kadrova iz oba izvora ima prelaze od 0,3 sekunde, uključujući povratak na početni kadar radi neprekidne petlje. Iz drugog snimka sačuvan je jedan kontinuirani deo originalnog zvuka, sa tihim početkom i krajem; reprodukcija na sajtu ostaje početno bez zvuka.
- `public/images/panoramica-about-tour-poster.webp`: kadar iz nove montaže, 576 × 640, 53.632 bajta. Poster odgovara novom snimku.
- Ponovljiva montaža i izbor vremenskih intervala su u `scripts/build-about-video.mjs`; pokretanje: `node scripts/build-about-video.mjs "putanja/do/15.11.11.mp4" "putanja/do/15.14.03.mp4"`. Potreban je lokalni FFmpeg.

Ovo zamenjuje kratki WebM samo u predstavljanju vrtića. Izvorni snimci ostaju neizmenjeni, a zasebni originalni Hero video ostaje u svom bloku. Ograničenja kompresovanih izvora ostaju vidljiva pri većim uvećanjima.

## Originalni Hero video sa starog sajta — 2. decembar 2026.

Preuzet je [Panoramica promo video](https://www.youtube.com/watch?v=ZGUOZCijO4E), YouTube ID `ZGUOZCijO4E`, koji stara početna stranica povezuje kroz `data-ytid`. Izvor preuzet u 1920 × 1080, 25 fps, H.264/AAC formatu ima 51.465.725 bajtova i traje 113,128 sekundi. Zadržani su ceo snimak, proporcije, broj kadrova u sekundi i originalni zvuk.

| Lokalni materijal | Optimizacija i veličina |
| --- | --- |
| `public/videos/panoramica-original-1080.mp4` | H.264/AAC, 1920 × 1080, 25 fps; 39.865.367 bajtova, oko 23% manje od izvora |
| `public/videos/panoramica-original-720.mp4` | H.264/AAC, 1280 × 720, 25 fps; 20.918.491 bajt, oko 59% manje od izvora; bira se do 750 px |
| `public/images/panoramica-original-poster.webp` | Kadar na 18. sekundi originala, 1920 × 1080 WebP; 64.734 bajta |

Video je kodiran pomoću FFmpeg-a: `libx264`, preset `medium`, CRF 27, `yuv420p`, ključni kadar na 50 frejmova, AAC 96 kb/s i `+faststart`. Desktop koristi High/Level 4.0, mobilni High/Level 3.1. `moov` podaci su na početku radi reprodukcije pre završetka preuzimanja. Poređenje desktop verzije sa izvorom, uz uzorak jednog kadra u sekundi, daje SSIM 0,988667; vizuelno su pregledani različiti kadrovi na mobilnoj i desktop širini. Ranije dostavljeni kratki WebM i poster ostaju za zaseban video u predstavljanju vrtića.

## Početni materijali — 18. novembar 2026.

Izvor: postojeći javni sajt [PU Panoramica](https://www.panoramica.rs/), preuzeto 18. novembra 2026. Fotografije su lokalno optimizovane u WebP bez dodavanja ili menjanja prikazanih sadržaja. Konačan izbor i dozvole proveravaju se pre objave.

U radnoj verziji nema fotografija iz dizajnerskih referenci niti generisanih fotografija dece. Fotografije prostora nisu pouzdano povezane sa pojedinačnim objektima i tako su označene. Fotografije blog objava koriste se samo uz odgovarajuće arhivske tekstove.

| Lokalni naziv (`public/images/panoramica/`) | Izvor u `https://www.panoramica.rs/wp-content/uploads/` |
| --- | --- |
| `gallery-1.webp` | `2020/06/slika-1.png` |
| `gallery-3.webp` | `2020/06/slika-3.png` |
| `gallery-4.webp` | `2020/06/slika-4.png` |
| `gallery-5.webp` | `2020/06/slika-5.png` |
| `gallery-6.webp` | `2020/06/slika-6.png` |
| `gallery-7.webp` | `2020/06/slika-7.png` |
| `gallery-8.webp` | `2020/06/slika-8.png` |
| `gallery-9.webp` | `2020/06/slika-9.png` |
| `room-2.webp` | `2016/05/slika-21.jpg` |
| `kitchen-1.webp` | `2020/05/kuhinja-2.jpg` |
| `news-salt.webp` | `2024/02/slana-soba-580x375.jpg` |
| `news-adaptation.webp` | `2020/06/blog-1-580x375.jpg` |
| `news-connection.webp` | `2020/06/blog-2-580x375.jpg` |

Dodatno pripremljeni materijali koji trenutno nisu prikazani: `about.webp` (`2020/05/panoramica-o-nama.jpg`), `activity.webp` (`2025/03/panoramica-programi.jpg`), `room-1.webp` (`2016/05/slika-22.jpg`) i `kitchen-2.webp` (`2020/05/kihinja-1.jpg`). Ukupno je pripremljeno 17 fotografija; 13 različitih prikazano je na početnoj.

Logo `public/images/logo.jpg` dostavljen je u projektu i čuva izvorne proporcije. Ilustracije programa i dekorativni motivi su SVG elementi u kodu, stilom usklađeni sa paletom, bez tuđih maskota.

Fredoka je preuzeta preko Google Fonts servisa i koristi se lokalno. OFL licenca je u `app/fonts/OFL.txt`.

## Panoramica logo bez Eco-Schools oznake — 24. novembar 2026.

Zaglavlje i footer svih stranica koriste zajednički `PanoramicaLogo`. CSS kadar prikazuje desni deo postojećeg transparentnog logotipa (x=270–1047, 777 × 279 px), bez Eco-Schools oznake sa leve strane. Originalni natpis, slogan, točak, boje i transparentnost ostaju sačuvani, bez ponovnog generisanja slike. Izvorni fajlovi su sačuvani; `eco-schools-logo.png` se i dalje samostalno prikazuje u Eko-škola sekcijama i na njenoj stranici.

## Transparentni logo

[logo-transparent.png](../public/images/logo-transparent.png) je verzija logotipa sa alfa kanalom, korišćena u zaglavlju i footer-u. Pripremljena je ugrađenim ImageGen alatom na osnovu dostavljenog `logo.jpg`, uz uklanjanje bele pozadine. Transparentni spoljašnji razmak je skraćen i rezultat smešten u proporcije 349:93, u rezoluciji 1047 × 279 px. Vizuelno je upoređen na krem i tamnoj podlozi. Izvorni JPG je sačuvan.

Korišćen prompt:

> Use case: background-extraction. Edit target: the supplied existing Panoramica logo image. Remove ONLY its white / near-white background and make it genuinely transparent. Preserve the entire original logo exactly, including the Eco-Schools tree/book emblem on the left, the script Panoramica wordmark, the tiny slogan 'Lepši pogled na detinjstvo', and the Ferris wheel with children on the right. Keep all original colors, outlines, typography, spacing, fine details, composition and wide 349:93 proportions. No redesign, no added elements, no cropping, no replacement text, no shadows or new backdrop. This is faithful background extraction for the website's header and footer, not a logo recreation. Transparent alpha background.

## Eco-Schools logo

`public/images/eco-schools-logo.png` je originalni PNG sa transparentnom pozadinom, preuzet 24. novembra 2026. sa [zvaničnog sajta Eco-Schools](https://www.ecoschools.global/). Koristi se u zajedničkom bloku za CLIL i Eko-školu, u izvornim bojama i proporcijama, bez obrade slike. Izvorna datoteka: [Eco-schools_logo.png](https://images.squarespace-cdn.com/content/v1/552bcd30e4b02ed06b97c76d/f1ac0928-0d37-4014-8061-f44a5e1f2c04/Eco-schools_logo.png?format=500w).

## Materijali tri unutrašnje stranice — 24. novembar 2026.

Naš mali svet, Naša dva objekta i Ishrana koriste postojeće lokalne fotografije iz ove evidencije. Fotografije nisu generisane niti su korišćene slike dizajnerskih referenci. Na zahtev korisnika, raspodela po objektima služi kao demo koncept: Panoramica koristi `gallery-1`, `gallery-3`, `gallery-9`, a Junior `room-2`, `gallery-5`, `gallery-6`. Konačnu pripadnost i izbor klijent potvrđuje naknadno. `gallery-3` i `gallery-4` koriste se i na stranici o vrtiću; `kitchen-1` i `gallery-9` na stranici o ishrani. Stručni tim predstavljen je ulogama i postojećim SVG ikonama, bez izmišljenih portreta ili imena. Opisi aktivnosti i uzrasti objekata i nedeljni jelovnik su demo sadržaj, a ne podaci preuzeti sa postojećeg sajta.

## Demo tim i Eko-škola — dopuna 24. novembra 2026.

Po naknadnom zahtevu za imenovanim zaposlenima, `app/data/team.ts` sadrži 12 demo imena i opisa u pet profesija. To nisu stvarni zaposleni Panoramice; iznad spiska stoji oznaka „Demo tim”. Po poslednjoj korekciji inicijali su zamenjeni demo fotografijama, popisanim ispod.

Nova stranica `/eko-skola/` koristi postojeći originalni Eco-Schools logo. Opšti opis programa oslanja se na [zvanični Eco-Schools sajt](https://www.ecoschools.global/), pregledan 24. novembra 2026; status Panoramice potvrđen je klijentovim mejlom i naveden i na [postojećoj stranici ustanove](https://www.panoramica.rs/o-vrticu/). Primeri aktivnosti su tekst za koncept, jasno označen, bez izmišljenih završenih projekata ili datuma sertifikacije.

## Demo fotografije zaposlenih — 24. novembar 2026.

Portreti u `public/images/team-demo/` preuzeti su sa Pexels-a za prikaz koncepta, prema [Pexels licenci](https://www.pexels.com/license/). To nisu fotografije zaposlenih Panoramice i nisu dokaz stručnih uloga osoba sa slika. Sekcija izričito označava fotografije, imena i opise kao demo. Klijent dostavlja stvarne portrete za konačnu zamenu. Datoteke su lokalni WebP, širine do 480 px, bez generisanja ili menjanja lica. CSS koristi `object-fit: cover` za prikaz preko cele visine leve strane kartice.

| Lokalna datoteka | Izvor fotografije |
| --- | --- |
| `demo-01.webp` | [Pexels 415829](https://www.pexels.com/photo/415829/) |
| `demo-02.webp` | [Pexels 774909](https://www.pexels.com/photo/774909/) |
| `demo-03.webp` | [Pexels 1239291](https://www.pexels.com/photo/1239291/) |
| `demo-04.webp` | [Pexels 733872](https://www.pexels.com/photo/733872/) |
| `demo-05.webp` | [Pexels 762020](https://www.pexels.com/photo/762020/) |
| `demo-06.webp` | [Pexels 1587009](https://www.pexels.com/photo/1587009/) |
| `demo-07.webp` | [Pexels 1181686](https://www.pexels.com/photo/1181686/) |
| `demo-08.webp` | [Pexels 1181424](https://www.pexels.com/photo/1181424/) |
| `demo-09.webp` | [Pexels 1130626](https://www.pexels.com/photo/1130626/) |
| `demo-10.webp` | [Pexels 1130625](https://www.pexels.com/photo/1130625/) |
| `demo-11.webp` | [Pexels 3763188](https://www.pexels.com/photo/3763188/) |
| `demo-12.webp` | [Pexels 220453](https://www.pexels.com/photo/220453/) |

## CLIL sadržaj i ilustracije — 24. novembar 2026.

Stranica `/clil/` koristi postojeće ilustracije programa (`colors`, `flower`, `book`) i zajedničku ilustraciju razgovora `ClilArt` iz `learning-features.tsx`. Novi bitmap materijali i fotografije nisu dodavani. Sadržaj je autorski preoblikovan za roditelje, uz [postojeći opis CLIL rada Panoramice](https://www.panoramica.rs/clil-metoda-ucenja/) i [British Council: CLIL — A lesson framework](https://www.teachingenglish.org.uk/professional-development/teachers/knowing-subject/clil-lesson-framework), pregledane 24. novembra 2026.

Primeri boja, prirode i pokreta, engleske rečenice i prikaz četiri koraka služe da objasne pristup, a nisu evidencija sprovedenih aktivnosti. Koristi su predstavljene kao mogućnosti koje pristup pruža. Konačni uzrast, raspored i organizacija grupa čekaju potvrdu klijenta; stranica ne proširuje CLIL na sve uzraste.

## Dorada Eko-škole prema CLIL stranici — 24. novembar 2026.

Eko-stranica ponovo koristi originalni lokalni Eco-Schools logo i ilustracije `flower`, `colors` i `book`. Nove fotografije, generisane slike ili zavisnosti nisu dodavane. Opšti opis programa proverava se prema [Eco-Schools](https://www.ecoschools.global/), a veza istraživanja, svakodnevnih postupaka i okruženja prema [Eco-Schools Early Years](https://www.ecoschools.global/early-years), pregledanim 24. novembra 2026. Tekstovi su autorski prilagođeni roditeljima; konkretna bašta, rad sa papirom i priča o vodi su jasno označeni ilustrativni primeri, ne evidencija sprovedenih projekata. Prikaz četiri koraka je primer jedne aktivnosti, ne zvanična metodologija programa u sedam koraka. Potvrda sertifikata Panoramice i dalje dolazi iz klijentovog mejla (PRD 23).

## Objave i izvorni datumi

- [Slana soba](https://www.panoramica.rs/2024/02/06/slana-soba/) — 6. februar 2024.
- [Prilagođavanje deteta na vrtić](https://www.panoramica.rs/2020/06/03/prilagodjavanje-deteta-na-vrtic/) — 3. jun 2020.
- [Važnost razvoja privrženosti](https://www.panoramica.rs/2020/06/03/vaznost-razvoja-privrzenosti-za-srecan-zivot-vaseg-deteta/) — 3. jun 2020. Naslov kartice skraćen za početnu.

Datumi ažuriranja starih stranica nisu korišćeni kao datumi novih objava. Uvodi kartica su kratki predlozi teksta.


## Stranice programa ? 24. novembar 2026.

?etiri stranice koriste iste nazive, uzraste, pastelne boje i SVG ilustracije kao postoje?e kartice po?etne. Detaljni opisi, ciljevi, primeri aktivnosti i tekstovi o saradnji sa porodicom novi su predlozi za koncept, jasno ozna?eni do potvrde klijenta. Podaci su objedinjeni u `app/data/programs.ts`; nisu predstavljeni kao kona?an zvani?ni program. Nove fotografije ili spoljni izvori nisu dodavani za ove stranice. CLIL/Eko blok koristi postoje?i sadr?aj i lokalni Eco-Schools logo.

## Demo galerija i blogovi — 24. novembar 2026.

Galerija koristi osam postojećih fotografija prostora i četiri nove ilustrativne fotografije sa Pexels-a. One nisu fotografije Panoramice, njene dece ili događaja. Demo status naveden je iznad galerije, na odgovarajućim karticama, u alt opisima, uvećanom prikazu i napomenama. Fotografije služe za pregled kategorija „Aktivnosti” i „Događaji”; konačan materijal dostavlja vrtić. Lokalni fajlovi su preuzeti u WebP formatu širine do 1.200 px, bez AI generisanja ili menjanja sadržaja. Izvor: [Pexels licenca](https://www.pexels.com/license/).

| Datoteka u public/images/gallery-demo/ | Izvor |
| --- | --- |
| painting.webp | [cottonbro studio, Pexels 7898625](https://www.pexels.com/photo/children-during-an-art-class-at-school-7898625/) |
| creative-workshop.webp | [Natalia Olivera, Pexels 30594011](https://www.pexels.com/photo/child-enjoying-creative-art-activity-at-school-30594011/) |
| celebration.webp | [Pexels 31972323](https://www.pexels.com/photo/vibrant-birthday-party-decor-with-balloons-31972323/) |
| birthday.webp | [Pexels 33737225](https://www.pexels.com/photo/child-at-birthday-party-with-balloons-and-crown-33737225/) |

Nove blog stranice koriste postojeće news-salt, news-adaptation i news-connection fotografije uz odgovarajuće teme, naslove i sačuvane datume arhive. Tela tekstova u app/data/news.ts su autorski demo primeri za pregled izgleda, a ne preneti originalni članci ili stručni saveti. Oznaka je vidljiva na pregledu, početnoj, svakoj pojedinačnoj objavi i u footer napomenama. Konačne objave bira i dostavlja vrtić.

Po dodatnom zahtevu korisnika, galerijske fotografije imaju `locationId` za Panoramicu ili Panoramicu Junior. Raspodela po objektima je demo, nije utvrđena na osnovu fotografija. Na svakom objektu su četiri prostora, jedna aktivnost i jedan događaj. Napomena iznad fotografija jasno navodi privremenost raspodele; konačnu pripadnost određuje klijent.

## Demo fotografije Eko i CLIL aktivnosti — dopuna 24. novembra 2026.

Korisnik je odobrio demo fotografije za obe tematske stranice i zajedničku galeriju. Za CLIL su ponovo upotrebljene postojeće `painting.webp` i `creative-workshop.webp`, uz fotografiju zajedničkog čitanja. Eko-škola prikazuje sadnju, posmatranje listova i razvrstavanje materijala. Fotografije ilustruju teme; ne dokumentuju ranije aktivnosti Panoramice niti potvrđuju jezik na kom je prikazana aktivnost sprovedena. Demo status je vidljiv u sekcijama, na karticama, u alt opisima i dijalogu. Nema izmišljenih datuma.

Četiri nova fajla su lokalni WebP širine 1.200 px, bez generisanja i izmene prikazanih osoba. Preuzeti su sa Pexels-a, prema [Pexels licenci](https://www.pexels.com/license/).

| Datoteka u `public/images/gallery-demo/` | Izvor |
| --- | --- |
| `planting.webp` | [Anna Shvets, Pexels 11286041](https://www.pexels.com/photo/boy-and-girl-fixing-a-pot-11286041/) |
| `nature-discovery.webp` | [Ankit Rainloure, Pexels 30726651](https://www.pexels.com/photo/young-boy-exploring-nature-in-the-garden-30726651/) |
| `recycling.webp` | [Anna Shvets, Pexels 11286090](https://www.pexels.com/photo/boy-in-brown-sweater-holding-a-used-bottle-11286090/) |
| `storytime.webp` | [Yan Krukau, Pexels 8613089](https://www.pexels.com/photo/woman-reading-a-book-to-the-children-8613089/) |

`galleryPhotos` je jedinstveni izvor svih fotografija; `activityIds` povezuje ih sa Eko-školom i/ili CLIL-om. Tematske stranice izdvajaju te iste zapise. Ukupan prikaz sada ima 16 fotografija, po osam za svaki objekat sa demo raspodelom: četiri prostora, tri aktivnosti i jedan događaj. Arhivske Eko fotografije pregledane tokom istraživanja nisu uključene u ovu demo izvedbu.

## Šest posebnosti Panoramice — 27. novembar 2026.

Nova zajednička sekcija ponovo koristi lokalne `panoramica/news-adaptation.webp` (CLIL, istraživanje slova), `panoramica/news-salt.webp` (slana soba), `gallery-demo/storytime.webp` (biblioteka) i `gallery-demo/planting.webp` (Eko-škola). Originalni Eco-Schools logo prikazuje se kao mala oznaka na Eko kartici. Dve nove fotografije su lokalni WebP širine 1.200 px, preuzete sa Pexels-a prema [Pexels licenci](https://www.pexels.com/license/), bez generisanja ili menjanja prikazanih osoba.

| Datoteka u `public/images/experiences/` | Izvor |
| --- | --- |
| `camping.webp` | [Kampus Production, Pexels 6482322](https://www.pexels.com/photo/father-and-children-sitting-inside-the-tent-6482322/) |
| `sleepover.webp` | [Snapwire, Pexels 101523](https://www.pexels.com/photo/girl-sleeping-with-her-brown-plush-toy-101523/) |

Fotografije biblioteke, Eko aktivnosti, kampova i prespavanjca su demo ilustracije tema, ne fotografije dece ili aktivnosti Panoramice. Kartice, alt opisi i uvodne stranice izričito navode demo status. Konačne fotografije i organizacione detalje dostavlja vrtić. Ove dve nove fotografije nisu automatski dodate u postojeću galeriju aktivnosti.

Od 5. decembra 2026. postojeći `experiences/camping.webp` ponovo se koristi kao ilustracija sekcije „Vikend kampovi za decu” na `/vaspitno-obrazovni-rad/dodatne-aktivnosti/`. Hor Panoramica ima tekstualni prikaz. Montessori program je uklonjen iz javnog sadržaja; njegov raniji slikovni materijal ostaje u arhivi projekta. Prethodno ukidanje vidljivih demo oznaka ostaje na snazi.

## Hero video i poster — 27. novembar 2026.

Korisnik je dostavio oba fajla i zatražio njihovo postavljanje u hero. Kopirani su bez izmena iz Downloads foldera u lokalne javne materijale projekta.

| Datoteka | Podaci |
| --- | --- |
| `public/videos/panoramica-hero-hq.webm` | 4.013.181 bajt; VP9, 1280 × 720; Opus zvuk; 11,042 sekunde |
| `public/images/panoramica-hero-poster-hq.webp` | 172.596 bajtova; dostavljeni poster, prikazan tokom učitavanja i kao rezervna pozadina |

Video zamenjuje tri hero fotografije; postojeća galerija zadržava svoj izbor fotografija. Zvuk je početno isključen i uključuje se samo korisnikovom radnjom.

## Nova struktura i Kutak za roditelje — 27. novembar 2026.

- Nove stranice ponovo koriste postojeće lokalne fotografije prostora, arhivsku `news-adaptation.webp` i ranije odobrene demo fotografije `nature-discovery.webp`, `celebration.webp` i `planting.webp`. Demo status aktivnosti naveden je uz fotografije i u alt opisima. Nema novih spoljnih izvora slika.
- Foto i video galerija dodatno prikazuje već dostavljeni `panoramica-hero-hq.webm`, sa istim posterom. Reprodukcija u galeriji pokreće se ručno.
- `public/materials/pitanja-za-prvi-susret.txt` je novi autorski demo materijal: lista pitanja za upoznavanje vrtića. Ne predstavlja zvaničan spisak dokumentacije, pravni savet ili uputstvo klijenta.

## Sertifikat Eko-škole — 27. novembar 2026.

Korisnik je dostavio `Sertifikat-o-statusu-PU-Panoramica.pdf` iz Downloads foldera i zatražio otvaranje sa stranice Eko-škole. Originalni fajl (274.405 bajtova) kopiran je bez izmena u `public/materials/Sertifikat-o-statusu-PU-Panoramica.pdf`. Link „Dokaz o sertifikatu” otvara PDF u novoj kartici.

## Dodatne aktivnosti i humanitarni rad — 28. novembar 2026.

Po korisnikovom zahtevu istražen je [pregled aktivnosti](https://www.panoramica.rs/aktivnosti/) i prilagođeni su pojedinačni opisi: [Montessori](https://www.panoramica.rs/project/montessori-program/), [ritmika](https://www.panoramica.rs/project/ritmika/), [U svetu pesama](https://www.panoramica.rs/project/u-svetu-pesama/), [engleski](https://www.panoramica.rs/project/casovi-engleskog-jezika/) i [korektivna gimnastika](https://www.panoramica.rs/project/korektivna-gimnastika/).

Istražen je i pregled [izbornih aktivnosti](https://www.panoramica.rs/izborne-aktivnosti/) sa detaljima za [Muzikante](https://www.panoramica.rs/project/muzikanti/), [Vesele prstiće](https://www.panoramica.rs/project/likovna-radionica-veseli-prstici/), [ples](https://www.panoramica.rs/project/ples/) i [Sportić](https://www.panoramica.rs/project/sportic/), kao i stranice [poseta i izleta](https://www.panoramica.rs/posete-i-izleti/) i [ekoloških aktivnosti](https://www.panoramica.rs/ekoloske-aktivnost/), uključujući interaktivnu sobu. Tačne arhivske satnice i dani nisu preneti kao važeći raspored.

Humanitarna sekcija koristi [izvorni sadržaj Panoramice](https://www.panoramica.rs/humanitarne-akcije/) o saradnji sa SOS Dečijim selima, akciji „Čep za hendikep” i fondaciji „Budi human”. Nisu dodavani izmišljeni rezultati, iznosi ili termini akcija.

Preuzeti vizuelni materijali čuvaju se u `public/images/activities/`, u WebP formatu, bez uvećavanja i sa maksimalnom širinom od 1.000 px. Izvorne ilustrativne fotografije programa sa starog sajta nisu dokaz identiteta prikazane dece. Postojeći Pexels materijali noćenja, prirode i čitanja ponovo se koriste kao ilustracije tih tema; njihovi raniji izvori ostaju navedeni iznad.

| Lokalna datoteka | Izvorni materijal sa panoramica.rs |
| --- | --- |
| `montessori.webp` | [Soba za rad sa decom](https://www.panoramica.rs/wp-content/uploads/2020/06/slika-21.png) |
| `ritmika.webp` | [Pokret i igra](https://www.panoramica.rs/wp-content/uploads/2020/06/ritmika.jpg) |
| `u-svetu-pesama.webp` | [Muzička aktivnost](https://www.panoramica.rs/wp-content/uploads/2020/06/u-svetu-pesama.jpg), zajednička za U svetu pesama i Muzikante i na izvornom sajtu |
| `engleski.webp` | [Engleski jezik](https://www.panoramica.rs/wp-content/uploads/2020/06/cas-engleskog.jpg) |
| `gimnastika.webp` | [Vežbanje](https://www.panoramica.rs/wp-content/uploads/2020/06/korektivna-gimnastika-1.jpg) |
| `veseli-prstici.webp` | [Likovni materijali](https://www.panoramica.rs/wp-content/uploads/2020/06/veseli-prstici.jpg) |
| `ples.webp` | [Plesna aktivnost](https://www.panoramica.rs/wp-content/uploads/2020/06/ples-2.jpg) |
| `sportic.webp` | [Sportska aktivnost](https://www.panoramica.rs/wp-content/uploads/2020/06/sportic.jpg) |
| `eko-sadnja.webp` | [Sadnja u dvorištu](https://www.panoramica.rs/wp-content/uploads/2022/04/slika-1.jpg) |
| `interaktivna-soba.webp` | [Eko interaktivna soba](https://www.panoramica.rs/wp-content/uploads/2023/01/1-eko-interaktivna-soba.jpg) |
| `sos-decija-sela.webp` | [Logo SOS Dečija sela Srbija](https://www.panoramica.rs/wp-content/uploads/2021/07/logo-fondacije-negativ-2014.jpg) |
| `cep-za-hendikep.webp` | [Logo Čep za hendikep](https://www.panoramica.rs/wp-content/uploads/2020/06/cepzahendikep-logo-300x116.png) |
| `budi-human.webp` | [Logo Budi human](https://www.panoramica.rs/wp-content/uploads/2020/06/logo.png) |

## Kuvar Panoramice — 28. novembar 2026.

Tri nove ilustrativne fotografije jela generisane su ugrađenim `image_gen` alatom, u toplom fotografskom stilu sa svetlom keramikom i prirodnim osvetljenjem. Nisu fotografije obroka pripremljenih u Panoramici. Recepti su novi predlozi za porodičnu pripremu. Fotografije su lokalni WebP fajlovi veličine 960 × 640 px, sa odloženim učitavanjem i podrškom za produkcioni prefiks.

| Lokalna datoteka | Sadržaj |
| --- | --- |
| `public/images/recipes/proja.webp` | Proja sa sirom i jogurtom |
| `public/images/recipes/corba.webp` | Čorba od šargarepe, krompira, graška i tikvice |
| `public/images/recipes/vocni-kolac.webp` | Kolač sa jabukama |

Kompletni promptovi: [recipe-image-prompts.md](recipe-image-prompts.md).

## Slana soba — 28. novembar 2026.

Prema korisnikovom zahtevu, prilagodjeni su tekstovi i preuzeto je svih šest fotografija sa [izvorne stranice Slana soba](https://www.panoramica.rs/slana-soba/). Fotografije su lokalne WebP datoteke u `public/images/salt-room/`, optimizovane bez uvećavanja, sa širinom do 1.400 px i sačuvanim proporcijama. Ukupna veličina je približno 729 KiB. Galerija prikazuje cele fotografije i čuva izvorne proporcije u uvećanju.

| Lokalna datoteka | Izvorna fotografija |
| --- | --- |
| `room-1.webp` | [Deca u slanoj sobi](https://www.panoramica.rs/wp-content/uploads/2024/02/slana-soba-6.jpg) |
| `room-2.webp` | [Zajednička igra](https://www.panoramica.rs/wp-content/uploads/2024/02/slana-soba-3.jpg) |
| `room-3.webp` | [Istraživanje i igra](https://www.panoramica.rs/wp-content/uploads/2024/02/slana-soba-2.jpg) |
| `room-4.webp` | [Igračke na slanoj podlozi](https://www.panoramica.rs/wp-content/uploads/2024/02/slana-soba-1.jpg) |
| `room-5.webp` | [Ambijent sobe](https://www.panoramica.rs/wp-content/uploads/2024/02/slana-soba.jpg) |
| `room-6.webp` | [Grupa u slanoj sobi](https://www.panoramica.rs/wp-content/uploads/2024/02/slana-soba-4.jpg) |

Sačuvani su datum otvaranja (5. februar 2024), opis kamene soli, halogeneratora, osvetljenja, igračaka, pratnje vaspitača i potpisane saglasnosti roditelja. Izvorni raspored od 20–45 minuta tokom 10 radnih dana nije predstavljen kao aktuelan. Nisu preneta zdravstvena obećanja, poređenja sa boravkom na moru, procenti efikasnosti, tvrdnje o odsustvu neželjenih efekata ili uputstva o ograničavanju unosa vode. Tekst predstavlja prostor i organizaciju boravka, u skladu sa PRD-om; za zdravstvena pitanja upućuje na pedijatra.

## Biblioteka — 2. decembar 2026.

- Korisnik je dostavio tekst „Naša mala biblioteka raste zajedno sa našom decom” i dve autentične fotografije polica sa knjigama. Tekst je prenet na stranicu biblioteke, uz postojeće pravilo „dj”; zajednička kartica koristi sažetak.
- `public/images/library/biblioteka-1.webp` i `biblioteka-2.webp` potiču iz dostavljenih `biblioteka 1.jpeg` i `biblioteka 2.jpeg`. WebP kvalitet 85 čuva pune kadrove 1152 × 2048 px, bez uvećavanja, izmene sadržaja ili dodeljivanja objekta.
- Prva fotografija koristi se u zajedničkoj kartici i predstavljanju biblioteke. Obe su u galeriji biblioteke i uvećanom prikazu, u celom portretnom formatu. Prethodna `gallery-demo/storytime.webp` ostaje za druge postojeće prikaze.

## CLIL partner — English Club — 2. decembar 2026.

- `public/images/english-club-logo.png`: [zvanični logo](https://englishclub.rs/wp-content/uploads/english-club-logo.png) preuzet iz zaglavlja [stranice Ko smo mi?](https://englishclub.rs/ko-smo-mi/), prema korisnikovom zahtevu za partnersku sekciju. Originalni PNG, 240 × 89 px, 3.348 bajtova; sačuvani su transparentnost, proporcije i izvorne boje, bez uvećavanja.
- Kratak partnerski tekst na `/clil/#partner` prilagodjen je istoj stranici: škola engleskog za decu i mlade, CLIL i Storytelling, aktivno učešće i razvoj kreativnog i logičkog razmišljanja. Ne prenose se izvorne tvrdnje o ekskluzivnosti ili garantovanim rezultatima. Tekstualni link otvara izvornu stranicu u novoj kartici.

## Dom zdravlja Vizim — 2. decembar 2026.

- `public/images/vizim-logo.png`: [zvanični logo](https://www.vizim.co.rs/wp-content/uploads/2022/11/vizim-logo-sajt.png), naveden u strukturiranim podacima [zvaničnog sajta Vizima](https://www.vizim.co.rs/). Originalni PNG, 500 × 188 px, 16.755 bajtova, sa transparentnom pozadinom; boje i proporcije su sačuvane. Prikazuje se na beloj podlozi u odeljku `/nas-tim/#tim-doktori`.
- Oba pasusa o nedeljnim dolascima pedijatrije i godišnjim pregledima dostavio je korisnik. Partnerski blok zamenjuje dve prethodne kartice, a naziv Vizim i zaseban tekstualni link vode na čistu zvaničnu adresu u novoj kartici.

## NURDOR na humanitarnoj stranici — 5. decembar 2026.

- `public/images/activities/nurdor-logo.png`: originalni transparentni PNG, 1912 × 421 px, preuzet sa [zvaničnog NURDOR sajta](https://www.nurdor.org/img/nurdor-logo.png). Sačuvane su izvorne boje, proporcije i transparentnost. Prikazuje se uz postojeće logotipe SOS Dečijih sela, Čepa za hendikep i Budi human na `/vise-od-vrtica/humanitarne-akcije/`.
- Kratak opis NURDOR-a prati njegovu [zvaničnu misiju](https://www.nurdor.org/): praktična, emotivna i materijalna podrška deci oboleloj od raka i njihovim porodicama. Dodavanje organizacije zatražio je korisnik; nisu izmišljeni dogadjaji, rezultati saradnje ili iznosi donacija.

## Logotipi saradnika na početnoj — 5. decembar 2026.

- `public/images/partners/fiskulturko-logo.webp`: korisnikov `WhatsApp Image 2026-12-04 at 16.21.00.jpeg`; uklonjen je prazan beli prostor oko logotipa i pripremljen WebP 560 × 538 px (47.822 bajta). Sačuvani su svi elementi, boje i proporcije znaka.
- `public/images/partners/kucica-srece-logo.webp`: korisnikov `WhatsApp Image 2026-12-05 at 09.35.00.jpeg`; isti postupak pripreme za web, 560 × 548 px (19.592 bajta), bez promene sadržaja znaka.
- `public/images/partners/malo-pozoriste-logo.png`: [izvorni logo](https://malopozoriste.co.rs/wp-content/uploads/2024/03/MPDR_logo_veliko_malo.png) iz zaglavlja [zvaničnog sajta pozorišta](https://malopozoriste.co.rs/), transparentni PNG 142 × 140 px (10.044 bajta). Datoteka nije menjana.
- Ponovo se koriste postojeći `english-club-logo.png`, `eco-schools-logo.png` i `vizim-logo.png`, sa izvorima zabeleženim iznad. Referentni ByTech sajt i screenshot odredjuju horizontalni raspored i kretanje; njegovi logotipi nisu preneti.
- Za muzičkog saradnika i ritmiku nisu generisani zamenski logotipi. Prikazuju se privremeni tekstualni nazivi. Fiskulturko i Kućica sreće nemaju izlazni link, prema izričitom odgovoru korisnika.

## Grupe — 8. decembar 2026.

Svi opisi i šest ilustrativnih fotografija preneti su sa [izvorne stranice Grupe](https://www.panoramica.rs/grupe/), prema korisnikovom zahtevu. Fotografije su zadržane uz odgovarajuće grupe i optimizovane u WebP, bez povećavanja rezolucije. One ilustruju uzrast i aktivnosti, bez tvrdnje da prikazuju decu iz Panoramice. Tekstovi imaju samo manje jezičke ispravke i postojeću latinicu sa „dj”; uzrasti i podaci preuzeti su iz izvora.

| Lokalni fajl u `public/images/groups/` | Izvorna fotografija | Dimenzije |
| --- | --- | --- |
| `mladja-jaslena.webp` | [1.jpg](https://www.panoramica.rs/wp-content/uploads/2020/06/1.jpg) | 580 × 375 |
| `starija-jaslena.webp` | [3.jpg](https://www.panoramica.rs/wp-content/uploads/2020/06/3.jpg) | 580 × 375 |
| `mladja-vrticka.webp` | [2.jpg](https://www.panoramica.rs/wp-content/uploads/2020/06/2.jpg) | 580 × 375 |
| `srednja-vrticka.webp` | [u-svetu-pesama.jpg](https://www.panoramica.rs/wp-content/uploads/2020/06/u-svetu-pesama.jpg) | 1000 × 667 |
| `starija-vrticka.webp` | [5.jpg](https://www.panoramica.rs/wp-content/uploads/2020/06/5.jpg) | 580 × 375 |
| `predskolski-program.webp` | [6.jpg](https://www.panoramica.rs/wp-content/uploads/2020/06/6.jpg) | 580 × 375 |

Ukupna veličina šest WebP fajlova je približno 188 KiB. Podaci su u `app/data/groups.ts`, a nova stranica na `/o-vrticu/grupe/`.

## Vikend kampovi — 8. decembar 2026.

- Kompletan tekst pet celina na `/vaspitno-obrazovni-rad/vikend-kampovi/` prenet je sa prve korisnikove slike, uz postojeće pravilo latinice sa „dj”. Druga slika prikazuje postojeću sekciju Aktivnosti koja sada vodi na detaljnu stranicu.
- Ispod pet podnaslova ponovo se koriste postojeći `experiences/camping.webp`, `gallery-demo/nature-discovery.webp`, `gallery-demo/creative-workshop.webp`, `activities/sportic.webp` i `activities/ritmika.webp`, tim redom. Njihovo poreklo je evidentirano u prethodnim odeljcima; nove fotografije nisu preuzimane niti generisane.
- Fotografije privremeno ilustruju teme i nisu dokumentacija kampova Panoramice. Prema zahtevu korisnika, autentične fotografije i datumi biće dostavljeni kasnije. Zamena slika i njihovih alt opisa radi se u `app/data/camps.ts`. Ne dodaju se vidljive demo oznake, u skladu sa odeljkom 42 PRD-a.

## Dopuna logotipa saradnika — 8. decembar 2026.

- `public/images/partners/muzikarium-logo.webp`: korisnikov `WhatsApp Image 2026-12-07 at 08.11.57.jpeg`, pripremljen kao WebP 700 × 504 px (37.716 bajtova). Uklonjene su prazne bele margine; svi delovi logotipa, slogan, boje i proporcije ostaju. Zamenjuje privremeni tekst „Muzički saradnik”.
- `public/images/partners/stvori-logo.webp`: logo sa jedine strane korisnikovog `Asset 1.pdf`, renderovan iz vektorskog originala i optimizovan kao WebP bez gubitaka, 700 × 271 px (27.584 bajta), na beloj podlozi. Čuvaju se kompletan znak, natpis „since 2013”, boje i proporcije. Dodaje se na mesto uklonjenog natpisa „Saradnik za ritmiku”.
- Izvorni prilozi u korisnikovom Downloads folderu nisu menjani. Oba logotipa koriste postojeći prikaz i alt nazive saradnika; nemaju izlazni link jer korisnik nije dostavio odredišta.

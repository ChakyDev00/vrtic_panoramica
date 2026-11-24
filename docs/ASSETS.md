# Materijali početne stranice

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

# PRD — novi sajt vrtića Panoramica

Verzija: 1.0  
Datum: 18. novembar 2026.  
Klijent: PU Panoramica  
Izvođač: Vladimir Milenković / Chaky Agency  
Osnova: izabrani CMS paket, 690 €  
Namena: specifikacija za dizajn, implementaciju i proveru sajta.

## 1. Sažetak projekta

Napraviti moderan, topao i pregledan prezentacioni sajt koji predstavlja Panoramicu i Panoramica Junior kao ravnopravne objekte iste ustanove. Roditelj treba brzo da razume pristup radu, pronađe program za uzrast svog deteta, upozna prostor i dobije informacije o upisu.

Početna stranica usmerava roditelja na telefonski poziv. Stranica Kontakt ravnopravno ističe telefon i kontakt formu. Ovlašćena osoba u vrtiću samostalno ažurira fotografije i novosti kroz Sanity CMS; ostali sadržaji uređuju se kroz kod, u dogovoru sa izvođačem.

Vizuelna osnova je tirkizna `#25B4BC`, topla krem pozadina, žuti i narandžasti akcenti, font Fredoka za sav tekst i postojeći Panoramica logo. Lokalna referenca `treca.webp` određuje kompoziciju hero sekcije, galerijskog prikaza na početnoj i završnog CTA bloka. `prva.jpg` određuje strukturu kartica programa.

## 2. Izvori i pravilo tumačenja

| Izvor | Šta određuje |
| --- | --- |
| [Prihvaćena ponuda](https://docs.google.com/document/d/10mBPe5suZK1Se2osuMr49tjo1Q41GX2D/edit) | Paket, stranice, CMS obim, početni unos, korekcije i uslovi |
| Klijentovi odgovori na tri slike dostavljene u razgovoru | Ciljeve, publiku, zadržavanje sadržaja, potrebe zaposlenih i materijale |
| Prilog `Pasted text.txt`, dostavljen 18.11.2026. | Odgovore izvođača na 20 projektnih pitanja i konkretne dizajnerske odluke |
| [Postojeći sajt](https://www.panoramica.rs/) | Polazni sadržaj i postojeće URL adrese; podaci za potvrdu pre objave |
| `public/images/logo.jpg` | Postojeći logo i identitet ustanove |
| `public/images/treca.webp` | Hero, početnu galeriju i završni CTA |
| `public/images/prva.jpg` | Raspored i anatomiju kartica programa |
| `package.json`, `app/`, `README.md` | Postojeću tehničku osnovu projekta |

Google Forms odgovor nije čitan kroz originalni editor; klijentovi odgovori preuzeti su sa dostavljenih slika. Specifikacija obuhvata vidljive odgovore sa tih slika.

Kada se tekst odgovora izvođača razlikuje od slova iz ponuđenog izbora, važi njegov napisani tekst. Tako odgovor 2 znači sigurnost i individualni pristup + CLIL + eko-identitet, a odgovor 19 znači da rok trenutno nije prioritet. Novije projektne odluke imaju prednost u detaljima izvedbe; proširenja plaćenog obima evidentiraju se zasebno.

**Status odluka:** potvrđeni zahtevi potiču iz prethodnih izvora. Stavke označene kao „predlog izvedbe” predstavljaju razumna implementaciona rešenja. Otvorene stavke iz odeljka 14 rešavaju se tokom pripreme materijala i infrastrukture.

## 3. Ciljevi, publika i merila uspeha

### 3.1. Ciljevi klijenta

- Moderniji i profesionalniji izgled usklađen sa identitetom vrtića.
- Pregledno predstavljanje oba objekta.
- Više upita zainteresovanih roditelja.
- Jednostavno samostalno ažuriranje galerije i novosti.
- Bolja tehnička osnova za vidljivost na Google pretrazi.
- Zadržavanje većine važnog postojećeg sadržaja, uz jasniju organizaciju.

Klijent navodi da već ima većinu fotografija, video-materijala i tekstova i da očekuje izmene retko, nekoliko puta godišnje. Između objekata postoje manje razlike. Samostalno uređivanje traženo je za fotografije/galeriju i novosti/blog/obaveštenja.

### 3.2. Publika

Podjednako su važne porodice sa decom jaslenog, vrtićkog i predškolskog uzrasta, kao i roditelji dece koja već pohađaju ustanovu. Navigacija ne sme da favorizuje samo jedan uzrast ili jedan objekat.

| Korisnik | Glavna potreba | Očekivani put |
| --- | --- | --- |
| Roditelj koji istražuje vrtić | Razumevanje pristupa i ponude | Početna → programi ili objekti → poziv |
| Roditelj spreman da kontaktira | Brzo pronalaženje broja ili forme | Vidljiv telefon ili Kontakt → upit |
| Roditelj koji razmatra upis | Proces, dokumentacija, subvencije | Upis → Kontakt ili poziv |
| Postojeći roditelj | Fotografije, novosti i korisne informacije | Galerija / Novosti / Upis |
| Odgovorna osoba vrtića | Retko i jednostavno osvežavanje sadržaja | CMS → izmena → objavljivanje |

### 3.3. Kako procenjujemo rezultat

Za lansiranje su merodavni funkcionalni kriterijumi iz odeljka 15. Poslovni rezultat posle lansiranja može se pratiti brojem stvarnih upita i povratnim informacijama roditelja; brojčani ciljevi nisu dogovoreni. Ne obećava se konkretna Google pozicija ili procenat rasta upita.

Analitika, oglasni pikseli i sistem praćenja poziva nisu deo osnovnog obima. Eventualno uvođenje definiše se posebno, uz dogovor o alatima i troškovima.

## 4. Obim projekta

### 4.1. Uključeno u paket od 690 €

- Osam glavnih stranica i šablon pojedinačne novosti.
- Responzivan dizajn za telefon, tablet i računar.
- Programi po uzrastu, CLIL, ishrana, stručni tim i oba objekta.
- Kontakt forma koja prosleđuje poruku na dogovoreni e-mail, klik za poziv, e-mail i mapa.
- Informativna stranica o upisu, dokumentaciji, subvencijama i čestim pitanjima.
- Sanity CMS za dodavanje, zamenu i uklanjanje fotografija, kao i uređivanje i objavljivanje novosti/blog tekstova.
- Početni unos do 20 dostavljenih fotografija i do tri odabrane novosti.
- Preraspodela i preoblikovanje postojećih informacija za jasnije stranice.
- Osnovna tehnička i on-page SEO priprema, povezivanje domena i dogovorena 301 preusmerenja.
- Kratko CMS uputstvo i dve objedinjene runde korekcija pre objave.
- Podrška za tehničke greške povezane sa objavljivanjem tokom 14 dana od lansiranja.

### 4.2. Granice obima

Programi, objekti, tim, ishrana, informacije o upisu, osnovni kontakt podaci, navigacija i hero ostaju statični. CMS nije opšti alat za menjanje rasporeda stranica, boja ili fontova.

Online prijava za upis, zakazivanje obilaska, obrada prijava, roditeljski portal, aplikacija, online plaćanje, dodatni jezici, kompletna migracija arhive, novo profesionalno snimanje i potpuno novo pisanje svih tekstova nisu uključeni. Video nije obavezni deo početne verzije; postojeći video može se naknadno razmotriti u okviru konačnog rasporeda materijala.

## 5. Struktura sajta i navigacija

| Stranica | Planirana putanja | Sadržaj | Način izmene |
| --- | --- | --- | --- |
| Početna | `/` | Sažet pregled ustanove i CTA za poziv | Statično + prikazi iz CMS-a |
| O vrtiću i objekti | `/o-vrticu` | Pristup, misija, tim, oba objekta i njihove posebnosti | Statično |
| Programi i CLIL | `/programi-i-clil` | Četiri programske celine, detalji i CLIL | Statično |
| Ishrana | `/ishrana` | Sopstvena kuhinja i pristup ishrani | Statično |
| Galerija | `/galerija` | Zajednička galerija, eventualni filteri | Sanity fotografije |
| Novosti i blog | `/novosti` | Pregled objava | Sanity objave |
| Pojedinačna objava | `/novosti/[slug]` | Naslov, fotografija, datum i sadržaj | Sanity objava |
| Upis i informacije za roditelje | `/upis` | Proces, dokumentacija, subvencije i FAQ | Statično |
| Kontakt | `/kontakt` | Telefon, forma, adresa, radno vreme i mapa | Statično + slanje forme |

Pojedinačna objava je šablon CMS sadržaja uz osam glavnih stranica. Predložene nove putanje finalizuju se zajedno sa mapom preusmerenja.

**Predlog izvedbe menija:** logo vodi na početnu; „O vrtiću” otvara i podmeni za objekte, tim i ishranu; „Programi i CLIL” vodi na programe; „Život u vrtiću” sadrži galeriju i novosti; „Kontakt” je zasebna stavka; „Upis” je istaknuto dugme ka `/upis`.

Podmeniji moraju raditi klikom i tastaturom, kao i pokazivačem. Na telefonu se koristi pregledan sklopivi meni. Footer ponavlja linkove ka svih osam glavnih stranica i osnovne kontakt podatke.

## 6. Specifikacija početne stranice

Redosled prema poslednjoj korekciji: hero i prednosti → o vrtiću → programi i CLIL → objekti → ishrana → novosti → galerija → kontakt/CTA → footer. Kratki CLIL prikaz uklopiti u deo sa programima; potvrde poverenja uklopiti u prednosti i predstavljanje vrtića.

### 6.1. Hero i najvažnije prednosti

- Glavni naslov: **„Lepši pogled na detinjstvo”**.
- Kratak uvod predstavlja Panoramicu i vrednost za dete i porodicu.
- Tri komplementarne poruke: sigurnost i individualni pristup, CLIL, eko-identitet.
- Istaknuto dugme „Pozovite nas” otvara `tel:` link sa potvrđenim primarnim brojem.
- Centralno postavljeni tekst i tri preklopljene fotografije prema `treca.webp`, sa centralnom fotografijom kao glavnom.
- Na uređajima sa pokazivačem fotografije se na hover blago razmiču tako da se vide sve tri. Kretanje mora ostati unutar kompozicije i ne sme prekrivati naslov ili dugme.
- Na telefonu sve tri ostaju dostupne u prilagođenom, mirnom rasporedu. Suštinski sadržaj se vidi bez hover interakcije; uz smanjene animacije koristi se stabilan raspored.
- Zaobljene maske, diskretni ukrasi i organski prelaz u narednu sekciju prate referencu i Panoramica paletu.

Hero koristi autentične dostavljene fotografije. Referentne slike služe za kompoziciju; njihovi tuđi logotipi, tekstovi, ocene i fotografije ne prenose se u konačan sadržaj.

### 6.2. Novosti ukratko

Do tri najnovije objavljene novosti, sa naslovom, fotografijom, datumom i kratkim uvodom. Kartica vodi na pojedinačnu objavu, a link „Sve novosti” na `/novosti`. Prikaz koristi stvarne datume; starim tekstovima se ne dodeljuje izmišljeni novi datum. Ako nema objava, sekcija se izostavlja.

### 6.3. Ukratko o vrtiću

Sažet tekst o pristupu, podršci detetu i saradnji sa porodicom, uz autentičnu fotografiju i link ka `/o-vrticu`. Potvrđene informacije o timu, sertifikatima i iskustvima roditelja mogu ojačati ovu sekciju. Nedostajući podaci se ne zamenjuju izmišljenim ocenama, statistikama ili izjavama.

### 6.4. Pregled programa i kratak CLIL uvod

Četiri kartice prema strukturi „Our Programs” iz `prva.jpg`: zaobljena pastelna površina, vizuelni motiv ili fotografija, naziv, uzrast, kratak opis i link. Predlog rasporeda je četiri kolone na većim ekranima, dve na srednjim i jedna na uskim ekranima.

Polazna podela je: 12–24 meseca, 24–36 meseci, 3–5,5 godina i pripremni predškolski program 5,5–7 godina, prema [postojećoj početnoj stranici](https://www.panoramica.rs/). Nazivi i granice uzrasta potvrđuju se pre objave.

Klik na karticu otvara odgovarajuću harmoniku na stranici `/programi-i-clil`, preko stabilnog fragmenta adrese. Kratak CLIL uvod vodi na detaljno objašnjenje na istoj stranici. Ilustracije za kartice treba stilski uskladiti sa ostatkom sajta; preuzimanje 3D maskota iz reference nije zahtev.

### 6.5. Oba objekta

Dve ravnopravne kartice: Panoramica i Panoramica Junior. Svaka sadrži odgovarajuću fotografiju, kratak opis i potvrđene posebnosti. Linkovi vode na odgovarajuće sekcije zajedničke stranice o vrtiću. Manje razlike se jasno označavaju, bez dupliranja svih programa.

### 6.6. Ukratko o ishrani

Kratka poruka o sopstvenoj kuhinji i pristupu pripremi obroka, uz fotografiju i link ka `/ishrana`. Ako klijent dostavi jelovnik, može se prikazati kratak statični primer, jasno označen kao primer. Na početnoj se ne uvodi dnevni ili nedeljni jelovnik koji bi zahtevao dodatni CMS. Polazni sadržaj je [postojeća stranica o ishrani](https://www.panoramica.rs/ishrana/).

### 6.7. Galerija „Jedan dan u Panoramici”

Dva vizuelno pomerena reda fotografija prema „A Day in the Life” iz `treca.webp`. Prikaz koristi izabrane fotografije iz zajedničke CMS galerije. Ispod se nalazi dugme „Pogledajte galeriju” ka `/galerija`.

Novijom odlukom na početnoj je izabrano uvećavanje fotografije uz listanje ostalih. Galerija ima osam različitih fotografija u dva reda: prvi se neprekidno kreće sleva nadesno, a drugi zdesna nalevo. Ponovljene grupe spajaju se bez praznine ili vidljivog skoka, uz postepeno nestajanje i pojavljivanje na ivicama. Oba reda ostaju na telefonu. Dostupna je pauza; uz smanjeno kretanje prikaz je miran i horizontalno pregledan. Dijalog podržava Escape, strelice, dugmad i vraćanje fokusa.

### 6.8. Kontakt i završni CTA

Upadljiv zaobljeni blok prema završnom CTA-u iz `treca.webp`, usklađen sa tirkiznom, krem i toplim akcentima. Sadrži kratku poruku roditeljima, fotografiju i glavno dugme „Pozovite nas”. Osnovni kontakt sažetak može navesti broj, adresu i radno vreme.

Na početnoj se ne prikazuje kontakt forma. Poziv na slanje poruke iz ranije okvirne strukture razrađen je novijom odlukom: početna usmerava na poziv, a forma je dostupna na Kontakt stranici. Dugme „Upis” u navigaciji ostaje informativni put ka procesu upisa.

### 6.9. Footer

Postojeći logo, kratka poruka ustanove, linkovi, telefon, e-mail, potvrđena adresa i radno vreme. Društvene mreže prikazuju se samo ako klijent potvrdi tačne profile. Sadržaj i kontakt podaci moraju biti dosledni kroz sve stranice.

## 7. Specifikacija unutrašnjih stranica

### 7.1. O vrtiću i objekti

Obuhvata uvod, misiju i pristup radu, saradnju sa porodicom, stručni tim i dva objekta u ravnopravnim celinama. Za svaki objekat navesti potvrđene podatke i posebnosti. Tim predstaviti stvarnim imenima, ulogama i dostavljenim fotografijama, u obimu raspoloživog sadržaja. Polazni materijal je [postojeća stranica o vrtiću](https://www.panoramica.rs/o-vrticu/).

Eko-identitet uključiti kroz postojeći logo i potvrđene informacije. Sertifikat ili iskustva roditelja prikazuju se kada klijent dostavi materijal koji može da se objavi. Sekcije `#objekti`, `#panoramica`, `#panoramica-junior` i `#tim` mogu služiti kao odredišta internih linkova.

### 7.2. Programi i CLIL

Četiri glavne programske celine prikazati kroz harmonike sa nazivom i uzrastom vidljivim i kada je sadržaj zatvoren. Detalji obuhvataju ciljeve, način rada i aktivnosti iz postojećih tekstova. Po potrebi se unutar šire vrtićke celine objašnjavaju pojedinačne grupe, bez novih glavnih stranica.

Link iz kartice početne automatski otvara i pozicionira odgovarajuću celinu. Harmonike rade tastaturom i dodirom, sa jasnim stanjem otvoreno/zatvoreno. Predlog izvedbe dozvoljava više otvorenih celina istovremeno.

CLIL dobija detaljnu sekciju `#clil`: šta metoda znači u svakodnevnom radu, kako se sprovodi i za koji potvrđeni uzrast. [Postojeći CLIL tekst](https://www.panoramica.rs/clil-metoda-ucenja/) navodi fokus na 4–6 godina; to je podatak za potvrdu, a ne osnov za tvrdnju da CLIL važi za svu decu od 12 meseci.

### 7.3. Ishrana

Objasniti sopstvenu kuhinju, pripremu obroka i odnos prema kvalitetu ishrane. Tačan broj obroka, posebne režime ishrane, površinu kuhinje i standarde navoditi tek nakon potvrde klijenta. Sadržaj ostaje statičan; CMS za jelovnik nije deo paketa.

### 7.4. Galerija

Jedna zajednička galerija obe lokacije. Predlog izvedbe je responzivna mreža sa uvećanjem fotografije u pristupačnom dijalogu: zatvaranje dugmetom i tasterom Escape, promena fotografije i vraćanje fokusa.

Filteri na vrhu su uslovna mogućnost, prema odgovoru izvođača. Uključiti ih kada početni materijal opravdava korisne kategorije; u suprotnom prikazati jedinstvenu galeriju. Predlog kategorija: „Prostor”, „Aktivnosti”, „Događaji”. Početni filter je „Sve”. Ne prikazivati prazne kategorije; promena filtera ne zahteva novu stranicu.

Zaposleni mogu dodati, zameniti, ukloniti fotografiju i odrediti redosled. Broj početno unetih fotografija prati ugovoreni limit; kasniji samostalni unos nije ograničen na tih 20, već raspoloživim kapacitetom izabranog CMS plana.

### 7.5. Novosti i blog

Jedinstven pregled novosti, obaveštenja i korisnih tekstova, sortiran po datumu opadajuće. Pojedinačna objava sadrži naslov, datum, glavnu fotografiju i formatiran sadržaj. Prikaz i šablon ostaju isti za sve objave; kategorije, pretraga i komentari nisu obavezni za početnu verziju.

Predlog izvedbe za rast arhive: po devet objava po strani, uz paginaciju kada je potrebna. Prazan pregled ima kratku informativnu poruku. Nepostojeća ili povučena objava vraća odgovarajuću 404 stranicu. Neobjavljeni nacrti nisu vidljivi posetiocima.

### 7.6. Upis i informacije za roditelje

Prikazati korake upisa, potrebnu dokumentaciju, osnovne informacije o subvencijama i FAQ, prema potvrđenom materijalu klijenta. Stranica vodi na kontakt i poziv. Informacije o dokumentaciji i subvencijama proveravaju se pre objave; PRD ne utvrđuje aktuelne pravne uslove, iznose ili prava.

Nema online prijave, kalendara obilazaka, slanja dokumenata ili evidencije kandidata. Cena boravka i raspoloživa mesta prikazuju se samo ako klijent izričito dostavi i odobri te podatke.

### 7.7. Kontakt

Telefon i forma imaju ravnopravan vizuelni značaj. Prikazati potvrđene brojeve, e-mail, radno vreme, podatke lokacija i mapu sa odgovarajućim oznakama. Ako oba objekta dele kontakt ili lokaciju, to jasno napisati.

Polazni podaci sa [postojeće Kontakt stranice](https://www.panoramica.rs/kontakt/), za potvrdu pre objave:

| Podatak | Trenutno objavljeno |
| --- | --- |
| Mobilni telefon | +381 62 595 662 |
| Fiksni telefon | +381 11 400 3970 |
| E-mail | nevena.dinic@panoramica.rs |
| Adresa | Vojvode Stepe 363, Beograd |
| Radno vreme | Ponedeljak–petak, 07:00–18:00 |

Ovi podaci ne dokazuju zasebnu adresu ili broj za Junior. Primalac kontakt forme se potvrđuje posebno i ne pretpostavlja se samo iz javno prikazanog e-maila.

## 8. Kontakt forma

**Sva četiri polja su obavezna:** ime, e-mail, telefon i poruka.

| Ponašanje | Zahtev |
| --- | --- |
| Validacija | Jasne oznake polja, provera praznog unosa, formata e-maila i razumno fleksibilnog telefonskog broja; provera i na serveru |
| Slanje | Poruka odlazi na potvrđen e-mail; bez upisa u CMS ili CRM |
| Tokom slanja | Dugme pokazuje stanje slanja i sprečava ponovljeni klik |
| Uspeh | Potvrda se prikazuje tek kada servis prihvati poruku za slanje; forma se tada resetuje |
| Greška | Jasna poruka, očuvan unos i mogućnost ponovnog pokušaja; vidljiv telefon kao alternativa |
| Zaštita | Ograničenje dužine unosa, osnovno ograničenje učestalosti, skriveno antispam polje i bezbedna obrada sadržaja |
| E-mail zaglavlja | Pošiljalac sa autorizovanog naloga/domena; validirani e-mail roditelja kao Reply-To |
| Podaci | Prikupljaju se samo dogovorena četiri polja; privatni podaci i sadržaj poruka ne objavljuju se niti se upisuju u javne logove |

Predlog granica: ime do 100 znakova, e-mail do 254, telefon do 40, poruka do 3.000 znakova. Uz formu dati kratko obaveštenje o obradi upita, prema informacijama koje dostavi vrtić. Formular ne služi za slanje dokumentacije ili osetljivih podataka o detetu.

Slanje test poruke i potvrda prijema u dogovorenom sandučetu obavezni su pre lansiranja. Sam prikaz poruke o uspehu nije dovoljan dokaz isporuke.

## 9. Vizuelni sistem i interakcije

### 9.1. Paleta

Primarna boja i opšti pravac su potvrđeni; ostale vrednosti su predlog izvedbe koji se usklađuje tokom dizajna.

| Namena | Boja |
| --- | --- |
| Primarna brend boja | `#25B4BC` |
| Topla krem pozadina | `#FFF9E8` |
| Bela površina | `#FFFFFF` |
| Osnovni tamni tekst | `#173C3F` |
| Tamnija tirkizna za kontrastne detalje | `#087D84` |
| Žuti akcenat | `#FFD56A` |
| Narandžasti akcenat | `#F28B50` |

Tirkizna povezuje sve stranice; krem omekšava veće površine, a topli akcenti ističu detalje i CTA. Za tekst na svetloj primarnoj i žutoj podlozi koristiti tamnu boju i proveriti kontrast. Bela slova na svetloj tirkiznoj ne podrazumevaju se kao čitljiva kombinacija.

### 9.2. Tipografija i logo

Fredoka se koristi za naslove, pasuse, menije, forme i dugmad. Podržati srpsku latinicu, uključujući č, ć, š, ž i đ. Predlog osnovnog teksta je 17–18 px, prored približno 1,5–1,65 i umerena širina dužih pasusa. Hijerarhija se gradi veličinom, težinom i razmacima.

Logo koristiti u izvornim proporcijama, na podlozi na kojoj ostaje čitljiv. Ne deformisati ga ili uklanjati njegove delove. Dostupni JPG ima približno 349 × 93 px; za oštriji prikaz poželjno je pribaviti original većeg kvaliteta ili vektorski fajl.

### 9.3. Doslednost i kretanje

Zajednički sistem dugmadi, kartica, zaobljenja, senki, fotografskih maski i razmaka koristi se kroz ceo sajt. Predlog maksimalne širine sadržaja je oko 1.200 px, a zaobljenja kartica 20–32 px. Ukrasi su nenametljivi i ne otežavaju čitanje.

Diskretne animacije koriste se za hover, otvaranje menija i harmonika. Posebna potvrđena interakcija je razmicanje hero fotografija. Poštovati `prefers-reduced-motion`; izbegavati neprekidno pomeranje i uslove u kojima se sadržaj vidi samo prelaskom miša.

## 10. Sanity CMS

### 10.1. Urednički rad

Jedna odgovorna osoba iz vrtića uređuje i objavljuje sadržaj. Koristi svoj administratorski pristup; nije potreban dodatni proces odobravanja sa više uredničkih uloga. Standardno čuvanje nacrta i objavljivanje ostaju dostupni.

Studio prikazuje razumljive celine „Fotografije” i „Novosti i blog”, sa kratkim objašnjenjima polja na srpskom. Podaci o programima, timu, ishrani i upisu ne izlažu se kao CMS sekcije u ovoj fazi.

### 10.2. Predlog sadržajnih modela

| Tip | Obavezna polja | Dodatna polja |
| --- | --- | --- |
| Fotografija galerije | Slika, opis slike za pristupačnost, redosled | Kratak naslov/opis, kategorija ako se koriste filteri, izdvajanje za početnu |
| Novost / blog objava | Naslov, jedinstven slug, datum, glavna fotografija sa alt opisom, sadržaj | Kratak uvod za karticu; ako nedostaje, izvod iz sadržaja |

Sadržaj objave podržava pasuse, podnaslove, liste, osnovno isticanje i linkove. SEO naslov i opis mogu se izvesti iz naslova i uvoda; dodatna ručna SEO polja nisu neophodna za početnu verziju. Fotografije podržavaju izbor relevantnog isečka, uz očuvanje originala.

Kategorija galerije, ako se koristi, bira se iz unapred pripremljene kratke liste. Poseban sistem albuma, slobodno kreiranje kategorija i uređivanje stranica nisu potrebni. Obični dokumenti dobijaju Sanity-generisane identifikatore; slug služi za adresu objave.

### 10.3. Veza sa sajtom

- Na javnom sajtu prikazuje se samo objavljen sadržaj.
- Izmena ili povlačenje objave ažurira pregled novosti, pojedinačnu stranicu i prikaz na početnoj.
- Promena fotografije ili redosleda ažurira galeriju i odgovarajući početni prikaz.
- Izmene ne zahtevaju ručni zahvat developera ili novo ručno objavljivanje sajta.
- Predlog operativnog cilja: promene se vide na narednim posetama najkasnije u pet minuta, pri normalnom radu servisa. Ovo proveriti i za novu objavu sa novim slugom.
- Prazno stanje i nedostupnost CMS-a ne smeju srušiti statične stranice; razlikovati praznu galeriju od greške učitavanja. Gde je dostupno, zadržati poslednji uspešno učitan sadržaj.
- Uputstvo objašnjava dodavanje, izmenu, objavljivanje, povlačenje i uklanjanje sadržaja. Promena već objavljenog sluga zahteva pažnju zbog postojećih linkova i preusmerenja.

Početno je planiran Sanity Free, prema ponudi. [Aktuelni Sanity planovi](https://www.sanity.io/pricing) provereni su 18.11.2026; kapacitet i odgovarajući nivo pristupa proveravaju se pri podešavanju. Kontakt poruke i druga privatna evidencija ne čuvaju se u javnom sadržajnom datasetu. Nalozi i projekat ostaju u vlasništvu vrtića.

## 11. Tehnička osnova i kvalitet

### 11.1. Postojeći projekat i arhitektura

U radnom folderu je prazan Next.js App Router projekat sa TypeScript-om i Tailwind-om. `app/page.tsx` trenutno nema sadržaj. Postojeći projekat je osnova buduće implementacije; ovim PRD-om aplikacija nije izgrađena.

Predlog izvedbe: postojeća Next.js aplikacija za javni sajt, zaseban Sanity Studio unutar projekta i Sanity kao izvor galerije i objava. Formu obrađuje serverska ruta i dogovoreni SMTP ili transakcioni e-mail servis. Pristupni podaci čuvaju se u serverskim promenljivama okruženja, van javnog koda.

Zbog retkog osvežavanja sadržaja može se koristiti keširanje sa kratkom vremenskom revalidacijom, uz proveru cilja iz odeljka 10.3. Nova CMS objava mora biti dostupna bez ručnog rebuild-a. Tačna konfiguracija zavisi od odabranog hostinga; direktan prikaz nacrta na javnom sajtu nije deo zahteva.

### 11.2. Hosting

Provajder je poznat izvođaču, ali pristup nalogu tek treba pribaviti od klijenta. Njegovo ime nije sadržano u dostavljenim odgovorima.

Pre odluke proveriti Node.js okruženje ili kompatibilnu platformu, build i runtime mogućnosti, obradu forme, osvežavanje CMS sadržaja, DNS, HTTPS i očuvanje postojećeg e-maila. [Next.js dokumentacija za objavljivanje](https://nextjs.org/docs/app/getting-started/deploying) razlikuje serversku izvedbu i ograničeni statički izvoz; običan hosting statičnih fajlova ne potvrđuje podršku za sve planirane funkcije.

Postojeći hosting ostaje ako podržava dogovorenu izvedbu. Ako ne podržava, pripremiti konkretan predlog alternativnog smeštaja i troška pre promene. Ne menjati provajdera, aktivirati plaćeni servis ili prekidati postojeći sajt bez dogovora sa izvođačem i klijentom. Domen, hosting i nalozi ostaju vlasništvo vrtića.

### 11.3. Responzivnost, pristupačnost i performanse

- Proveriti širine 360, 390, 768, 1.024 i 1.440 px bez neželjenog horizontalnog skrola.
- Svi linkovi, meni, harmonike, dijalozi i forma rade tastaturom, uz vidljiv fokus.
- Fotografije imaju smislen alt opis; dekorativni elementi ne opterećuju čitače ekrana.
- Polja imaju vidljive oznake i povezane greške. Informacija se ne prenosi samo bojom.
- Ciljati kontrast najmanje 4,5:1 za običan i 3:1 za veliki tekst, prema [W3C smernicama za kontrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html). Ovo je zahtev za proveru, ne tvrdnja o već ostvarenoj sertifikaciji.
- Fotografije dobijaju odgovarajuće dimenzije, moderne formate i responzivne veličine; sadržaj ispod prvog ekrana učitava se odloženo.
- Rezervisati prostor za slike, optimizovati učitavanje fonta i odložiti teške mape do potrebe.
- Predlog merljivih ciljeva na reprezentativnim produkcionim stranicama: LCP do 2,5 s i CLS do 0,1 u kontrolisanoj mobilnoj proveri. Rezultat dokumentovati uz uslove merenja; terenski podaci dostupni su tek posle lansiranja.

## 12. SEO i postojeći sadržaj

### 12.1. Osnovna SEO priprema

Svaka stranica dobija odgovarajući naslov, opis, jednu jasnu glavnu temu, semantičke naslove, canonical adresu i podatke za deljenje. Pripremiti sitemap i robots konfiguraciju; sitemap uključuje objavljene novosti. Podaci o ustanovi i kontaktu moraju biti dosledni. Strukturirane podatke koristiti samo za potvrđene činjenice, bez izmišljenih ocena.

Javni sadržaj ostaje na srpskoj latinici; dokument koristi odgovarajući jezički atribut, npr. `sr-Latn`. CMS i test okruženje ne predstavljaju javne indeksabilne stranice sajta.

### 12.2. Prenos i prilagođavanje

Zadržati većinu važnih informacija uz skraćivanje, povezivanje duplikata i preoblikovanje za novu strukturu. Početni unos obuhvata do 20 dostavljenih fotografija i tri odabrane objave. Ponovno korišćenje iste fotografije na više mesta ne zahteva novi materijal. Preostala arhiva se evidentira za odluku o kasnijem prenosu.

Reference `prva.jpg` i `treca.webp` ne predstavljaju konačne fotografije vrtića. Klijent dostavlja postojeće materijale i potrebne dozvole za njihovo objavljivanje, uključujući fotografije dece.

### 12.3. Predlog mape postojećih URL adresa

| Postojeća adresa | Predlog odredišta |
| --- | --- |
| `/` | Zadržava se |
| `/o-vrticu/` | Ista sadržajna stranica, uz jedinstvenu slash politiku |
| `/panoramicini-programi/` | `/programi-i-clil` |
| `/grupe/` | `/programi-i-clil` |
| `/clil-metoda-ucenja/` | `/programi-i-clil#clil` |
| `/ishrana/` | Zadržava se sadržajna adresa |
| `/galerija/` | Zadržava se sadržajna adresa |
| `/kontakt/` | Zadržava se sadržajna adresa |
| Stara adresa odabrane novosti | Nova konkretna adresa `/novosti/[slug]` |
| Ostale arhivske adrese | Pojedinačna odluka posle inventara sadržaja |

Ovo je početna mapa, a ne popis svih postojećih stranica. Pre lansiranja proveriti stare linkove, odabrane objave i dodatne stranice poput aktivnosti, izleta i humanitarnih akcija. Njihov relevantni sadržaj može se objediniti u postojeće nove celine. Ne preusmeravati svu neprenesenu arhivu na početnu bez sadržajnog razloga. Izbeći petlje i lance preusmerenja.

## 13. Tok rada, isporuka i odobravanje

| Faza | Rezultat | Uslov za naredni korak |
| --- | --- | --- |
| Priprema | Potvrđen inventar sadržaja, pristupi i podaci objekata | Dovoljno materijala za stvaran sadržaj i proverenu infrastrukturu |
| Dizajn | Početna, unutrašnje stranice i mobilni prikaz | Prva objedinjena runda komentara |
| Implementacija | Stranice, CMS, forma i početni unos | Funkcionalna test verzija |
| Provera | Tehničke provere i pregled klijenta | Druga objedinjena runda i rešene greške |
| Objavljivanje | Domen, HTTPS, preusmerenja i isporuka uputstva | Odobren rezultat i uslovi iz ponude |
| Podrška | Otklanjanje grešaka vezanih za lansiranje | Period od 14 dana od objave |

Vladimir / Chaky Agency prikuplja klijentove komentare i dostavlja ih objedinjeno. Dve runde odnose se na dogovoreni dizajn i sadržaj; nove stranice i funkcionalnosti dogovaraju se posebno.

Kalendarski rok sada nije zadat. Ponuda navodi okvir od 15–20 radnih dana za CMS paket od prijema avansa, materijala i finalnog obima; to je polazna procena, a ne ovde potvrđen datum isporuke. Uslovi plaćanja iz ponude: 50% avansa, 50% po završetku i odobrenju, pre objavljivanja.

Predaja obuhvata sajt, CMS pristup odgovornoj osobi, kratko uputstvo, pregled konfigurisanih servisa, mapu preusmerenja i rezultate ključnih provera. Pre zamene postojećeg sajta obezbediti njegovu rezervnu kopiju i način povratka ako objavljivanje ne uspe.

## 14. Otvorene stavke i zavisnosti

Ove stavke ne menjaju potvrđeni dizajnerski pravac. Njihovo rešavanje je deo pripreme sadržaja i lansiranja.

| Stavka | Ko obezbeđuje / rešava | Do kada | Postupak do rešavanja |
| --- | --- | --- | --- |
| Pristup hostingu i DNS-u; ime provajdera i mogućnosti paketa | Klijent i izvođač | Pre konačnog plana objavljivanja | Razvoj na test okruženju; produkciona konfiguracija ostaje otvorena |
| Sanity nalog/projekat i e-mail odgovorne osobe | Klijent uz izvođača | Pre povezivanja CMS-a | Nema pretpostavljenih naloga ili deljenih lozinki |
| Primalac forme i servis za slanje | Klijent potvrđuje; izvođač podešava | Pre funkcionalne provere forme | Bez lažnog prikaza uspešnog slanja |
| Aktuelni kontakt podaci, adrese i posebnosti oba objekta | Klijent | Pre završnog unosa | Polazni javni podaci označeni za potvrdu |
| Konačni nazivi i uzrasni rasponi programa | Klijent uz izvođača | Pre finalnog sadržaja | Četiri pregledne kartice prema početnoj; detalji se usklađuju |
| Fotografije i izbor do tri objave | Klijent i izvođač | Pre sadržajne provere | Referentni screenshotovi ne koriste se kao završne fotografije |
| Dozvole za objavu dostavljenih materijala | Klijent | Pre objavljivanja | Objavljuju se samo odobreni materijali |
| Kvalitetniji logo | Klijent, ako je dostupan | Tokom dizajna | Postojeći JPG koristi se u odgovarajućoj veličini |
| Tim, sertifikati, iskustva roditelja i dodatne aktivnosti | Klijent | Pre odobravanja sadržaja | Uključuju se samo potvrđene i dostupne informacije |
| Aktuelna dokumentacija, subvencije i FAQ | Klijent | Pre objave stranice Upis | Ne prenose se neprovereni iznosi ili zastarele procedure |
| Potreba za filterima galerije i kratka lista kategorija | Izvođač, prema materijalu klijenta | Tokom prvog unosa | Zajednička galerija bez filtera je osnovni prikaz |
| Popis starih URL adresa i izbor arhive | Izvođač uz klijenta | Pre završnih SEO provera | Početna mapa iz odeljka 12.3 |

Na postojećem sajtu postoji nesklad između četiri široka uzrasna programa na početnoj i šest grupa na [stranici Grupe](https://www.panoramica.rs/grupe/). To zahteva sadržajno usklađivanje, bez automatskog povećanja broja kartica ili stranica.

## 15. Kriterijumi prihvatanja

Sledeće stavke predstavljaju plan provere buduće implementacije. Ovaj dokument ne tvrdi da je sajt već implementiran ili testiran.

| ID | Proverljiv kriterijum |
| --- | --- |
| AC-01 | Dostupno je osam glavnih stranica i funkcionalan šablon CMS objave; svi navigacioni linkovi vode na ispravna odredišta. |
| AC-02 | Početna prati redosled: hero/prednosti, o vrtiću, programi/CLIL, objekti, ishrana, novosti, galerija, kontakt/CTA, footer. |
| AC-03 | Hero ima potvrđeni slogan i tri fotografije; hover ih razmiče bez prekrivanja sadržaja, a mobilni i reduced-motion prikaz ostaju upotrebljivi. |
| AC-04 | Početna ima ispravan telefonski CTA i nema kontakt formu; Kontakt stranica ima ravnopravno istaknute telefon i formu. |
| AC-05 | Tirkizna, krem i topli akcenti koriste se dosledno; Fredoka pokriva sav tekst i srpska slova; logo čuva proporcije. |
| AC-06 | Četiri programske kartice otvaraju odgovarajuće detalje u harmonikama; direktni linkovi, tastatura i dodir rade. |
| AC-07 | CLIL je ukratko na početnoj i detaljno na programima; potvrđeni uzrast i način rada prikazani su dosledno. |
| AC-08 | Objekti imaju ravnopravne kartice i jasno izdvojene detalje; nema pretpostavljenih Junior kontakt podataka. |
| AC-09 | Početna galerija ima dva pomerena reda i dugme ka punoj galeriji. Zajednička galerija radi i bez kategorija; eventualni filteri daju ispravne rezultate. |
| AC-10 | Odgovorna osoba u CMS-u samostalno dodaje, menja, povlači i uklanja fotografije i novosti; statične stranice nisu deo tog uređivanja. |
| AC-11 | Nova i izmenjena objava, povučena objava i promenjena galerija pravilno se odražavaju na javnom sajtu u predviđenom roku, bez ručnog rebuild-a; nacrti nisu javni. |
| AC-12 | Sva četiri polja forme su obavezna; neispravan unos je odbijen i na serveru; greška zadržava unos i omogućava pokušaj ponovo. |
| AC-13 | Test poruka stiže na dogovoreno sanduče, Reply-To je ispravan, a uspeh se ne prikazuje pri neuspelom slanju. |
| AC-14 | Početni unos poštuje dogovoreni limit do 20 fotografija i tri objave; nema neodobrenih ili izmišljenih izjava, ocena i podataka. |
| AC-15 | Dogovorene širine ekrana, tastatura, fokus, smanjene animacije, kontrast, alt opisi i oznake forme prolaze proveru. |
| AC-16 | Metadata, sitemap, robots, canonical adrese, 404 i dogovorena 301 preusmerenja rade bez petlji, neispravnih linkova i indeksiranja nacrta. |
| AC-17 | Rezultati provere slika, fonta, mape i performansi dokumentovani su za početnu i reprezentativne unutrašnje stranice. |
| AC-18 | Hosting je proveren, HTTPS radi, postojeći e-mail nije narušen, pristupi ostaju klijentu i postoji plan povratka stare verzije. |
| AC-19 | Dostavljeni su CMS uputstvo i objedinjene korekcije iz dve runde; izvođač i klijent odobrili su završni sadržaj pre objave. |

Kod buduće implementacije pokrenuti postojeće projektne provere `npm run lint` i `npm run build`, zatim funkcionalno proveriti rute, CMS osvežavanje i formu. Sam build ne dokazuje isporuku e-maila, kvalitet mobilnog prikaza ili spremnost produkcionog hostinga.

## 16. Trag svih 20 odgovora izvođača

| Pitanje | Usvojena odluka | Razrađeno u odeljku |
| --- | --- | --- |
| 1 | Poziv na početnoj; telefon i forma na Kontakt stranici | 6.1, 6.8, 7.7, 8 |
| 2 | Sigurnost/individualni pristup + CLIL + eko-identitet | 3, 6.1, 7.1 |
| 3 | Istaknuto dugme Upis, ostalo kroz meni i podmenije | 5 |
| 4 | Tačan dostavljeni redosled početne | 6 |
| 5 | Tri preklopljene hero fotografije, razmicanje na hover | 6.1, 9.3 |
| 6 | Slogan „Lepši pogled na detinjstvo” | 6.1 |
| 7 | Tirkizna, topla krem i žuti/narandžasti akcenti | 9.1 |
| 8 | Fredoka za sav tekst | 9.2 |
| 9 | Kartica programa vodi na detalje u harmonikama | 6.4, 7.2 |
| 10 | Kratak CLIL na početnoj, detalji na stranici programa | 6.4, 7.2 |
| 11 | Ravnopravne kartice oba objekta i zajednička detaljna stranica | 6.5, 7.1 |
| 12 | Zajednička galerija sa mogućim filterima na vrhu | 7.4, 14 |
| 13 | Dva pomerena reda i dugme ka stranici galerije | 6.7 |
| 14 | Kombinacija dostupnih, potvrđenih dokaza poverenja | 6.3, 7.1, 14 |
| 15 | Preraspodela i preoblikovanje postojećeg sadržaja | 4.1, 12.2 |
| 16 | Jedna odgovorna osoba uređuje i objavljuje novosti | 10.1 |
| 17 | Obavezni ime, e-mail, telefon i poruka | 8 |
| 18 | Provajder poznat; pristup treba pribaviti od klijenta | 11.2, 14 |
| 19 | Rok trenutno nije bitan; nema potvrđenog datuma | 13 |
| 20 | Vladimir / Chaky Agency objedinjuje klijentove komentare | 13 |

## 17. Dodatne odluke za početnu — 18. novembar 2026.

U ovoj fazi izrađuje se **samo početna stranica u postojećem lokalnom projektu**, pre ostatka sajta. Nije zatraženo objavljivanje. Meni u radnoj verziji može voditi na sekcije početne, a sekundarni linkovi na postojeći sajt dok se ne izrade nove unutrašnje stranice. Povezivanje sa Sanity CMS-om ostaje za narednu fazu. Sledeći korisnikovi odgovori imaju prednost u detaljima izvedbe početne:

| Pitanje | Izabrana izvedba |
| --- | --- |
| 1 | Toplo i umereno razigrano, sa dosta prostora između elemenata. |
| 2 | Pretežno krem, uz tirkizne blokove i male tople akcente. |
| 3 | Diskretni listići, sunce i organske linije. |
| 4 | Sticky zaglavlje koje postaje kompaktnije pri skrolovanju. |
| 5 | Čitljiv logo na svetloj površini. |
| 6 | Podnaslov: „Mesto za igru, istraživanje i odrastanje, uz pažnju posvećenu svakom detetu.” Koristi se zarez umesto crte. |
| 7 | Aktivnost deteta u centralnoj hero fotografiji, druženje i prostor sa strane, kada postoje odgovarajući odobreni materijali. |
| 8 | Na telefonu tri blago preklopljene fotografije u kompaktnoj kompoziciji. |
| 9 | Tri male kartice prednosti, sa ikonama i po jednom kratkom rečenicom. |
| 10 | Novost ima fotografiju, datum, naslov i dve kratke linije uvoda. |
| 11 | O vrtiću: veća fotografija levo, kratak tekst i link desno. |
| 12 | Usklađene jednostavne ilustracije na četiri kartice programa. |
| 13 | Širok obojeni CLIL blok ispod programskih kartica. |
| 14 | Ravnopravne kartice objekata: velika fotografija, naziv, dve rečenice i link. |
| 15 | Ishrana: fotografija obroka ili kuhinje uz kratak tekst i link. |
| 16 | Osam galerijskih fotografija, po četiri u svakom redu na računaru. |
| 17 | Klik otvara uvećanu fotografiju sa listanjem ostalih. |
| 18 | Završna poruka: „Hajde da zajedno napravimo lepši pogled na detinjstvo.” |
| 19 | Uočljivije, ali kratke animacije pri skrolu, uz podršku za smanjeno kretanje. |
| 20 | Dostupni materijali koriste se u radnoj verziji; nedostajući sadržaj i podaci jasno su označeni. |

## 18. Korekcije početne nakon prvog pregleda

Ove novije korisnikove odluke imaju prednost u odnosu na ranije predloge:

- Logo ima transparentnu pozadinu u zaglavlju i footer-u. Izvorni JPG se čuva.
- Sva glavna dugmad koriste `#25B4BC`, uz tamniju tirkiznu na hover. U tirkiznim blokovima koriste `#FFD56A`, prema korisnikovoj naknadnoj preciznoj korekciji boje.
- Prvi red galerije ide sleva nadesno, drugi zdesna nalevo, u neprekidnim petljama sa istovetnim spojevima i blagim nestajanjem na ivicama. Zadržava se uvećavanje fotografija. Kontrola pauze, pristup tastaturom i miran reduced-motion prikaz deo su izvedbe.
- Cela kartica novosti ima zaobljen okvir usklađen sa drugim karticama, uz fotografiju uklopljenu u gornje uglove.

## 19. Priprema za predstavljanje početne klijentu

- Kontakt traka sa telefonom, adresom i radnim vremenom iznad footera se uklanja. U kolonu „Ostanimo u kontaktu” dodaje se nedostajuće radno vreme; postojeći telefoni, e-mail i adresa ostaju tamo.
- Broj telefona pored završnog dugmeta „Pozovite nas” se uklanja; sam broj dostupan je u footer-u.
- Oba glavna dugmeta u tirkiznim blokovima imaju izričitu boju `#FFD56A`, uključujući hover.
- Tokom prezentacije aktivni su samo linkovi ka sekcijama početne. Sva spoljna odredišta, uključujući pozive i e-mail, privremeno su neaktivna i nemaju izlazni `href`. Klik ne otvara drugi sajt, aplikaciju ili novi tab.
- Korisnik je konačno preformulisao naslov za dva objekta: „Dva prostora. Ista ljubav, ista pažnja.”

## 20. Širina galerije i hijerarhija dugmadi

- Galerijski redovi ostaju unutar istog `.container` kontejnera kao ostali elementi stranice. Oba su i dalje neprekidna i kreću se u suprotnim smerovima.
- Vidljivo dugme „Pauziraj kretanje” se uklanja. Zadržavaju se zaustavljanje pri pokazivanju, pristup tastaturom, miran prikaz uz smanjene animacije i uvećavanje fotografija.
- Primarni stil koriste dugmad „Pozovite nas” u zaglavlju, hero i završnom bloku. Nemaju strelicu, zaobljenje iznosi 15 px, a levi i desni unutrašnji razmak su jednaki.
- Po poslednjoj korekciji, dugme „Upis” u zaglavlju zamenjeno je dugmetom „Pozovite nas”. Stavka menija „Kontakt” vodi na kontakt sekciju (`#kontakt`); pozivi su i dalje privremeno isključeni za prezentaciju.
- Galerija i CLIL koriste isti sekundarni tekstualni stil sa strelicom kao detalji programa, ishrane i objekata.
- Sekundarni linkovi na tirkiznim pozadinama imaju tekst, strelicu i donju liniju u boji `#FFD56A`.

## 21. Mobilno zaglavlje i konačan naslov objekata

- U mobilnom prikazu zaglavlje sadrži samo logo i burger dugme. Burger ima zaobljenje 15 px, kao primarna dugmad.
- Primarno dugme „Pozovite nas” premešteno je u otvoreni mobilni meni, umesto ranijeg broja telefona, i zauzima 90% širine ekrana. Pozivi ostaju isključeni za prezentaciju.
- Desktop zaglavlje zadržava dugme „Pozovite nas”.
- Naslov sekcije objekata glasi „Dva prostora. Ista ljubav, ista pažnja.”
- Na hover linka „Pročitajte priču” u karticama novosti kružić sa strelicom koristi primarnu tirkiznu `#25B4BC`, a tekst tamniju tirkiznu.

## 22. Završni CTA i odredište svih novosti

- Na telefonu završno dugme „Pozovite nas” zauzima 100% raspoložive širine unutar tekstualnog dela kontakt bloka.
- „Sve novosti i priče” se prikazuje ispod svih kartica novosti, centrirano i na telefonu i na računaru.
- Uvodni tekst „Iz vrtića, za roditelje, za sve naše male i velike korake.” iznad tog dugmeta se uklanja.

## 23. Isticanje ključnih prednosti iz klijentovog mejla

- Tri kartice neposredno ispod hero sekcije odmah predstavljaju sve tri prednosti koje klijent ističe: sertifikat međunarodne Eko-škole, CLIL metodu učenja i stručni tim.
- Kartica stručnog tima izričito navodi pedagoga, psihologa, logopeda i doktora. CLIL kartica kratko objašnjava povezivanje engleskog jezika sa igrom, istraživanjem i svakodnevnim aktivnostima.
- Opšte poruke zamenjene su konkretnim naslovima i kratkim opisima, bez dugog teksta o misiji i viziji. Ikonice sertifikata, razgovora i tima prate postojeći vizuelni stil.
- Informacije o sertifikatu i sastavu tima potvrđene su klijentovim mejlom dostavljenim 23. novembra 2026.
- Pozadina iza kartica i talasasti prelaz iz hero sekcije koriste istu boju `#EAF0E2` kao sekcija o vrtiću neposredno ispod njih.

## 24. Zajednički blok za CLIL i Eko-školu

- Tirkizni blok ispod kartica programa prikazuje CLIL sa leve strane i međunarodnu Eko-školu sa desne strane.
- Svaka celina sadrži usklađenu ilustraciju, kratak tekst i zaseban sekundarni link ispod teksta: „Šta je CLIL?” i „O našoj Eko-školi”. Na računaru su oba linka poravnata pri dnu.
- Na telefonu celine se prikazuju jedna ispod druge, sa linkovima ispod pripadajućeg sadržaja. Žuta boja linkova i prezentaciono isključena spoljna odredišta ostaju u skladu sa postojećim pravilima.
- Umesto ilustracije biljke koristi se originalni Eco-Schools logo sa zvaničnog sajta programa, na svetloj krem podlozi. Zelena krošnja, plava knjiga i natpis ostaju u izvornim bojama i proporcijama.

## 25. Kontakt stranica — 24. novembar 2026.

- Naredna faza obuhvata Kontakt stranicu u postojećem lokalnom projektu, na putanji `/kontakt/`. Nije zatraženo objavljivanje.
- Redosled sadržaja: uvod, kontakt podaci i kontakt forma, objekti sa svojim lokacijama i prikazima mapa, završni CTA.
- Kontakt podaci i četiri obavezna polja forme prate odeljke 7.7 i 8. Vizuelni sistem, zajedničko zaglavlje, footer i završni CTA prate postojeću početnu.
- Korisnik je potvrdio da se **za oba objekta trenutno koristi ista lokacija, Vojvode Stepe 363, Beograd**. Adresa Junior objekta može se naknadno promeniti; oba objekta se predstavljaju ravnopravno.
- Stavka „Kontakt” u desktop i mobilnom meniju, kao i odgovarajući footer link, sada vodi na novu lokalnu stranicu. Ostale stavke i dalje vode na postojeće sekcije početne.
- Postojeća prezentaciona postavka za spoljna odredišta, pozive i e-mail ostaje uključena. Ugrađene Google mape prikazuju tražene lokacije.
- Sajt se trenutno izvozi statički za GitHub Pages. Primalac i servis za obradu forme još nisu potvrđeni, pa radni prikaz proverava unos, čuva ga pri neuspehu i jasno navodi da poruka nije poslata. Serverska validacija, antispam, ograničenje slanja i potvrđena isporuka iz odeljka 8 ostaju obavezni pre uključivanja stvarnog slanja i lansiranja.

## 26. Tri unutrašnje stranice i demo koncept — 24. novembar 2026.

- Korisnik je zatražio tri zasebne lokalne stranice iz podmenija „O vrtiću”: „Naš mali svet” (`/o-vrticu/`), „Naša dva objekta” (`/objekti/`) i „Ishrana” (`/ishrana/`). Ova odluka razdvaja ranije zajedničko predstavljanje ustanove i objekata. Objavljivanje nije zatraženo.
- „Naš mali svet” predstavlja vrtić i obavezno sadrži sekciju o timu. Prikazuju se potvrđene uloge: vaspitači, pedagog, psiholog, logoped i doktor. Imena i fotografije članova ostaju za konačne materijale.
- „Naša dva objekta” prikazuje svaki objekat zasebno: opis, uzraste, aktivnosti, fotografije, adresu, radno vreme i ugrađenu mapu. Dva objekta imaju ravnopravan prostor, sa stabilnim fragmentima `#panoramica` i `#panoramica-junior`.
- Korisnik je izričito tražio **koncept sa demo podacima**, jer konkretne podatke dobija kasnije od klijenta. Za pregled su dozvoljeni demo uzrasti, aktivnosti i različiti opisi objekata; to nisu potvrđene činjenice. Fotografije su iz postojeće lokalne arhive, uz demo raspodelu po objektima. Oznake koncepta i demo sadržaja jasno navode privremeni status.
- Ranije dogovorena zajednička adresa Vojvode Stepe 363 ostaje na obe mape. Odvojeni zapisi lokacija dele se sa Kontakt stranicom kako bi kasnija promena bila dosledna.
- „Ishrana” predstavlja sopstvenu kuhinju i sadrži tabelu nedeljnog plana ishrane za pet radnih dana. Prikazani jelovnik je označen kao primer/demo, bez izmišljenog perioda važenja. Konačne obroke i raspored dostavlja vrtić. Na telefonu tabela se pomera horizontalno unutar svog kontejnera.
- Na dnu svake nove stranice je postojeća zajednička CTA sekcija. Meni za računar i telefon, footer i odgovarajući linkovi početne vode na nove lokalne stranice, sa očuvanim produkcionim prefiksom.
- Prezentaciono isključeni spoljni linkovi, telefon i e-mail ostaju isključeni. Stranice su statične; CMS, slanje forme i preostale stranice nisu deo ove izmene.

## 27. Tim po profesijama i zasebna Eko-škola — 24. novembar 2026.

- Tim na `/o-vrticu/#tim` više se ne prikazuje samo kroz opšte kartice uloga. Profesije se ređaju vertikalno: vaspitači, pedagozi, psiholozi, logopedi i doktori. Svaka celina ima naziv profesije i opis, a ispod sve pripadajuće zaposlene.
- Kartica svakog zaposlenog prikazuje ime, ulogu i kratak opis. Članovi se ne skrivaju iza slajdera, sklopivih delova ili ograničenja broja. Broj redova se prilagođava kompletnom spisku.
- Važi ranije odobrenje za demo koncept: upisana su jasno označena demo imena i opisi, dok klijent ne dostavi stvarni spisak i portrete. Umesto nedostajućih portreta koriste se inicijali.
- Sekcija Eko-škole na stranici o vrtiću dobija dugme „Upoznajte našu Eko-školu”, koje vodi na novu lokalnu stranicu `/eko-skola/`.
- Nova stranica predstavlja međunarodni program, potvrđeni sertifikat ustanove, brigu o prirodi i ilustrativne aktivnosti, uz zajednički završni CTA. Detalji konkretnih projekata i fotografije dodaju se nakon dostavljanja.
- Link Eko-škole na početnoj i zaseban footer link vode na `/eko-skola/`. Postojeći podmeni sa tri stavke ostaje pregledan. Statički izvoz i produkcioni prefiks važe i za novu stranicu.

## 28. Zasebne stranice programa — 24. novembar 2026.

- Stavka desktop i mobilnog menija sada glasi „Programi“ i zadržava odredište sekcije `#programi` na početnoj. Isti naziv koristi footer.
- Svaki od četiri programa sa početne dobija sopstvenu stranicu: `/programi/prvi-mali-koraci/`, `/programi/mali-istrazivaci/`, `/programi/velika-radoznalost/` i `/programi/spremni-za-novi-svet/`. Ovo zamenjuje raniji predlog zajedničke stranice sa harmonikama iz odeljaka 6.4 i 7.2.
- Stranice prikazuju naziv i uzrast, opis i pristup radu, ciljeve, primere aktivnosti, saradnju sa porodicom i zajednički završni CTA. Predlozi tekstova jasno su označeni kao koncept do dostavljanja konačnih materijala.
- Na svakoj stranici nalazi se „Drugi programi“ sa preostala tri programa i direktnim prelazima. Kartice početne i povezani programi koriste iste podatke, ilustracije i odredišta; cela površina kartice vodi na program, uz vidljiv fokus tastature.
- Svaka stranica sadrži zajednički blok CLIL i Eko-škole, kao početna. Njihove zasebne stranice korisnik ostavlja za kasnije. CLIL odredište je predviđeno na `/clil/`; link je do izrade neaktivan i prati ga kratko obaveštenje. Već postojeća lokalna Eko-škola stranica i njeni linkovi su sačuvani, bez izmena njenog sadržaja u ovoj fazi.
- CLIL blok predstavlja pristup ustanove i ne tvrdi da se CLIL sprovodi u svim uzrastima. Potvrda tačnog uzrasta i načina rada ostaje za detaljnu CLIL stranicu.
- Sve četiri stranice uključene su u statički izvoz, sa produkcionim prefiksom `/vrtic_panoramica`. Pozivi i e-mail ostaju prezentaciono isključeni. Objava nije zatražena.

## 29. Kontinuitet Eko-sekcije i fotografije tima — 24. novembar 2026.

- Sekcija Eko-škole na stranici „Naš mali svet” prati dostavljeni primer: tirkizna `#25B4BC`, originalni logo na krem pravougaonoj podlozi sa zaobljenim uglovima i tamni tekst. Link „O našoj Eko-školi” je žut `#FFD56A`, sa strelicom i donjom linijom, prema već postojećem sekundarnom stilu.
- Eko-predstavljanje na početnoj, programima i stranici o vrtiću koristi zajedničku komponentu `EcoSchoolFeature`, čime se čuva kontinuitet sadržaja i stilova. Link i dalje vodi na lokalnu `/eko-skola/`.
- Inicijale u karticama zaposlenih zamenjuju portretne fotografije. Fotografija je uz levu ivicu i popunjava celu visinu kartice, a ime, profesija i opis ostaju desno, i na telefonu.
- Koncept koristi 12 lokalnih demo portreta. Fotografije i imena jasno su označeni kao demo, do dostavljanja stvarnih fotografija i spiska zaposlenih. Profesije i svi njihovi članovi ostaju raspoređeni jedna ispod druge.
- Po poslednjem korisnikovom vizuelnom primeru, žuti sekundarni link je tekstualan i leži direktno na tirkiznoj podlozi. Nema zasebnu tamnu popunu ili zaobljeni okvir; zadržava strelicu i donju liniju u `#FFD56A`.

## 30. CLIL način rada — 24. novembar 2026.

- Korisnik je zatražio zasebnu lokalnu stranicu `/clil/`, sa objašnjenjem načina rada i koristima za decu. Ovo zamenjuje raniju odluku o odlaganju detaljne stranice.
- Stranica sadrži uvod, značenje CLIL-a, povezivanje sadržaja i engleskog jezika, četiri koraka aktivnosti, šest koristi, tri praktična primera i odgovore na četiri česta pitanja roditelja. Na dnu je zajednički završni CTA.
- Vizuelni sistem ostaje dosledan: Fredoka, krem i zelene površine, tirkizni uvodni blok, postojeće ilustracije i žuti sekundarni link na tirkiznoj podlozi.
- Koristi su opisane kao prilike za razumevanje, upotrebu jezika, zainteresovanost, istraživanje, saradnju i primenu u novim situacijama. Napredovanje je postepeno i individualno; aktuelni uzrast, grupe i raspored potvrđuje vrtić. Praktični primeri su jasno označeni kao ilustrativni.
- „Šta je CLIL?” na početnoj i svim programima sada je aktivan interni link ka `/clil/`. Poruka „Detaljna stranica uskoro” se uklanja. Footer dobija zaseban CLIL link i ažurirane napomene.
- Stranica i linkovi podržavaju statički izvoz sa prefiksom `/vrtic_panoramica`. Prezentaciono isključeni pozivi i e-mail ostaju u postojećem režimu. Objava nije zatražena.

## 31. Završetak Eko-škole prema CLIL stranici — 24. novembar 2026.

- Korisnik je zatražio doradu postojeće lokalne `/eko-skola/` prema strukturi i dizajnu `/clil/`. Nova izvedba zamenjuje raniji kraći prikaz Eko-škole.
- Redosled: uvod sa putanjom preko stranice o vrtiću, tirkizni blok sa objašnjenjem programa i originalnim logotipom na krem podlozi, četiri koraka jedne aktivnosti na zelenoj pozadini, šest koristi za decu, tri ilustrativna primera, četiri česta pitanja roditelja i zajednički završni CTA.
- Raspored, kartice, tipografija, razmaci i responzivna pravila zajednički su sa CLIL stranicom. Zadržavaju se originalni logo, Fredoka, paleta i žuti tekstualni link sa strelicom direktno na tirkiznoj podlozi.
- Sertifikat međunarodne Eko-škole ostaje potvrđena činjenica iz klijentovog mejla. Koristi su prilike za razvoj, a aktivnosti su označene kao ilustrativne. Konkretne projekte, datume i fotografije ne izmišljamo; dostavlja ih vrtić.
- Četiri koraka objašnjavaju mogući tok jedne aktivnosti sa decom, a ne zamenjuju zvaničnu metodologiju međunarodnog programa u sedam koraka. Saradnja sa porodicom opisana je kroz koristi i česta pitanja.
- Postojeći linkovi sa početne, stranice o vrtiću, svih programa i footera zadržavaju `/eko-skola/`. Statički izvoz, produkcioni prefiks i prezentaciona postavka kontakta ostaju važeći. Objava nije zatražena.

## 32. Novosti i priče, blog objave i galerija — 24. novembar 2026.

- Korisnik je zatražio zasebne lokalne stranice `/novosti/` i `/galerija/`, sa demo podacima za predstavljanje klijentu. CMS integracija i objavljivanje ostaju za kasnije.
- „Novosti i priče” prikazuje sve demo blogove po datumu opadajuće. Svaka kartica vodi na svoju stranicu `/novosti/[slug]/`, sa naslovom, datumom, glavnom fotografijom, uvodom, podnaslovima, pasusima, listama i izdvojenom porukom. Postoje sadržaj priče, povratak na pregled i povezane objave. Početni skup ima tri objave, pa paginacija trenutno nije potrebna.
- Naslovne fotografije, teme i originalni datumi tri objave prate postojeću arhivu. Tela tekstova su novi demo primeri, jasno označeni; nisu migrirani originalni članci. Datumi arhivskih tekstova nisu zamenjeni izmišljenim novim datumima. Nepoznat slug daje 404.
- Galerija je zajednička za oba objekta, sa 12 fotografija i filterima „Sve”, „Prostor”, „Aktivnosti” i „Događaji”. Kategorije bez fotografija se ne prikazuju. Filteri rade bez otvaranja nove stranice i prikazuju broj rezultata. Osam fotografija prostora je iz lokalne arhive, dok su četiri fotografije aktivnosti i događaja jasno označeni demo primeri sa Pexels-a, bez tvrdnje da predstavljaju Panoramicu.
- Po dodatnom korisnikovom zahtevu galerija ima i odvojen izbor „Svi objekti”, „Panoramica” i „Panoramica Junior”. Izbor objekta kombinuje se sa kategorijom, a brojači i uvećani prikaz prate oba filtera. Svaki objekat ima šest demo fotografija: četiri prostora, jednu aktivnosti i jednu događaja. Naziv objekta je vidljiv na karticama i u uvećanom prikazu. Raspodela je označena kao demo do identifikacije stvarnih fotografija; u budućem CMS-u fotografija će imati polje objekta. Ako kategorija ne postoji u izabranom objektu, prikaz se vraća na „Sve”.
- Klik otvara fotografiju u pristupačnom dijalogu. Strelice i dugmad listaju samo trenutno filtrirane fotografije, uz kružni prelaz. Escape i dugme zatvaraju prikaz, fokus se vraća na fotografiju, a Tab i Shift+Tab kruže kroz kontrole. Ista komponenta koristi se u postojećoj galeriji početne, koja zadržava svojih osam fotografija i dva pokretna reda.
- Desktop i mobilni meni „Život u vrtiću”, footer i odgovarajući linkovi sa početne sada vode na nove lokalne stranice. Kartice početne dele iste podatke i odredišta sa pregledom novosti. Zajednički CTA, vizuelni stil i produkcioni prefiks su sačuvani.
- Novija korisnikova odluka proširuje planirani budući Sanity obim: **fotografije, blogovi, jelovnik i zaposleni dodavaće se kroz Sanity CMS**. Ovo zamenjuje ranije ograničenje koje je tim i jelovnik ostavljalo isključivo u kodu. U ovoj fazi podaci ostaju lokalni i nema CMS povezivanja; ugovorni i infrastrukturni detalji tog proširenja rešavaju se zasebno.

## 33. Panoramica logo bez Eco-Schools oznake — 24. novembar 2026.

- Na svim stranicama, u zaglavlju i footer-u, Panoramica logo prikazuje se bez pridružene Eco-Schools oznake. Ovo zamenjuje ranije pravilo o prikazivanju svih delova kombinovanog logotipa.
- Sačuvati natpis Panoramica, slogan, točak, izvorne boje, proporcije i transparentnu pozadinu.
- Zaseban Eco-Schools logo ostaje u odgovarajućim Eko-škola sekcijama početne, stranice o vrtiću i programa, kao i na detaljnoj stranici Eko-škole.

## 34. Zajednički CLIL/Eko blok na stranici o vrtiću — 24. novembar 2026.

- Na korisnikov zahtev, samostalni Eko blok na `/o-vrticu/` zamenjen je istom komponentom `LearningFeatures` koja se koristi na početnoj i programima.
- CLIL je levo, Eko-škola desno, sa postojećim ilustracijama, opisima i žutim tekstualnim linkovima ka `/clil/` i `/eko-skola/`. Na telefonu se celine ređaju vertikalno. Boje, razmaci unutar bloka i stil linkova dele se sa početnom.
- Blok ostaje na istom mestu pre tima. Naslovi na stranici o vrtiću koriste drugi nivo; početna i programi zadržavaju treći nivo. Fragmenti `#clil` i `#eko-skola` postoje bez dupliranih ID oznaka. Zajednički završni CTA ostaje na dnu stranice. Objava nije zatražena.

## 35. Fotografije Eko/CLIL aktivnosti i objedinjeni filteri — 24. novembar 2026.

- Na `/eko-skola/` i `/clil/` dodaje se fotografska sekcija neposredno pre pitanja za roditelje. Po tri fotografije predstavljaju sadnju, istraživanje prirode i reciklažu, odnosno stvaranje, boje i zajedničke priče. Kartice imaju naslov, kratak opis i uvećanje sa listanjem.
- Korisnik je naknadno odobrio **demo fotografije za obe teme** do dostavljanja stvarnih aktivnosti. One nisu evidencija ranijih aktivnosti Panoramice. Oznake demo prikazane su iznad sekcije, na fotografijama, u alt opisima i u uvećanom prikazu. Ne izmišljaju se datumi ili završeni projekti.
- Iste fotografije prikazuju se u glavnoj galeriji. Postoji jedan skup `galleryPhotos`; polje `activityIds` povezuje fotografiju sa Eko-školom, CLIL-om ili obema temama. Tematske stranice izdvajaju odgovarajuće zapise, bez odvojenog ručnog spiska fotografija. Promena zajedničkog zapisa odražava se na oba prikaza.
- Galerija ima 16 fotografija: osam prostora, šest demo aktivnosti i dva demo događaja. Dve postojeće fotografije kreativnih aktivnosti ponovo su iskorišćene, uz četiri nove lokalne WebP fotografije. Svaki objekat ima osam fotografija; pripadnost objektima ostaje demo do potvrde klijenta.
- Prema korisnikovom vizuelnom komentaru, objekat i vrsta sadržaja nalaze se u **jednom panelu „Filteri galerije”**. Panel ima zajednički naslov i ikonu, dve jasno označene grupe, ujednačen stil izabranih dugmadi, sažetak izbora, broj rezultata i dugme „Poništi filtere”. Na telefonu se sadržaj prelama unutar istog panela.
- Po poslednjoj korekciji, na telefonu je panel početno sklopljen u kompaktno dugme sa ikonicom filtera. Klik ili Enter otvara i zatvara filtere; izbori ostaju sačuvani pri zatvaranju. Dugme pokazuje broj rezultata i broj primenjenih filtera. Na većim ekranima filteri ostaju otvoreni.
- Budući Sanity unos aktivnosti mora povezati fotografije sa temama, tako da jedan unos automatski bude vidljiv u zajedničkoj i odgovarajućoj tematskoj galeriji. Ova faza priprema zajedničke podatke i prikaze; ne povezuje CMS i ne objavljuje sajt.

## 36. Pregledan mobilni meni — 24. novembar 2026.

- Mobilni meni zadržava iste glavne stavke i redosled kao desktop: „O vrtiću”, „Programi”, „Život u vrtiću” i „Kontakt”. Dugme „Pozovite nas” ostaje ispod navigacije.
- Podstavke su početno skrivene. Klik, Enter ili razmak na „O vrtiću” ili „Život u vrtiću” otvara sve pripadajuće linkove naniže, unutar toka menija. Ponovni klik zatvara grupu; otvaranje druge grupe zatvara prethodnu.
- Izbor linka ili zatvaranje mobilnog menija sklapa podstavke. Escape prvo zatvara otvorenu grupu i vraća fokus na njen naslov, a zatim zatvara ceo meni i vraća fokus na burger dugme. Aktuelna stranica označena je i na glavnoj stavci i na njenom linku.
- Prema naknadnoj dizajnerskoj korekciji, podstavke imaju istu krem podlogu kao glavne stavke. Zelena pozadina prikazuje se samo na pritisnutoj podstavci i linku aktuelne stranice, umesto na celoj otvorenoj grupi.

## 37. Hero i šest posebnosti Panoramice — 27. novembar 2026.

- Glavni naslov početne menja se u **„Dobro došli u Vrtić Panoramica”**, a uvodni tekst u **„Naš vrtić pruža sigurno i podsticajno okruženje u kome se dete razvija, uči, istražuje i stvara, kroz savremene programe i bogate aktivnosti.”** Ovo zamenjuje ranije hero tekstove; postojeći stil, ukrasi, fotografije i CTA ostaju.
- Tri kartice prednosti ispod hero sekcije zamenjuju se novom sekcijom sa tačno šest stavki: **CLIL metoda učenja, Slana soba, Naša biblioteka, Eko-škola, Naši kampovi, Prespavanjac u vrtiću**. Korisnik je dodatno potvrdio da stručni tim ne ulazi u ovu sekciju; njegova detaljna sekcija na stranici o vrtiću ostaje.
- Svaka stavka ima odgovarajuću fotografiju, naziv, kratak opis i postojeći sekundarni tekstualni link sa strelicom i donjom linijom. Prema naknadnoj korekciji, pozadina svih šest kartica je bela `#FFFFFF`, na svim stranicama gde se pojavljuju. Čuvaju se Fredoka, zaobljenja i postojeći kontejner. Na računaru su dve široke kartice iznad reda sa četiri manje, na tabletu dve kolone i na telefonu jedna.
- Raniji zajednički tirkizni CLIL/Eko blok uklanja se sa početne, stranice o vrtiću i svih četiri programa. Njegova mesta koriste istu komponentu `ExperienceFeatures`; na početnoj se ona prikazuje samo jednom, neposredno ispod hero sekcije. Samostalni uvodni blokovi detaljnih CLIL i Eko stranica ostaju.
- CLIL, Eko i slana soba vode na postojeće lokalne stranice. Biblioteka, kampovi i prespavanjac imaju kratke uvodne stranice `/nas-svet/biblioteka/`, `/nas-svet/kampovi/` i `/nas-svet/prespavanjac/`, sa predlogom teksta, fotografijom i linkom ka Kontakt stranici. Konkretni termini, uzrast i organizacioni uslovi se ne izmišljaju.
- CLIL i slana soba koriste fotografije iz postojeće lokalne arhive. Biblioteka i Eko ponovo koriste odobrene demo fotografije; kampovi i prespavanjac dobijaju dve lokalne Pexels demo fotografije. Sve četiri demo kartice, alt opisi i nove uvodne stranice označavaju taj status. Izvori su u `docs/ASSETS.md`.
- Statički izvoz, prefiks `/vrtic_panoramica` i prezentaciona postavka kontakta ostaju. Ova izmena ne povezuje CMS i ne objavljuje sajt.

## 38. Video pozadina hero sekcije — 27. novembar 2026.

- Korisnik je dostavio `panoramica-hero-hq.webm` i `panoramica-hero-poster-hq.webp` i zatražio video kao pozadinu hero sekcije. Ovo zamenjuje raniju kompoziciju sa tri preklopljene fotografije.
- Naslov, uvodni tekst i postojeća dugmad ostaju iznad videa. Tamni preliv, svetao tekst i žuti akcenti čuvaju čitljivost i na svetlim kadrovima. Video popunjava sekciju na svim širinama; talasasti prelaz i ukrasi ostaju.
- Snimak se automatski ponavlja bez zvuka, uz reprodukciju unutar stranice na telefonu. Dugme u donjem desnom uglu uključuje i isključuje muziku iz videa; zvuk se uključuje samo korisnikovom radnjom. Pored njega je pristupačna kontrola pauze i nastavka.
- Poster se prikazuje pre reprodukcije i ako video ne može da se učita. Uz sistemski smanjeno kretanje nema automatske reprodukcije; korisnik je može pokrenuti dugmetom. Video se privremeno pauzira kada izađe iz vidljivog dela stranice ili je kartica preglednika skrivena.
- Oba fajla su lokalna, sa ispravnim produkcionim prefiksom pri statičkom izvozu. Postojeći režim kontakt linkova ostaje; objavljivanje nije zatraženo.
- Po naknadnom zahtevu pozadina je posvetljena radi boljeg prikaza snimka. Slabiji preliv zadržava blago zatamnjenje iza sadržaja, a tamna senka oko teksta čuva čitljivost. Primarna tirkizna naslova i eyebrow-a i kontrole sa ikonicama ostaju.
- Po poslednjoj korisnikovoj korekciji od 28. novembra 2026. uklanja se `text-shadow` sa celog sadržaja hero sekcije: naslova, istaknute reči, nadnaslova, uvodnog teksta i sekundarnog linka.

## 39. Nova struktura stranica i navigacije — 27. novembar 2026.

- Potvrđena struktura sa slika: „O vrtiću”, „Život u vrtiću” i „Kutak za roditelje” su podmeniji bez preglednih stranica. Stavke sa ikonicom dokumenta su zasebne stranice; njihove podstavke su sekcije. „Upis” je jedna stranica.
- Redosled glavnog menija: O vrtiću, **Vaspitno-obrazovni rad** (ranije Programi), Život u vrtiću, Kutak za roditelje, Upis, Kontakt. Vaspitno-obrazovni rad zadržava `/#programi` i postojeće četiri stranice programa. „Pozovite nas” ostaje glavno dugme.
- O vrtiću: **O nama** (`/o-vrticu/`) — predstavljanje, misija/vizija/vrednosti, sertifikati/priznanja; **Objekti i prostor** (`/objekti/`) — predstavljanje objekata, prostor/opremljenost, kapaciteti/uzrasti; **Naš tim** (`/nas-tim/`) — svi postojeći demo zaposleni po profesijama i poziv budućim saradnicima. Stari `/o-vrticu/#tim` ostaje uvod sa linkom ka timu.
- Život u vrtiću: **Jedan dan u Panoramici** (`/jedan-dan-u-panoramici/`) — ritam dana, boravak napolju, igra/druženje/stvaralaštvo i proslave; **Ishrana u vrtiću** (`/ishrana/`) — navike, postojeći demo nedeljni jelovnik, Kuvar Panoramice; **Aktuelnosti iz vrtića** zadržavaju `/novosti/` i postojeće pojedinačne objave; **Foto i video galerija** zadržava `/galerija/`, filtere i uvećanje i dodaje dostavljeni video sa ručnim pokretanjem.
- Kutak za roditelje: **Adaptacija deteta** (`/kutak-za-roditelje/adaptacija-deteta/`) — adaptacija i FAQ; **Saradnja i podrška roditeljima** (`/kutak-za-roditelje/saradnja-i-podrska/`) — porodica, savetovalište, radionice/predavanja i zajedničke aktivnosti; **Edukativni kutak** (`/kutak-za-roditelje/edukativni-kutak/`) — postojeći povezani demo tekstovi, predlozi tema saradnika i demo lista pitanja za preuzimanje. Termini i dostupnost novih usluga se ne pretpostavljaju.
- `/upis/` ima informacije, uslove/proceduru, dokumentaciju, cenu/subvencije, zakazivanje posete i online prijavu. Dokumentacija, cene, kapaciteti i pravila subvencija ne izmišljaju se. Obe forme su **demo sa proverom unosa**, bez slanja, priloga, trajnog čuvanja, evidencije ili rezervacije. Ispravan unos izričito kaže da ništa nije poslato. Greške su povezane sa poljima i fokus ide na prvo neispravno polje; unos ostaje u formi. Bez JavaScript-a provera je onemogućena.
- Zadržavaju se postojeći stil, Fredoka, boje, zajednički CTA, prethodni sadržaji i produkcioni prefiks. Footer ponavlja novu strukturu. Meni prelazi na sklopivi prikaz do 1240 px zbog dužih naziva. Novi sadržaj je označen demo predlog, prema odgovoru 3A. Sanity i objavljivanje nisu deo ove faze.
- Po naknadnoj korisnikovoj korekciji, obe kontrole prikazuju samo ikonice, bez vidljivog teksta. Opisi radnji ostaju dostupni preko pristupačnih naziva i pri pokazivanju mišem.
- Istaknuta reč „Panoramica” u naslovu i eyebrow koriste primarnu tirkiznu `#25B4BC`, prema poslednjoj korisnikovoj korekciji.

## 40. Više od vrtića — 27. novembar 2026.

- Nova grupa **Više od vrtića** dodaje se između „Život u vrtiću” i „Kutak za roditelje”, bez zasebne pregledne stranice. Desktop i mobilni meni sadrže celu dostavljenu strukturu; footer ponavlja svih sedam stranica.
- Stranice: **Međunarodna Eko-škola** (`/eko-skola/`), **CLIL metoda** (`/clil/`), **Slana soba** (`/slana-soba/`), **Naša mala biblioteka** (`/nas-svet/biblioteka/`), **Noćenja u vrtiću** (`/nas-svet/prespavanjac/`), **Izleti i ekskurzije** (`/izleti-i-ekskurzije/`) i **Projekti i događaji** (`/projekti-i-dogadjaji/`). Postojeće adrese biblioteke i prespavanjca su sačuvane; kratki uvodi prošireni su u pune stranice sa primerima i pitanjima roditelja.
- Izleti imaju sekcije `#izleti-i-ekskurzije` i `#posete-kulturnim-ustanovama`. Projekti imaju `#priredbe-i-manifestacije`, `#humanitarne-akcije` i `#posebni-projekti-i-dogadjaji`. Ove sekcije dostupne su iz sadržaja samih stranica; glavni meni prikazuje samo sedam stranica, kao i ostali podmeniji.
- Slana soba dobija samostalnu tematsku stranicu; kartice posebnosti vode na nju. Postojeća arhivska priča `/novosti/slana-soba/` ostaje dostupna. Stranica kampova i postojeće kartice posebnosti se čuvaju.
- Nove stranice koriste zajednički dizajn: Fredoka, krem i zelene površine, tirkizni akcenti, zaobljene fotografije i kartice, navigaciju kroz sekcije, završni CTA i footer. Postojeći CLIL i Eko sadržaji su sačuvani.
- Novi tekstovi i aktivnosti su označeni demo predlozi. Termini, destinacije, uzrasti, troškovi, partneri i rezultati akcija se ne izmišljaju. Fotografije su iz postojeće lokalne arhive i prethodno označenih demo materijala. Slana soba se predstavlja kroz prostor i organizaciju boravka, bez zdravstvenih obećanja.
- Duži podmeni može da se pomera unutar visine ekrana. Zadržani su otvaranje klikom i tastaturom, sklapanje drugih grupa, Escape, povratak fokusa i oznake aktuelne stranice. Statički izvoz, produkcioni prefiks i prezentaciona postavka kontakt linkova ostaju; CMS i objavljivanje nisu deo ove izmene.

### Korekcija menija nakon pregleda

- „Više od vrtića” koristi potpuno isti prikaz, širinu, razmake i stilove kao ostale grupe. Uklonjen je dodatni nivo linkova ka sekcijama i zasebna obrada ove grupe.
- Hover podstavki je zelen `#EAF0E2`, uz tamnu tirkiznu `#09686D`, dosledno u svim desktop i mobilnim podmenijima. Krem/žuti hover se uklanja.

## 41. Uklanjanje dugmadi za skok do sekcija — 27. novembar 2026.

- Na korisnikov zahtev uklanjaju se svi redovi zaobljenih dugmadi sa strelicom nadole za skok do sekcija, poput „Ishrana i zdrave navike”, „Nedeljni jelovnik” i „Kuvar Panoramice”. Odluka važi za sve stranice i zamenjuje ranije zahteve za ovu navigaciju kroz sekcije.
- Uklanjaju se i dugmad istog tipa za izbor objekta na `/objekti/`, zajednička komponenta `SectionNav` i stilovi namenjeni samo ovim dugmadima.
- Sekcije i njihove postojeće ID oznake ostaju dostupne direktnim linkovima. Sadržaj stranica, glavni meni, tekstualni linkovi, filteri i ostale kontrole zadržavaju svoje funkcije.

## 42. Uklanjanje oznaka radne verzije i potpis agencije — 27. novembar 2026.

- Po korisnikovoj odluci, sa celog sajta uklanjaju se vidljive oznake demo sadržaja i fotografija, napomene za pregled koncepta, gornje statusne trake i footer odeljak „Radna verzija”. Ovo zamenjuje ranije zahteve za prikaz tih oznaka.
- Oznake se uklanjaju i iz galerije, uvećanih fotografija, kartica, tekstova, metapodataka, pristupačnih opisa i materijala za preuzimanje. Interna evidencija porekla materijala ostaje u projektnim dokumentima.
- Footer svih stranica dobija potpis „Made by Chaky Agency”; naziv agencije je aktivan link ka `https://chaky.agency`, koji se otvara u novoj kartici, prema korisnikovom naknadnom zahtevu.
- ID oznake vrha stranica premeštaju se na zaglavlje, pa postojeći povratak na vrh i logo nastavljaju da rade nakon uklanjanja statusnih traka.
- Obrasci zadržavaju proveru unosa. Uklanjanje demo oznaka ne uključuje slanje poruka ili prijava; ako slanje nije dostupno, poruka posle provere to jasno navodi bez lažne potvrde.

## 43. Otvaranje stranica od vrha — 27. novembar 2026.

- Svaki običan interni link otvara odredišnu stranicu na vrhu, nezavisno od prethodne pozicije ili mesta klika: glavni i mobilni meni, footer, kartice i tekstualni linkovi. Ponovni izbor već otvorene stranice takođe vraća na vrh.
- Namenski linkovi sa fragmentom (`#programi`, sekcije objekata, sadržaj objava i slično) zadržavaju odlazak do navedene sekcije i postojeći razmak ispod zaglavlja. Povratak na vrh i logo ostaju funkcionalni.
- Zajednički HTML označava postojeće glatko skrolovanje atributom koji Next.js koristi da ga privremeno isključi pri prelasku između stranica. Ponovni izbor iste stranice i „Nazad na vrh” obrađuje zajednička klijentska komponenta; logo uvek vodi na `/`, a povratak na vrh koristi `#top`. Promena visine lepljivog zaglavlja ne sme ostaviti stranicu pomerenu nakon povratka na vrh.

## 44. Uklanjanje sekcije „Prostor i opremljenost” — 27. novembar 2026.

- Sa stranice `/objekti/` uklanja se cela sekcija „Prostor i opremljenost”: nadnaslov, naslov, fotografija, oba pasusa i link „Zavirite u naše prostore”, prema korisnikovoj slici. Ova odluka zamenjuje raniji zahtev za zasebnu sekciju o prostoru i opremljenosti.

## 45. Poziv budućim članovima tima — 27. novembar 2026.

- Sekcija „Rastemo i kao tim” na `/nas-tim/`, ispod svih zaposlenih, prilagođava sadržaj sa [postojeće stranice Karijera](https://www.panoramica.rs/karijera/). Prikazuje poziv „Postani deo našeg tima”, očekivanja od kandidata i podršku kroz mentorstvo, usavršavanje i timsku saradnju, u dve responzivne kartice.
- Ispod je „Hajde da se upoznamo”: uputstvo za elektronsku prijavu, kompletan CV, kratak opis iskustva i željene pozicije, kao i naredni korak za odgovarajuće kandidate. Adresa za CV je `nevena.dinic@gmail.com`, prema izvornoj stranici; ne zamenjuje opšti kontakt e-mail ustanove. Za pitanja ostaje interni link ka Kontakt formi.
- Izvorni konkurs sa rokom 03.07.2024. ne predstavlja se kao otvoren. Datum, ugovor na neodređeno, tačan broj dana odmora i drugi vremenski osetljivi uslovi ne prenose se kao aktuelno obećanje. Mogućnosti i uslovi potvrđuju se prilikom kontakta.
- Fredoka, postojeća paleta, kontejneri, zaobljenja, svi zaposleni i zajednički završni CTA ostaju. E-mail prati postojeći prezentacioni režim bez izlaznog `href`; nema novog obrasca, slanja prijava, CMS povezivanja ili objavljivanja.

## 46. Misija, vizija i vrednosti prema izvornom sajtu — 27. novembar 2026.

- Sekcija `#misija-vizija-i-vrednosti` na `/o-vrticu/` dobija tekst prilagođen [misiji i viziji sa postojećeg sajta](https://www.panoramica.rs/), prema korisnikovom zahtevu i dostavljenoj slici. Izvor je proveren 27. novembra 2026.
- Novi naslov je „Sigurnost za odrastanje. Sloboda za istraživanje.” Misija sažima bezbednost i podsticajno okruženje za razvoj potencijala, dok vizija naglašava stalno unapređivanje kvaliteta rada i saradnju sa porodicom i zajednicom.
- Tri kartice predstavljaju individualni razvoj, uvažavanje različitosti i brigu o prirodi, kao i partnerstvo sa porodicom. Zadržani su raspored sekcije, ikonice i postojeći vizuelni stil.

## 47. Doktori i logopedi prema izvornom sajtu — 27. novembar 2026.

- Sekcija „Doktori” na `/nas-tim/#tim-doktori` prilagođava sadržaj sa [postojeće stranice Doktor](https://www.panoramica.rs/doktor/): nedeljni dolazak stručnog lica pedijatrije u saradnji sa Domom zdravlja Vizim i godišnje specijalističke preglede fizijatara i stomatologa. Dve informativne kartice zamenjuju demo ime i portret doktora, jer izvor ne navodi pojedinačnog lekara.
- Sekcija „Logopedi” na `/nas-tim/#tim-logopedi` sažima izabrane delove [teksta Logoped u vrtiću](https://www.panoramica.rs/logoped-u-vrticu/): pravovremeno prepoznavanje potrebe za podrškom, kreativne aktivnosti prilagođene detetu i saradnju sa roditeljima kroz razgovor, priče i ohrabrivanje. Postojeći portreti i kartice logopeda ostaju ispod tri kratke informativne celine.
- Izvori su pregledani 27. novembra 2026. Sačuvani su postojeća paleta, Fredoka, zaobljenja i stabilni fragmenti sekcija. Kartice se prilagođavaju širini ekrana; nema novih fotografija, zavisnosti, CMS povezivanja ili objavljivanja.
- Po naknadnoj korisnikovoj korekciji, uvod i tri tekstualne celine logopeda objedinjeni su u jedan svetloplavi panel. Zasebne bele površine i okviri uklonjeni su; na računaru sadržaj ostaje u tri kolone sa diskretnim vertikalnim razdelnicima, a na telefonu u jednoj koloni sa horizontalnim razdelnicima. Sav tekst je sačuvan, a portreti logopeda ostaju ispod panela.

## 48. PDF sertifikat Eko-škole — 27. novembar 2026.

- U uvodnom tirkiznom bloku na `/eko-skola/` link „Kako to izgleda u praksi?” menja naziv u „Dokaz o sertifikatu” i otvara dostavljeni `Sertifikat-o-statusu-PU-Panoramica.pdf` u novoj kartici.
- Originalni PDF čuva se bez izmena u `public/materials/`. Link podržava lokalni prikaz i produkcioni prefiks `/vrtic_panoramica`, uz postojeći žuti tekstualni stil, strelicu i donju liniju.

## 49. Direktan link za buduće članove tima — 27. novembar 2026.

- U podmeniju „O vrtiću”, odmah ispod „Naš tim”, dodaje se „Postani deo tima”. Stavka vodi na `/nas-tim/#postani-deo-naseg-tima`, direktno do postojeće sekcije „Rastemo i kao tim”.
- Isti link dostupan je u desktop i mobilnom meniju i u footer-u, uz postojeći stil, zatvaranje menija nakon izbora i podršku za produkcioni prefiks.
- Ponovni izbor istog linka vraća do sekcije i kada adresa već sadrži njen fragment, a posetilac je u međuvremenu skrolovao dalje.

## 50. Uklanjanje video sekcije iz galerije — 27. novembar 2026.

- Sa stranice `/galerija/` uklanja se cela sekcija „Video iz Panoramice”: nadnaslov „Naš svet u pokretu”, naslov, oba pasusa i video plejer, prema korisnikovoj slici. Ova odluka zamenjuje zahtev za zaseban video prikaz u galeriji iz odeljka 39.
- Fotografije, filteri, uvećavanje i zajednički završni CTA ostaju. Dostavljeni video i njegov poster ostaju u hero sekciji početne stranice.

## 51. Upis, humanitarni rad i objedinjene aktivnosti — 28. novembar 2026.

- „Upis” se uklanja sa glavnog nivoa menija i postaje poslednja podstavka „Kutka za roditelje”, na računaru i telefonu. Footer koristi isti skup podstavki, bez dupliranja upisa.
- Podmeni „Više od vrtića” zamenjuje „Noćenja u vrtiću” i „Izleti i ekskurzije” jednom stavkom **Dodatne aktivnosti**, na `/dodatne-aktivnosti/`. Odvojena stranica izleta i dinamička stranica prespavanjca uklanjaju se; kartice prespavanjca vode na novu sekciju `#nocenja-u-vrticu`.
- Nova stranica sadrži 14 zasebnih fotografskih celina: noćenja; izleti i ekskurzije; posete kulturnim ustanovama; Montessori program; ritmika; U svetu pesama; engleski jezik; korektivna gimnastika; Muzikanti; Veseli prstići; ples; Sportić; ekološke aktivnosti; interaktivna soba. Svaka ima fotografiju, sažet opis i ključne informacije. Na dnu su praktična pitanja za porodice i zajednički CTA. Ne vraćaju se ranije uklonjena dugmad za skok do sekcija.
- Istraženi su [pregled aktivnosti](https://www.panoramica.rs/aktivnosti/), svih pet pojedinačnih programa, [izborne aktivnosti](https://www.panoramica.rs/izborne-aktivnosti/) i njihove četiri pojedinačne stranice, [posete i izleti](https://www.panoramica.rs/posete-i-izleti/) i [ekološke aktivnosti](https://www.panoramica.rs/ekoloske-aktivnost/). Izborne aktivnosti su jasno opisane kao zavisne od interesovanja. Arhivski dani, satnice i učestalost ne predstavljaju se kao važeći raspored; aktuelnu organizaciju potvrđuje tim vrtića.
- Sekcija `#humanitarne-akcije` na `/projekti-i-dogadjaji/` koristi sadržaj i originalne logotipe sa [izvorne humanitarne stranice](https://www.panoramica.rs/humanitarne-akcije/): bazare za SOS Dečija sela Srbija, prikupljanje plastičnih čepova u akciji „Čep za hendikep” i podršku fondaciji „Budi human”.
- Cela sekcija `#posebni-projekti-i-dogadjaji` sa korisnikove prve slike uklanja se, zajedno sa naslovom, fotografijom, karticama i linkovima. Priredbe i humanitarna sekcija ostaju.
- Novi izvorni vizuelni materijali čuvaju se lokalno kao optimizovani WebP, sa poreklom u `docs/ASSETS.md`. Postojeće fotografije noćenja, izleta i kulturnih poseta ostaju ilustracije. Zadržani su vizuelni sistem, statički izvoz, produkcioni prefiks i postojeći režim kontakta. Objavljivanje nije zatraženo.

## 52. Praćenje naslova humanitarne sekcije pri skrolovanju — 28. novembar 2026.

- Levi nadnaslov „Pažnja koja se širi” i naslov „Humanitarne akcije” na `/projekti-i-dogadjaji/` prate desni sadržaj pri skrolovanju, uz razmak ispod zaglavlja, i zaustavljaju se na donjoj ivici sadržaja sekcije.
- Praćenje je uključeno samo za ovu sekciju u rasporedu sa dve kolone. Do širine 750 px naslov ostaje u redovnom toku iznad sadržaja.

## 53. Pet posebnosti i uklanjanje kampova — 28. novembar 2026.

- Uklanjaju se link „Upoznajte i naše kampove” iz sekcije izleta na `/dodatne-aktivnosti/` i cela stranica `/nas-svet/kampovi/`. Ruta se više ne generiše i nijedan link aplikacije ne vodi na nju. Ovo zamenjuje prethodne odluke o čuvanju kampova.
- Zajednička sekcija posebnosti na početnoj, stranici o vrtiću i sve četiri stranice programa ima tačno pet kartica ovim redom: **CLIL, Eko Škola, Dodatne aktivnosti, Naša biblioteka, Projekti i dogadjaji**. Slana soba, kampovi i prespavanjac uklanjaju se iz ovog bloka. Slana soba ostaje zasebna stranica u navigaciji.
- Dodatne aktivnosti vode na početak `/dodatne-aktivnosti/`, sa svim postojećim aktivnostima i noćenjima; projekti vode na `/projekti-i-dogadjaji/`. Koriste se postojeće lokalne fotografije kreativnih aktivnosti i proslave.
- Na računaru su dve široke kartice u prvom i tri ravnomerne kartice u drugom redu. Na tabletu ostaju dve kolone, a na telefonu jedna. Zadržani su bela podloga, Fredoka, boje, fotografije, zaobljenja i tekstualni linkovi.
- Svuda u tekstu sajta „đ” se zamenjuje sa „dj”, a „Đ” sa „Dj”, uključujući naslove, navigaciju, footer, tekstove, metapodatke, alt opise i tekstualni materijal za preuzimanje. Ostala slova srpske latinice ostaju. Originalni dostavljeni PDF i slikovni materijali ne menjaju se.
- Statički izvoz, produkcioni prefiks i postojeći režim kontakta ostaju; objavljivanje nije zatraženo.

## 54. Dorada sekcije „Dobro je da znate” — 28. novembar 2026.

- Sekcija `#dogovor-sa-porodicom` na `/dodatne-aktivnosti/` dobija uravnotežen raspored: nadnaslov, naslov i objašnjenje levo, a tri česta pitanja desno. Na telefonu se celine redjaju vertikalno.
- Pitanja imaju svetlu podlogu, zaobljene uglove i kružni indikator otvaranja. Otvoren odgovor je dodatno istaknut tirkiznim okvirom i naslovom; izvorni `details`/`summary` elementi čuvaju rad tastaturom.
- Dva postojeća linka prikazuju se u zasebnom redu ispod sadržaja, sa dovoljnim razmakom i strelicama uz desnu ivicu. Na telefonu su jedan ispod drugog. Tekstovi, odredišta, Fredoka i postojeća paleta su sačuvani; stilovi su ograničeni na ovu sekciju.

## 55. Kuvar sa fotografijama i kratkim receptima — 28. novembar 2026.

- Sekcija `#kuvar-panoramice` na `/ishrana/` ima centriran nadnaslov, naslov „Kuvar Panoramice” i kratak uvod. Ispod su tačno tri kartice: proja sa sirom, šarena čorba od povrća i voćni kolač sa jabukama.
- Svaka kartica prikazuje fotografiju jela, naziv, kratak opis, sastojke sa količinama i sažetu pripremu. Recepti su porodične ideje; ne predstavljaju potvrdjene recepte kuhinje ustanove.
- Na računaru su tri kolone, na tabletu dve uz treću karticu centriranu u sledećem redu, a na telefonu jedna. Fotografije imaju odnos 3:2, smislene alt opise i odloženo učitavanje.
- Tri ilustrativne fotografije generisane su ugrađenim `image_gen` alatom i čuvaju se lokalno kao WebP u `public/images/recipes/`. Poreklo i upotrebljeni promptovi evidentirani su u `docs/ASSETS.md` i `docs/recipe-image-prompts.md`. Postojeći vizuelni sistem i produkcioni prefiks ostaju; objavljivanje nije zatraženo.

## 56. Praćenje naslova sekcije „Ritam dana” — 28. novembar 2026.

- Nadnaslov „Poznati koraci, nova iskustva” i naslov „Ritam dana” na `/jedan-dan-u-panoramici/#ritam-dana` prate skrolovanje desnog sadržaja, sa razmakom od 110 px od vrha prozora, ispod zaglavlja. Zaustavljaju se na donjoj ivici desne kolone.
- Koristi se postojeće ponašanje `stickyLead` samo za ovu sekciju stranice. Do širine 750 px nadnaslov i naslov ostaju u redovnom toku iznad sadržaja.

## 57. Slana soba prema izvornom sajtu — 28. novembar 2026.

- Stranica `/slana-soba/` popunjava se prilagodjenim tekstovima i sa svih šest fotografija sa [postojeće stranice Slana soba](https://www.panoramica.rs/slana-soba/), prema korisnikovom zahtevu. Kratak generički prikaz zamenjuju predstavljanje sobe, ambijent i oprema, igra i druženje, organizacija boravka, galerija i četiri pitanja roditelja.
- Koriste se izvorni datum otvaranja, zidovi od kamene soli, halogenerator, osvetljenje i dečji motivi, igračke, pratnja vaspitača i potpisana saglasnost roditelja. Aktuelni raspored i trajanje potvrdjuje tim; arhivske satnice i ciklusi nisu predstavljeni kao važeći. U skladu sa odeljkom 40 ne prenose se zdravstvena obećanja ili izvorna uputstva o unosu vode.
- Fotografije su lokalni optimizovani WebP materijali, sa poreklom u `docs/ASSETS.md`. Galerija omogućava uvećavanje, kružno listanje dugmadima i strelicama, zatvaranje tasterom Escape i povratak fokusa. Čuvaju se cele fotografije, bez odsecanja portretnih kadrova u galeriji.
- Ostaju zajednički dizajn, Fredoka, srpska latinica sa „dj”, navigacija, završni CTA, postojeći režim kontakta, statički izvoz i produkcioni prefiks. Stranica biblioteke i arhivska novost o slanoj sobi ostaju dostupne. Objavljivanje i CMS povezivanje nisu deo ove izmene.

## 58. Objedinjeni Kutak za roditelje — 28. novembar 2026.

- Tri stranice iz roditeljskog podmenija objedinjuju se u jednu `/kutak-za-roditelje/`, sa naslovom **Kutak za roditelje**. Redosled glavnih sekcija je: **Adaptacija deteta**, **Saradnja i podrška roditeljima**, **Edukacija za roditelje**.
- Zadržavaju se najvažnije informacije: individualno dogovaranje adaptacije, tri koraka i pet čestih pitanja; svakodnevna razmena, individualni razgovori, savetovalište, radionice/predavanja i zajedničke aktivnosti; postojeći povezani tekstovi za roditelje, teme za stručni razgovor i lista pitanja za prvi susret za preuzimanje.
- Tri prethodne rute `/kutak-za-roditelje/adaptacija-deteta/`, `/kutak-za-roditelje/saradnja-i-podrska/` i `/kutak-za-roditelje/edukativni-kutak/` uklanjaju se iz aplikacije i statičkog izvoza. Njihove stavke menija i footera zamenjuje link na objedinjeni Kutak; Upis ostaje poslednja podstavka. Link o adaptaciji sa Upisa vodi na novu sekciju `#adaptacija-deteta`.
- Zadržani su zajednički dizajn, fotografije iz lokalne arhive, Fredoka, srpska latinica sa „dj”, FAQ sa radom tastaturom, završni CTA, statički izvoz, produkcioni prefiks i postojeći režim kontakta. CMS povezivanje i objavljivanje nisu deo izmene.
- Po naknadnoj korisnikovoj korekciji, levi sadržaj sve tri sekcije (nadnaslov, naslov i fotografija kada postoji) prati desnu kolonu pri skrolovanju, sa razmakom od 110 px ispod vrha prozora, i zaustavlja se na kraju svoje sekcije. Koristi se zajednički `stickyLead`; do širine 750 px sadržaj ostaje u redovnom toku iznad teksta.

## 59. Sanity CMS povezivanje — 28. novembar 2026.

- Po korisnikovom nalogu povezan je projekat `l5bwhvuy`, dataset `production`. Zaseban Studio u `studio/` sadrži fotografije, novosti/blog, zaposlene i jedan zajednički nedeljni jelovnik. Ovo sprovodi prošireni CMS obim iz odeljka 32.
- Fotografije nose objekat, kategoriju, redosled, izbor za početnu i CLIL/Eko oznake; iste zapise koriste sve odgovarajuće galerije. Objave koriste Portable Text, generisane linkove na podnaslove i SEO podatke. Zaposleni se grupišu po postojećim profesijama. Jelovnik je jedna tabela za oba objekta, bez automatskog zakazivanja i arhive.
- Javne stranice čitaju samo objavljene dokumente. Dataset je pri povezivanju bio prazan. Početni unos uneo je 16 fotografija, tri teksta, 11 probnih članova tima i jedan jelovnik kao 31 nacrt, bez javnog objavljivanja tih materijala. Konačna imena, tekstovi, raspodela fotografija i jelovnik proveravaju se pre Publish.
- Serverski Next.js build je pripremljen za Vercel ili kompatibilan Node.js hosting, sa osvežavanjem podataka na 60 sekundi i opcionim potpisanim webhookom. Nove adrese članaka rade bez novog builda. GitHub Pages ostaje odvojeni prezentacioni prikaz lokalnih podataka; uspešno prazan CMS se ne popunjava probnim sadržajem.
- Prošli su lint, CMS testovi, oba Next.js builda, Studio provera tipova i build, kao i mobilni/desktop prikaz. Test preko stvarnog API-ja potvrdio je novu adresu objave, tekst, slike, zajedničke galerije, izmenu preko webhooka i 404 posle brisanja. Dva privremena tehnička zapisa su uklonjena.
- Hosting sajta ostaje otvoren izbor izmedju Loopije i Vercela; za Loopiju se proverava konkretna Node.js podrška. Nisu menjani domen, DNS, postojeći sajt ili e-mail. Kontakt i upis forme zadržavaju prethodni režim. `noindex` ostaje do odobrenja javnog lansiranja.
- Konfiguracija i uputstvo su u `docs/SANITY.md`; primer promenljivih je `.env.example`. Prijava je lična, javno čitanje ne koristi token, a pristupni podaci se ne upisuju u repozitorijum.

## 60. Ulaz u Studio sa adrese sajta — 28. novembar 2026.

- Na korisnikov predlog `/studio` postaje jednostavan ulaz za urednika. U serverskoj Next.js/Vercel verziji preusmerava na postojeći `https://panoramica-l5bwhvuy.sanity.studio`, uz očuvanje unutrašnje putanje i query parametara.
- Posle povezivanja domena ulaz je `https://www.panoramica.rs/studio`. Posle preusmeravanja adresna traka prikazuje Sanity adresu. Postojeća šema, dataset, prijava i odvojeni Studio ostaju isti.
- Preusmeravanje se ne dodaje statičkom GitHub Pages izvozu, koji koristi direktan Studio link.

## 61. Dizajnersko prilagodjavanje Studija — 28. novembar 2026.

- Na korisnikov zahtev lokalni Sanity Studio vizuelno prati sajt: Panoramica logo, Fredoka, krem površine, tirkizna tema, topli akcenti i zaobljenja. Prilagodjavanje koristi Sanity komponente i podržanu temu, uz očuvanje standardne prijave, pretrage i objavljivanja.
- Nova početna strana ima četiri celine: Fotografije, Novosti i priče, Naš tim i Nedeljni jelovnik. Prečice otvaraju dodavanje sadržaja ili postojeće zapise. Jelovnik i dalje koristi jedinstveni dokument `weekly-menu`.
- Urednik dobija kratko uputstvo uz svaku formu, smislene grupe polja, objašnjenja uz unos i pomoć za nacrte, Publish, povlačenje i tematske galerije. Dokumenti zadržavaju iste tipove, nazive polja i podatke; migracija i novo objavljivanje sadržaja nisu potrebni.
- Fotografije i zaposleni se početno prikazuju po redosledu, novosti od najnovijih. Pregledi zapisa koriste čitljive nazive objekata i datume. Datumi ne uvode automatsko zakazivanje.
- Prošli su Studio provera tipova i build, lint i build javnog sajta. Izolovan pregled stvarnih komponenti početne na 360, 390, 768, 1024 i 1440 px potvrdio je učitavanje fontova, odsustvo horizontalnog prelivanja i otvaranje pomoći tastaturom. Prijavljeni rad formi i stvarna navigacija nisu provereni: CLI trenutno nema auth token. Novi izgled nije objavljen na postojeću Studio adresu; sadržaj dataseta nije menjan.

## 62. Objavljivanje prilagodjenog Studija — 28. novembar 2026.

- Nakon korisnikovog prikaza stare verzije objavljen je pripremljeni novi dizajn u postojeću aplikaciju `xhgp5u7a1iopoitur3rio8jb`. Sanity CLI potvrdio je objavu šeme i uspešan deploy na `https://panoramica-l5bwhvuy.sanity.studio/`.
- Novi početni ekran dostupan je na `/pocetna`; stari link `/structure` i dalje otvara alat za sadržaj. Ista Studio aplikacija ostaje povezana sa Sanity Dashboard-om. Već otvoren prikaz po potrebi osvežiti.
- Javna provera potvrdila je HTTP 200 za obe putanje, logo i Fredoka font. JavaScript fajl sa novim komponentama, logo i font poklapaju se sa lokalnim buildom. Ova provera ne predstavlja potvrdu svih prijavljenih uredničkih tokova.
- Objava ažurira Studio i šemu; postojeći dokumenti i nacrti nisu menjani niti objavljivani.

## 63. Panoramica kuvar u CMS-u — 28. novembar 2026.

- Na korisnikov zahtev dodaje se peta CMS celina **Panoramica kuvar**, u alatu Sadržaj i na početnoj Studija, sa prečicama **Dodaj jelo** i **Sva jela**. Svako jelo je zaseban `recipe` dokument sa Sanity-generisanim ID-jem.
- Urednik može dodati i izmeniti naziv, kratak opis, fotografiju i alt opis, sastojke sa količinama, kratku pripremu i redosled. Obavezna polja imaju validaciju i kratka uputstva. Ostaju standardni nacrti, Publish, Unpublish i Delete.
- `/ishrana/#kuvar-panoramice` u serverskoj verziji čita samo objavljene recepte, po redosledu i nazivu, uz osvežavanje na 60 sekundi i podršku postojećeg potpisanog webhooka. Prazan CMS i greška imaju zasebne poruke. Statički pregled zadržava lokalne primere. Broj kartica više nije ograničen na tri, što zamenjuje ograničenje iz odeljka 55; postojeći izgled i odnos fotografija 3:2 ostaju.
- Postojeća tri recepta i fotografije izdvojeni su u zajedničke lokalne podatke. Uvoz recepata pravi isključivo nacrte i preskače postojeće zapise po `sourceKey`, bez prepisivanja uredničkih izmena. Oni ostaju porodične ideje, bez tvrdnje da su potvrdjeni recepti kuhinje ustanove.
- Nova celina i šema objavljene su u postojećem Studiju `https://panoramica-l5bwhvuy.sanity.studio/`. Stvarni API potvrdio je tri potpuna nacrta recepata, njihove WebP fotografije i redosled 10/20/30; zbirno postoji 34 nacrta. Ponovni uvoz preskočio je sva tri recepta. Nijedan recept nije javno objavljen.
- Prošli su lint, sedam CMS testova, statički i serverski Next.js build, Studio provera tipova i build. Izolovan prikaz početne Studija i statički kuvar provereni su na 360, 390, 768, 1024 i 1440 px, bez prelivanja i JavaScript grešaka; tablet raspored dodatno proverava četiri i pet jela. Objavljeni Studio bundle poklapa se sa lokalnim buildom. Javni sajt nije ponovo objavljivan.

## 64. Video u predstavljanju vrtića na početnoj — 2. decembar 2026.

- U sekciji „Veliki svet počinje malim koracima” fotografija se zamenjuje postojećim `panoramica-hero-hq.webm` snimkom. Zaobljeni krem okvir, nagib, ukrasi, tekst i raspored sekcije ostaju.
- Video se prikazuje bez tamnog preliva, uz tihu petlju, pauzu i uključivanje zvuka. Koristi postojeći poster, podršku za smanjeno kretanje i pauziranje van vidljivog dela stranice. Kontrole svakog prikaza povezane su sa sopstvenim videom.
- Hero zadržava postojeći video i izgled. Objava sajta nije zatražena.

## 65. Originalni video sa starog sajta u Hero sekciji — 2. decembar 2026.

- Hero koristi originalni [Panoramica promo video](https://www.youtube.com/watch?v=ZGUOZCijO4E), koji je povezan i sa starim sajtom. Ova novija odluka zamenjuje prethodni izbor Hero snimka; zaseban video u predstavljanju vrtića iz odeljka 64 ostaje.
- Ceo snimak od približno 113 sekundi sa originalnim zvukom čuva se lokalno u optimizovanom MP4 formatu: 1080p za veće ekrane i 720p do širine 750 px. Mobilni prikaz učitava samo manju verziju; ako ona ne uspe, pokušava 1080p.
- Poster je kadar iz istog originalnog videa. Ostaju postojeći tekst, dugmad, tamni preliv, boje i raspored, bez tekstualne senke.
- Ostaju početno isključen zvuk, petlja, inline reprodukcija na telefonu, pauza i nastavak, pauziranje van ekrana, podrška za smanjeno kretanje i rezervna slika pri grešci. Produkcioni prefiks važi za sve nove materijale. Objava sajta nije zatražena.

## 66. Uvod u vaspitno-obrazovni rad — 2. decembar 2026.

- U sekciji `/#programi` prethodni naslov i kratak uvod zamenjuju se naslovom **Predškolski program „Godine uzleta“**, podnaslovom **Vaspitno-obrazovni rad – učimo kroz igru i istraživanje** i oba pasusa sa korisnikove slike, o projektnom pristupu, igri, istraživanju i saradnji sa porodicom i lokalnom zajednicom.
- Ispod opisa je poruka „Saznajte više o Osnovama programa „Godine uzleta“.” i aktivan link **UNICEF – Godine uzleta** ka `https://www.unicef.org/serbia/godine-uzleta`, koji se otvara u novoj kartici.
- Četiri postojeće kartice programa ostaju ispod novog uvoda. Prikaz koristi postojeći font, boje i kontejner, sa čitljivom širinom pasusa i razmacima prilagodjenim telefonu. Objava sajta nije zatražena.

## 67. CLIL tekstovi prema dostavljenim slikama — 2. decembar 2026.

- Korisnikov tekst sa dve slike smisleno se prilagodjava stranici `/clil/`: značenje metode, razlozi za primenu, praktično učenje i postepeno usvajanje engleskog kao drugog jezika. Zadržavaju se postojeći vizuelni sistem, primeri aktivnosti, galerija i završni CTA.
- Sada dostavljeni materijal odredjuje fokus CLIL rada na **uzrast 4–6 godina**. Taj podatak prikazuje se u uvodu i pitanjima CLIL stranice i zajedničkoj kartici na početnoj, stranici o vrtiću i sva četiri programa. Ovo zamenjuje ranije otvorenu potvrdu uzrasta iz odeljaka 7.2, 28 i 30.
- Objašnjenje povezuje jezik sa sadržajem, mišljenjem i praktičnim iskustvom. Pesmice, bajke, crtanje, stvaranje, jednostavni eksperimenti i svakodnevne situacije daju smisao novim rečima; razumevanje se razvija kroz njihovu primenu u novom kontekstu. Aktivnosti se vode na engleskom, uz slike, gestove, primere i podršku obučenog nastavnika.
- Posebna sekcija objašnjava spontanu komunikaciju na drugom jeziku. Pitanja roditelja obuhvataju prethodno znanje, uzrast, upotrebu engleskog, napredak i podršku kod kuće. Kratke rečenice posle višegodišnjeg rada predstavljene su kao cilj uz individualni tempo, kontinuitet i redovno pohadjanje. Ne prenose se tvrdnja da je CLIL jedina uspešna metoda ni obećanje jednakog rezultata za svako dete posle tri godine.
- Menja se samo lokalni sadržaj sajta; objavljivanje nije zatraženo.

## 68. English Club kao CLIL partner — 2. decembar 2026.

- Na korisnikov zahtev na kraju `/clil/`, posle pitanja roditelja i pre zajedničkog završnog CTA, dodaje se sekcija **Naš partner — English Club** (`#partner`).
- Sa [dostavljene stranice o partneru](https://englishclub.rs/ko-smo-mi/) preuzeti su zvanični logo i sažetak o učenju i edukaciji na engleskom, kombinovanju CLIL-a i Storytelling-a i aktivnom, kreativnom i logičkom razmišljanju dece. Tekst je prilagodjen, bez izvornih tvrdnji o jedinstvenosti škole ili garantovanom nivou znanja.
- Originalni PNG logo čuva se lokalno u izvornim bojama, proporcijama i veličini 240 × 89 px. Prikazuje se na beloj podlozi; na telefonu stoji iznad teksta. Link „Upoznajte English Club” aktivno otvara čistu izvornu adresu u novoj kartici, bez dodatih parametara iz poslatog URL-a.
- Zadržani su Fredoka, postojeća paleta, tekstualni stil linka i produkcioni prefiks. Objavljivanje nije zatraženo.

## 67. Tekst pripremnog predškolskog programa — 2. decembar 2026.

- Na `/programi/spremni-za-novi-svet/` blok „O programu” dobija naslov **Pripremni predškolski program** i sva tri pasusa sa korisnikove slike: priprema kao kontinuiran proces u skladu sa Osnovama programa „Godine uzleta“, celovit razvoj i individualnost deteta, kao i motivacija za učenje kroz igru, istraživanje i neposredno iskustvo.
- Tekst zamenjuje prethodni opis u postojećem bloku, uz istu ilustraciju, uzrast, font, boje i responzivni raspored. Uvod, ciljevi, aktivnosti, saradnja sa porodicom i ostale sekcije ostaju u postojećoj strukturi. Objava sajta nije zatražena.

## 68. Redovne i dodatne aktivnosti — 2. decembar 2026.

- Na `/dodatne-aktivnosti/` uvodi se podela prema trećoj korisnikovoj slici. **Redovne aktivnosti**, ovim redom: radionice engleskog po CLIL metodi, ritmika, muzičke radionice, korektivna gimnastika i radionice za podsticanje emocionalnog razvoja. **Dodatne aktivnosti**, sa nadnaslovom „Izborni programi i aktivnosti”: likovna radionica „Veseli prstići”, Sportić i folklor.
- Preneti su svi pasusi sa prve dve slike za šest opisanih aktivnosti, uključujući učestalost radionica i rad pedagoga. Postojeći opis ritmike je sačuvan, a engleski predstavljen kroz CLIL sa linkom na detaljnu stranicu. Muzičke radionice zamenjuju „U svetu pesama”; prethodni zasebni „Muzikanti” i „Ples” više se ne prikazuju kao dodatni izbori.
- Preostali postojeći sadržaji (noćenja, izleti, kulturne posete, Montessori program, ekološke aktivnosti i interaktivna soba) sačuvani su ispod nove podele u celini „Druženja i istraživanje”. Njihovi fragmenti ostaju dostupni. Ovo zamenjuje raniju jedinstvenu listu iz odeljka 51.
- Grupe imaju naslove drugog nivoa, a aktivnosti trećeg. Sačuvani su postojeći prikaz sa fotografijama gde su dostupne, Fredoka, boje, srpska latinica sa „dj”, FAQ, zajednički CTA i produkcioni prefiks. Objava sajta nije zatražena.

## Naša mala biblioteka — 2. decembar 2026.

- Kartica biblioteke u zajedničkoj sekciji posebnosti koristi sažetak dostavljenog teksta: biblioteke u oba objekta, samostalni izbor i pozajmljivanje za čitanje kod kuće, darivanje i čuvanje knjiga. Izmena se odražava na početnoj, stranici o vrtiću i svim programima.
- `/nas-svet/biblioteka/` dobija naslov **Naša mala biblioteka raste zajedno sa našom decom**, svih pet pasusa iz korisnikovog priloga i istaknutu završnu poruku. Kartice aktivnosti i odgovori roditeljima uskladjuju se sa tim tekstom, uključujući novu namenu starih i oštećenih knjiga.
- Obe dostavljene fotografije polica čuvaju se lokalno kao optimizovani WebP. Prva zamenjuje prethodnu ilustrativnu fotografiju u kartici i uvodnom bloku; galerija prikazuje obe cele portretne fotografije, sa uvećavanjem, listanjem i radom tastaturom. Fotografijama se ne dodeljuju pojedinačni objekti bez potvrde.
- Ostaju Fredoka, postojeća paleta, latinica sa „dj”, zajednički završni CTA, statički izvoz i produkcioni prefiks. Objava sajta nije zatražena.

## 68. Nova montaža videa u predstavljanju vrtića — 2. decembar 2026.

- Po korisnikovom zahtevu, iz dva dostavljena WhatsApp originala napravljena je nova montaža za sekciju „Veliki svet počinje malim koracima”. Šest izabranih kadrova prikazuje ulazni prostor, sobe za igru i istraživanje, kreativne kutke i trpezariju.
- Nova petlja traje 15,3 sekunde, sa prelazima od 0,3 sekunde i povratkom na početni kadar. Kadar 576 × 640 koristi punu širinu izvornih uspravnih snimaka 576 × 1024, bez prethodnog širokog izvoza i njegovog dodatnog uvećavanja u okviru. Blago su korigovani boja i oštrina; dodatni detalji i HD rezolucija nisu izmišljani.
- U toj sekciji koriste se `panoramica-about-tour.mp4` i odgovarajući novi poster. Ostaju postojeći okvir, tekst, raspored, kontrole, podrška za smanjeno kretanje i pauziranje van ekrana. Originalni zvuk drugog snimka ima blagi početak i kraj, a početno je isključen.
- Izvorni fajlovi i zasebni Hero video ostaju neizmenjeni. Montaža je ponovljiva kroz `scripts/build-about-video.mjs`. Objava sajta nije zatražena.

## 69. Saradnja sa Domom zdravlja Vizim — 2. decembar 2026.

- Na `/nas-tim/#tim-doktori` dve informativne kartice zamenjuje jedan partnerski blok: originalni Vizim logo, naziv Doma zdravlja, oba korisnikova pasusa o saradnji i direktan link ka `https://www.vizim.co.rs/`.
- Tekst navodi dolazak stručnog lica pedijatrije jednom nedeljno i redovne godišnje specijalističke preglede fizijatara i stomatologa. Dostavljeni tekst je sačuvan; naziv Vizim u prvom pasusu je takodje aktivan link.
- Logo je sa zvaničnog sajta sačuvan lokalno, uz izvorne boje, transparentnost i proporcije. Na računaru je levo od teksta, a na telefonu iznad. Oba linka otvaraju čistu adresu sajta u novoj kartici, uz pristupačan opis.
- Ostaju postojeći naslov i opis odeljka Doktori, ostale profesije, Fredoka, boje, zaobljenja i produkcioni prefiks. Objava sajta nije zatražena.

## 70. Slana soba prema dostavljenim tekstovima — 2. decembar 2026.

- Tekst sa obe korisnikove slike smisleno je rasporedjen na `/slana-soba/`: predstavljanje i datum otvaranja, objašnjenje haloterapije i potencijalnih blagodeti, ambijent i oprema, igra i druženje, organizacija boravka i pitanja roditelja. Završne poruke iz priloga izdvojene su u uvodu i tekstu.
- Novodostavljeni podaci odredjuju boravak grupe tokom **10 uzastopnih radnih dana**, sa pojedinačnim trajanjem **20–45 minuta**, u zavisnosti od uzrasta. Prikazani su u dve pregledne kartice i uskladjenom FAQ-u. Ovo zamenjuje ranije nepotvrdjene podatke o ciklusu i trajanju iz odeljka 57.
- Preneti su detalji o halogeneratoru, kontroli slanog aerosola, temperaturi i vlažnosti, osvetljenju, senzornoj igri, nadzoru vaspitača i odgovarajućoj hidrataciji. Prethodna pisana saglasnost deo je upisne dokumentacije; kod zdravstvenih tegoba navodi se i preporuka pedijatra.
- Svih šest navedenih blagodeti ostaje označeno kao potencijalno, uz kratak kontekst da su dokazi o zdravstvenim efektima ograničeni. Medicinski kontekst prati informacije koje navodi [American Lung Association](https://www.lung.org/blog/promising-placebo-salt-halotherapy); ne obećava se zdravstveni ishod. Ovo dopunjuje raniji prikaz prostora iz odeljaka 40 i 57 korisnikovim novim tekstom.
- Sačuvani su postojećih šest fotografija, galerija sa uvećavanjem, font Fredoka, paleta, latinica sa „dj”, postojeći fragmenti sekcija, navigacija i zajednički završni CTA. Dodati stilovi ograničeni su na stranicu slane sobe. Objava sajta nije zatražena.

## 71. Ispravka Sanity prijave — 2. decembar 2026.

- Korisnik je prijavio „EventSource connection failed” sa statusom 401 pri otvaranju sadržaja u objavljenom Studiju. Provereni su pristup projektu i postojeći CORS unosi; objavljeni origin već ima uključeno Allow credentials. Ovaj 401 označava odbijenu sesiju.
- Studio eksplicitno koristi `auth: { loginMethod: "token" }`, tako da API i EventSource koriste lični sesijski token urednika, bez oslanjanja na dostupnost kolačića drugih sajtova. Standardna Sanity prijava i članstvo u projektu ostaju osnova pristupa. Tajne se ne upisuju u kod.
- Izmena je objavljena u postojeću Studio aplikaciju. Prošli su Studio provera tipova, lint konfiguracije i build. Lokalni produkcioni prikaz sa stvarnim pristupom otvorio je svih pet celina i formu postojeće fotografije, sa HTTP 200 na autentifikovanim vezama i bez JavaScript/API grešaka. Bez sesije i sa nevažećom sesijom prikazuje se nova prijava.
- Objavljene putanje i resursi su dostupni, a aplikacioni bundle je identičan lokalnom buildu. Novi izolovani prozor vodi na zvaničnu Sanity prijavu koja traži token sesiju. Postojeći dokumenti nisu menjani tokom provere; javni Next.js sajt nije ponovo objavljivan. Uputstvo za osvežavanje i ponovnu prijavu dodato je u `docs/SANITY.md`.

## 71. O vrtiću, objekti i tim prema novim prilozima — 2. decembar 2026.

- Sadržaj sa četiri korisnikove slike rasporedjen je na postojeće `/o-vrticu/`, `/objekti/` i `/nas-tim/`, bez novih glavnih stranica. Tekst je jezički povezan i organizovan prema nameni svake stranice; ne prenose se uredničke napomene sa žutom pozadinom.
- „O nama” predstavlja toplo, sigurno i podsticajno okruženje za decu od 12 meseci do 7 godina, savremene pedagoške pristupe, individualne potrebe i celovit razvoj. Partnerstvo sa roditeljima povezano je sa postojećom celinom o porodici i Kutkom za roditelje.
- U `#misija-vizija-i-vrednosti` dve pregledne celine sadrže punu misiju i viziju iz priloga, svih sedam načina ostvarivanja misije i svih šest pravaca vizije. Ovo proširuje raniji sažetak iz odeljka 46. Nepotpuna završna rečenica sa slike preoblikovana je u smislenu poruku o zajednici koja uči, raste i razvija se zajedno.
- „Objekti i prostor” dobija zajednički uvod o oba objekta i njihovom sigurnom, funkcionalnom i podsticajnom okruženju. Prikazuje osam već dostupnih fotografija prostora iz stare galerije, po četiri u postojećoj raspodeli objekata, bez kuhinje ili doktorske sobe. Fotografije imaju uvećavanje, kružno listanje, Escape i povratak fokusa. Ranije uklonjena zasebna sekcija o opremljenosti se ne vraća; postojeće mape i podaci ostaju.
- „Naš tim” dobija uvod o medicinskim sestrama – vaspitačima, strukovnim i diplomiranim vaspitačima, saradnicima, rukovodiocima i pomoćnom osoblju, zajedničkom učenju i vrednostima tima. Postojeće profesije, zaposleni i Vizim partnerstvo ostaju. Najavljeni novi klipovi i fotografije čekaju dostavljanje, bez javnih praznih mesta ili najava.
- `#postani-deo-naseg-tima` koristi novi poziv za pridruživanje, stručne kompetencije, ljubav prema deci, timski duh i podršku profesionalnom razvoju. `#prijava-za-posao` sadrži obavezne ime, telefon, e-mail, stručnu spremu/zvanje, poziciju i PDF CV, kao i opciona polja za iskustvo i predstavljanje. Izbor pozicija: Medicinska sestra – vaspitač, Vaspitač, Stručni saradnik, Kuvar, Pomoćno osoblje i Ostalo.
- Formular lokalno proverava kontakt podatke, dužine unosa, PDF nastavak/tip i početni potpis dokumenta, prazan fajl i ograničenje od 5 MB. Omogućava zamenu i uklanjanje CV-ja, povezane greške i fokus na prvo neispravno polje. Bez JavaScript-a je onemogućen. Kao postojeće forme, nema konfigurisan servis za slanje: to piše pre popunjavanja, dugme glasi „Proverite prijavu”, a ispravan unos jasno kaže da prijava i CV nisu poslati. Podaci i fajl ostaju u pregledaču; zadržan je postojeći e-mail za karijeru i njegov prezentacioni režim.
- Ostaju Fredoka, paleta, stabilni fragmenti, zajednički završni CTA, srpska latinica sa „dj” i produkcioni prefiks. CMS, postojeći nacrti i objavljivanje sajta nisu menjani.

## 72. Praćenje naslova u svim podeljenim sekcijama — 2. decembar 2026.

- U svim sekcijama sa levim naslovom i desnim sadržajem levi blok prati skrolovanje, sa razmakom od 110 px od vrha prozora, i zaustavlja se na kraju pripadajuće celine. Ovo proširuje ranije pojedinačne odluke iz odeljaka 52, 56 i 58 na sve zajedničke `ContentSection` sekcije, uključujući slanu sobu, aktivnosti, roditeljske informacije i prijavu za posao.
- Isto ponašanje koriste posebni rasporedi koraka i pitanja na CLIL i Eko stranicama, objašnjenje drugog jezika, ciljevi četiri programa, poziv budućim članovima tima i praktična pitanja o dodatnim aktivnostima. Nadnaslov i prateći sadržaj leve kolone ostaju povezani sa naslovom.
- Koristi se zajednički CSS sa izvornim `position: sticky`, bez dodatnih skripti ili odloženog pomeranja. Na jednokolonskom prikazu naslov ostaje u redovnom toku: do 750 px za zajedničke sekcije, odnosno do 850 px za korake i FAQ na stranicama CLIL i Eko-škole.

## 73. Navigacija vaspitno-obrazovnog rada — 3. decembar 2026.

- Glavni meni na računaru i telefonu ima redosled: **O vrtiću, Vaspitno-obrazovni rad, Više od vrtića, Život u vrtiću, Kutak za roditelje, Kontakt**. Ostale stavke zadržavaju svoj redosled.
- „Vaspitno-obrazovni rad” postaje podmeni sa tačno tri stavke: **Vaspitno-obrazovni rad** (prva, vodi na postojeće `/#programi`), **Dodatne aktivnosti** i **Projekti i dogadjaji**. Postojeći uvod i četiri programa ostaju sačuvani.
- Dve premeštene stranice nalaze se na `/vaspitno-obrazovni-rad/dodatne-aktivnosti/` i `/vaspitno-obrazovni-rad/projekti-i-dogadjaji/`. Njihov sadržaj i fragmenti sekcija ostaju; uvod i putanja stranice sada ih povezuju sa vaspitno-obrazovnim radom.
- Iz „Više od vrtića” uklanjaju se samo ove dve stavke. Eko-škola, CLIL, slana soba i biblioteka ostaju na postojećim adresama. Footer i zajedničke kartice koriste novu strukturu i direktne nove linkove.
- Stare adrese dobijaju trajno HTTP 308 preusmeravanje u serverskoj verziji. Statički pregled koristi preusmeravanje u pregledaču sa očuvanim query parametrima, fragmentom i prefiksom `/vrtic_panoramica`, uz rezervni tekstualni link. Objavljivanje sajta nije zatraženo.

## 74. Adrese svih stranica prema sadašnjem meniju — 3. decembar 2026.

- Sve javne stranice rasporedjene su ispod odgovarajućih kategorija: `/o-vrticu/`, `/vaspitno-obrazovni-rad/`, `/vise-od-vrtica/`, `/zivot-u-vrticu/` i `/kutak-za-roditelje/`. Potpuna mapa stranica, programa, objava i preusmeravanja je u `docs/ROUTES.md`; zajedničke putanje su u `lib/site-routes.ts`.
- Kontakt ostaje `/kontakt/`, Kutak za roditelje zadržava sopstvenu korensku stranicu, a prva podstavka vaspitno-obrazovnog rada ostaje `/#programi`. „Postani deo tima” zadržava fragment postojeće stranice tima. Ne dodaju se prazne pregledne stranice kategorija.
- Ažurirani su navigacija, footer, sve kartice i tekstualni linkovi, URL obrasci pojedinačnih programa i objava, postojeći canonical objave, putanje stranica i CMS verifikaciona skripta. Sekcije, tekstovi, fotografije, obrasci i njihov režim rada ostaju sačuvani.
- Stare javne adrese vode direktno na odgovarajuće nove, uz HTTP 308 u serverskoj verziji i preusmeravanje u pregledaču u statičkom izvozu. Query parametri, fragmenti i produkcioni prefiks su sačuvani. Webhook i deljeni cache tag ostaju isti; CMS dokumenti nisu menjani. Objava sajta nije zatražena.

## 75. Odvojeni linkovi za redovne i dodatne aktivnosti — 5. decembar 2026.

- U podmeniju „Vaspitno-obrazovni rad” dodaje se „Redovne aktivnosti” neposredno iznad „Dodatne aktivnosti”. Redosled je: Vaspitno-obrazovni rad, Redovne aktivnosti, Dodatne aktivnosti, Projekti i dogadjaji. Ovo dopunjuje podmeni iz odeljka 73.
- „Redovne aktivnosti” vodi na početak postojeće `/vaspitno-obrazovni-rad/dodatne-aktivnosti/`, gde je ranije vodila stavka „Dodatne aktivnosti”. „Dodatne aktivnosti” sada vodi na sekciju `#dodatne-izborne-aktivnosti` iste stranice.
- Zajednički podaci navigacije primenjuju izmenu na meni računara, telefona i footer, uz postojeće zatvaranje menija, ponovno pozicioniranje i produkcioni prefiks.

## 76. Korekcija dodatnih aktivnosti — 5. decembar 2026.

- Sa `/vaspitno-obrazovni-rad/dodatne-aktivnosti/` uklanja se cela celina Montessori programa, a folklor se zamenjuje aktivnošću **Hor Panoramica**, sa odgovarajućim opisom zajedničkog pevanja. Ovo menja prethodni spisak iz odeljka 68.
- Medju izborne aktivnosti dodaje se **Vikend kampovi za decu**, posle Hora Panoramica, uz kratak opis, postojeću ilustrativnu fotografiju kampovanja i link ka kontaktu. Termini, lokacije, uzrast, učestalost i cene ne izmišljaju se. Ovim se dopunjuje odluka iz odeljka 53: kampovi su sekcija ove stranice, bez vraćanja zasebne stare rute ili kartice na početnoj.
- Uvod izborne grupe, metapodaci i praktično pitanje o pripremi uskladjeni su sa novim sadržajem. Redovne aktivnosti, ostala druženja, postojeći dizajn i link menija na `#dodatne-izborne-aktivnosti` ostaju. Objava sajta nije zatražena.
## 77. Projekti i zasebna humanitarna stranica — 5. decembar 2026.

- Na `/vaspitno-obrazovni-rad/projekti-i-dogadjaji/` dodata je sekcija **Projekti** (`#projekti`) neposredno iznad postojećih **Priredbi i manifestacija**. Kratak opšti uvod prati projektni pristup iz odeljka 66; konkretne tekstove naknadno dostavlja klijentkinja. Ne izmišljaju se nazivi, datumi ili rezultati projekata.
- Cela humanitarna celina premeštena je na `/vise-od-vrtica/humanitarne-akcije/`. Nova stavka **Humanitarne akcije** poslednja je u podmeniju **Više od vrtića**, na računaru i telefonu i u footer-u. Metapodaci i zajednička kartica projekata uskladjeni su sa novom podelom.
- Sačuvani su postojeći tekstovi i originalni logotipi organizacija **SOS Dečija sela Srbija**, **Čep za hendikep** i **Budi human**. Dodat je **NURDOR**, sa kratkim opisom njegove podrške deci i porodicama i originalnim transparentnim PNG logotipom sa zvaničnog sajta. Konkretne akcije, termini i iznosi nisu dodavani.
- `/humanitarne-akcije/` preusmerava na novu stranicu. Stari fragment `#humanitarne-akcije` na projektima takodje vodi na novu humanitarnu stranicu u pregledaču, uz očuvane query parametre, fragment i produkcioni prefiks. Ostaju postojeći dizajn, lepljivi naslov humanitarne sekcije i zajednički CTA. Objavljivanje nije zatraženo.

## 78. Naši saradnici na početnoj — 5. decembar 2026.

- Neposredno iznad završnog kontakt bloka početne dodaje se sekcija **Naši saradnici** (`#saradnici`). Prema dostavljenoj slici i referenci `https://bytech-test.webflow.io/`, logotipi su u jednoj širokoj svetloj traci sa neprekidnim horizontalnim kretanjem, u okviru postojećeg kontejnera i vizuelnog sistema.
- Prikazuje se svih osam saradnika: **Fiskulturko**, **Muzički saradnik**, **English Club**, **Malo pozorište „Duško Radović“**, **Eco-Schools**, **Kućica sreće**, **Saradnik za ritmiku** i **Vizim**. Za muzičkog saradnika i ritmiku trenutno stoje tekstualni nazivi; stvarne nazive i logotipe korisnik dostavlja kasnije.
- Koriste se dva dostavljena logotipa Fiskulturka i Kućice sreće, originalni logo pozorišta sa njegovog sajta i postojeći lokalni logotipi English Club-a, Eco-Schools-a i Vizima. Proporcije i izvorne boje se čuvaju. Podaci i odredišta su objedinjeni u `app/data/partners.ts`.
- English Club, pozorište, Eco-Schools i Vizim otvaraju svoje zvanične sajtove u novoj kartici. Ovo je izričito odobrenje za aktivne linkove ove sekcije. Po naknadnom odgovoru **„za sad nigde“**, Fiskulturko i Kućica sreće ostaju bez linka; ne pretpostavljaju se odredišta ostalih nedostavljenih saradnika.
- Po naknadnoj korisnikovoj korekciji traka nema dugme za pauziranje. Kretanje se zaustavlja pri pokazivanju i fokusu linkova. Tastatura omogućava pristup svim izvornim linkovima, a ponovljena grupa nije deo redosleda tabulatora ili čitača ekrana. Uz smanjeno kretanje lista je mirna i ručno se pomera horizontalno. Produkcioni prefiks važi za sve lokalne slike. Objavljivanje sajta nije zatraženo.
- Po sledećoj vizuelnoj korekciji horizontalni scrollbar ostaje skriven u svim stanjima, uključujući fokus linka i smanjeno kretanje. Ručno pomeranje i dovodjenje linkova u vidljivi deo tastaturom ostaju dostupni.

## 78. Obavezan dolazak deteta prilikom obilaska — 5. decembar 2026.

- Na `/kutak-za-roditelje/upis/`, u sekciji **Uslovi i procedura upisa**, korak **Upoznavanje i poseta** dopunjen je informacijom da su prilikom obilaska vrtića obavezni dolazak deteta i upoznavanje sa njim.

## 78. Ispravka uzrasta i opisa objekata — 5. decembar 2026.

- Na `/o-vrticu/objekti-i-prostor/` Panoramica je za decu od **12 meseci do 3 godine**, a Panoramica Junior za decu od **3 do 7 godina**. Ovo zamenjuje raniju demo raspodelu uzrasta iz odeljka 26.
- Medjusobno su zamenjeni kompletni opisni blokovi oba objekta: nadnaslovi, naslovi, pasusi i sve tri aktivnosti sa pratećim tekstovima. Nazivi objekata unutar pasusa uskladjeni su sa novom raspodelom.
- Trenutne fotografije i njihova raspodela ostaju do dostavljanja novih. Postojeće mape, adrese, fragmenti i dizajn ostaju sačuvani. Objavljivanje nije zatraženo.

## 79. Ispravka e-mail adrese za konkurs — 5. decembar 2026.

- Na `/o-vrticu/nas-tim/#prijava-za-posao` adresa za prijave i CV zamenjena je adresom **nevena.dinic@panoramica.rs**, koju je korisnik dostavio. Ovo zamenjuje raniju adresu za karijeru iz odeljka 45.
- Prikaz adrese i pripadajuća `mailto:` vrednost koriste isti podatak. Postojeći prezentacioni režim linka i lokalna provera formulara ostaju. Objava sajta nije zatražena.

## 80. Naziv zajedničke kartice aktivnosti — 5. decembar 2026.

- U zajedničkoj sekciji `ExperienceFeatures`, na svim stranicama na kojima se pojavljuje, kartica **Dodatne aktivnosti** menja naziv u **Aktivnosti**. To obuhvata početnu, stranicu O nama i sve četiri stranice programa.
- Kartica vodi na vrh `/vaspitno-obrazovni-rad/dodatne-aktivnosti/`, bez fragmenta, gde se nalaze i redovne i dodatne aktivnosti. Pristupačan naziv linka prati novi naslov kartice.

## 81. Zajednička stranica Aktivnosti i nova adresa — 5. decembar 2026.

- Stranica dobija naziv **Aktivnosti** i putanju `/vaspitno-obrazovni-rad/aktivnosti/`. Putanja stranice (breadcrumb), naslov kartice pregledača i svi linkovi koriste novi naziv i novu adresu.
- **Redovne aktivnosti** (`#redovne-aktivnosti`) i **Dodatne aktivnosti** (`#dodatne-izborne-aktivnosti`) ostaju sekcije zajedničke stranice. Stavke menija i footera vode na odgovarajuće sekcije; zajednička kartica Aktivnosti na svim stranicama vodi na vrh.
- Obe prethodne adrese, `/dodatne-aktivnosti/` i `/vaspitno-obrazovni-rad/dodatne-aktivnosti/`, preusmeravaju direktno na novu, uz očuvane query parametre i fragmente. Statički izvoz zadržava produkcioni prefiks i rezervni link.

## 82. Novi uvodni tekst početne — 8. decembar 2026.

- Uvodni tekst hero sekcije početne glasi **„Mesto gde mali koraci postaju velika otkrića, a svaki dan nova prilika za rast i razvoj.”** Ovo zamenjuje uvodni tekst iz odeljka 37.

## 83. Pojednostavljena Eko-škola — 8. decembar 2026.

- Prema korisnikovoj slici, sa `/vise-od-vrtica/eko-skola/` uklanjaju se četiri postojeće celine: koraci „Velika briga o svetu počinje malim korakom”, mreža šest koristi, primeri „Priroda je puna tema za igru” i pitanja „Mala pitanja, važni odgovori”. Ovo zamenjuje odgovarajuće delove odeljka 31.
- Dodaju se **Zelena patrola** (`#zelena-patrola`) i nova tekstualna celina **Dok čuvamo prirodu, rastemo i mi** (zadržava `#benefiti`). Korisnik je odobrio pripremu tekstova u tonu sajta. Prva opisuje male postupke brige o prirodi, a druga radoznalost, odgovornost, saradnju i povezivanje sa porodicom, bez vraćanja uklonjenih kartica.
- Obe celine koriste zajednički `ContentSection`: naslov levo prati skrolovanje na većim ekranima, a na telefonu stoji iznad teksta. Ostaju postojeći uvod, predstavljanje programa, originalni logo, PDF sertifikat, tematska galerija i završni CTA. Metapodaci prate novi sadržaj. Ne dodaju se nepotvrdjeni projekti, datumi ili rezultati akcija; CMS i objavljivanje sajta nisu predmet izmene.

## 84. Zasebna stranica vaspitno-obrazovnog rada — 8. decembar 2026.

- Uvodna celina **Predškolski program „Godine uzleta“** premeštena je sa početne na `/vaspitno-obrazovni-rad/`. Nova stranica prikazuje postojeći nadnaslov, naslov, podnaslov, oba pasusa i aktivan UNICEF link, prema korisnikovoj trećoj slici, bez kartica ispod teksta.
- Po korisnikovoj dodatnoj potvrdi, sa početne se uklanja cela sekcija, uključujući sve četiri kartice programa po uzrastu. Hero link „Upoznajte naš svet” i povratni link sa pojedinačnih programa sada vode na novu stranicu. Postojeće pojedinačne stranice programa i njihove kartice „Drugi programi” ostaju dostupne.
- Prva podstavka **Vaspitno-obrazovni rad** u meniju računara, telefona i footer-u vodi na novu stranicu. Putanje stranica aktivnosti, projekata i programa i tekstualni linkovi o vaspitno-obrazovnom radu koriste isto novo odredište. Ovo zamenjuje raniju odluku o odredištu prve podstavke iz odeljaka 73 i 74.
- Sačuvani su font, boje, raspored teksta, zajedničko zaglavlje, završni CTA i footer. Nova stranica ima sopstvene metapodatke i jedan glavni naslov; podržan je produkcioni prefiks. Objavljivanje sajta nije zatraženo.

## 85. Galerija u glavnom meniju — 8. decembar 2026.

- Stavka **Foto i video galerija** uklonjena je iz podmenija **Život u vrtiću**. U glavnom meniju, neposredno pre **Kutka za roditelje**, nalazi se direktan link **Galerija**, na računaru i telefonu.
- Link zadržava postojeće odredište `/zivot-u-vrticu/galerija/`, zatvara mobilni meni nakon izbora i označava aktuelnu stranicu. Link u footer-u ostaje dostupan pod nazivom Galerija. Sadržaj i adresa galerije ostaju isti.
- Zbog dodatne glavne stavke zaglavlje prelazi na sklopivi meni ispod 1280 px, kako bi svi linkovi i dugme ostali unutar kontejnera.

## 86. Uklanjanje kontakt bloka ispod jelovnika — 8. decembar 2026.

- Sa `/zivot-u-vrticu/ishrana/` uklanja se ceo blok **Imate pitanje o ishrani svog deteta?**, sa pratećim tekstom o alergijama i posebnoj ishrani i linkom **Javite nam se**, prema korisnikovoj slici.

## 87. Uklanjanje objekata i novosti sa početne — 8. decembar 2026.

- Sa početne se uklanjaju cele sekcije **Dva prostora. Ista ljubav, ista pažnja.** (`#objekti`) i **Priče koje vredi podeliti.** (`#novosti`), sa nadnaslovima, karticama i pripadajućim linkovima, prema korisnikovim slikama. Ovo zamenjuje zahteve za ove prikaze iz odeljaka 6.2 i 6.5.
- Početna više ne učitava novosti. Stranice **Objekti i prostor** i **Aktuelnosti iz vrtića**, njihove objave i linkovi u navigaciji i footer-u ostaju dostupni.

## 88. Korekcije stranice Aktivnosti — 8. decembar 2026.

- Sa `/vaspitno-obrazovni-rad/aktivnosti/` uklanja se uvodni podnaslov „Uz svakodnevnu igru sa vaspitačima…”. Glavni naslov ostaje **Mala interesovanja / Veliki svet otkrića**, bez tačaka, uz postojeće podvlačenje.
- Naziv izborne aktivnosti glasi **Likovna radionica**. „Veseli prstići” uklanja se iz naslova, uvoda dodatnih aktivnosti i opisa radionice. Postojeći fragment i fotografija radionice ostaju.
- Prema trećoj slici i dodatnom korisnikovom odgovoru uklanjaju se uvodni blok **Druženja i istraživanje** i cele celine **Ekološke aktivnosti** i **Interaktivna soba**. Noćenja u vrtiću, izleti i ekskurzije i posete kulturnim ustanovama ostaju sa postojećim sadržajem i fragmentima, kao samostalne sekcije.
- Fotografija sadnje `public/images/activities/eko-sadnja.webp` premešta se iz uklonjene ekološke celine u sekciju **Zelena patrola** na `/vise-od-vrtica/eko-skola/`. Zadržava postojeći opis slike i responzivni prikaz.

## 88. Radionice emocionalnog razvoja na početnoj — 8. decembar 2026.

- U sekciji posebnosti na početnoj karticu **Projekti i dogadjaji** zamenjuje kartica **Radionice za podsticanje emocionalnog razvoja**, prema korisnikovim slikama. Zadržava se raspored sa dve istaknute kartice iznad tri manje.
- Nova kartica ima kratak opis zasnovan na postojećem tekstu radionica, postojeću ilustrativnu fotografiju zajedničkog čitanja i link **Saznajte više** direktno na `/vaspitno-obrazovni-rad/aktivnosti/#emocionalni-razvoj`.
- Izmena izbora kartica odnosi se na početnu stranicu. Detaljan opis radionica ostaje na stranici Aktivnosti, a kartice na ostalim stranicama zadržavaju postojeći sadržaj.

## 89. Uklanjanje pitanja roditelja sa biblioteke — 8. decembar 2026.

- Sa `/vise-od-vrtica/nasa-mala-biblioteka/` uklanja se cela sekcija **Pitanja koja roditelji postavljaju**, sa nadnaslovom **Da se bolje upoznamo**, sva tri pitanja i linkom **Imate još neko pitanje?**, prema korisnikovoj slici.
- Ova odluka zamenjuje raniji zahtev za FAQ na stranici biblioteke. Ostali sadržaji biblioteke, galerija i zajednički završni CTA ostaju.

## 90. Uklanjanje praktičnih pitanja sa Aktivnosti — 8. decembar 2026.

- Sa `/vaspitno-obrazovni-rad/aktivnosti/` uklanja se cela sekcija **Dobro je da znate.** (`#dogovor-sa-porodicom`), sa nadnaslovom **Da zajedno budemo spremni**, uvodnim tekstom, sva tri pitanja i oba linka na dnu, prema korisnikovoj slici.
- Ova odluka zamenjuje zahtev za praktična pitanja na stranici Aktivnosti iz odeljaka 51 i 54. Posle poslednje aktivnosti sledi zajednički završni CTA.

## 91. Priredbe i događaji — 8. decembar 2026.

- Naziv **Projekti i dogadjaji** menja se u **Priredbe i događaji**, prema korisnikovoj slici. Novi naziv koristi se u meniju računara i telefona, footer-u, putanji stranice, metapodacima, zajedničkim karticama i rezervnom linku stare adrese. Za ovaj naziv koristi se izričito zatraženo „đ”.
- Sa `/vaspitno-obrazovni-rad/projekti-i-dogadjaji/` uklanja se cela sekcija **Projekti** (`#projekti`): nadnaslov **Od pitanja do otkrića**, naslov, oba pasusa i link ka vaspitno-obrazovnom radu. Ovo zamenjuje zahtev za tu sekciju iz odeljka 77.
- Postojeća adresa stranice i preusmeravanja ostaju. Posle uvoda slede **Priredbe i manifestacije** i zajednički završni CTA.

## 92. Korekcije stranice O nama — 8. decembar 2026.

- Na `/o-vrticu/o-nama/` naslov sekcije **Naša priča** menja se iz „Detinjstvo koje ima svoj pogled.” u **Lepši pogled na detinjstvo**, prema korisnikovoj slici.
- Uklanja se cela sekcija **Vrtić i porodica / Isti tim, od prvog dana.**, zajedno sa tekstom, listom, fotografijom i linkom ka saradnji sa porodicom. Ovo zamenjuje raniji zahtev za tu celinu na stranici O nama; posle uvoda u tim sledi zajednički završni CTA.

## 93. Uklanjanje pitanja roditelja sa slane sobe — 8. decembar 2026.

- Sa `/vise-od-vrtica/slana-soba/` uklanja se cela sekcija **Pitanja koja roditelji postavljaju**, sa nadnaslovom **Da se bolje upoznamo**, svih pet pitanja i linkom **Imate još neko pitanje?**, prema korisnikovoj slici.
- Ova odluka zamenjuje raniji zahtev za FAQ na stranici slane sobe iz odeljaka 57 i 70. Posle galerije sledi zajednički završni CTA.

## 94. Grupe u podmeniju O vrtiću — 8. decembar 2026.

- Nova podstavka **Grupe** nalazi se odmah posle **Objekti i prostor**, u meniju računara i telefona i u footer-u. Vodi na `/o-vrticu/grupe/`, uz oznaku aktuelne stranice i postojeće zatvaranje menija.
- Sa [prethodne stranice Grupe](https://www.panoramica.rs/grupe/) prenose se svi opisi i prateći podaci za šest celina: mladja jaslena (1–2), starija jaslena (2–3), mladja vrtićka (3–4), srednja vrtićka (4–5), starija vrtićka (5–6) i predškolski program (6–7 godina). Zadržani su podaci o 14 dece u grupi, ishrani iz sopstvene kuhinje i boravku 07–18 h. Tekstovi imaju manje jezičke ispravke i postojeću latinicu sa „dj”.
- Stranica prati postojeći stil: Fredoka, krem i zelene površine, tirkizni akcenti, zaobljene fotografije i zajednički završni CTA. Svaka grupa ima sopstveni fragment, uzrast, pun opis i pregled podataka. Naslov i fotografija leve kolone prate skrolovanje iznad 750 px; na telefonu su iznad teksta. Ne dodaju se ranije uklonjena dugmad za skok do sekcija.
- Šest fotografija sa izvornog pregleda čuva se lokalno kao optimizovani WebP; poreklo je u `docs/ASSETS.md`. Grupe su zasebna sadržajna stranica i ne menjaju četiri postojeće stranice programa.
- Stara `/grupe/` vodi na novu stranicu: HTTP 308 na serveru, preusmeravanje u pregledaču i rezervni link u statičkom izvozu, sa očuvanim query parametrima, fragmentom i produkcionim prefiksom. Ovo zamenjuje prvobitno predloženo odredište te adrese iz odeljka 12.3. CMS i objavljivanje nisu predmet izmene.

## 95. Zasebna stranica vikend kampova — 8. decembar 2026.

- Sekcija **Vikend kampovi za decu** na stranici Aktivnosti sada ima link **Upoznajte naše vikend kampove**, koji vodi na novu `/vaspitno-obrazovni-rad/vikend-kampovi/`. Ovo zamenjuje raniji link ka Kontakt stranici iz odeljka 76. Stara `/nas-svet/kampovi/` i kartica kampova na početnoj ne vraćaju se.
- Stranica **Panoramica vikend kampovi** prenosi ceo tekst sa prve korisnikove slike u pet celina: **Male avanture za velike životne korake**, **Priroda kao najlepša učionica**, **Samostalnost se gradi malim koracima**, **Zajedno je svaka avantura lepša** i **Više od jednog vikenda**. Zadržano je postojeće pravilo latinice sa „dj”.
- Ispod svakog podnaslova nalazi se po jedna postojeća lokalna ilustrativna fotografija, spremna za kasniju zamenu fotografijama vrtića. Datumi se dodaju naknadno; termini, destinacije, uzrasti i cene se ne izmišljaju. Tekstovi i putanje slika izdvojeni su u `app/data/camps.ts`.
- Koristi se zajednički `ContentSection`, sa levim naslovom i fotografijom, tekstom desno, praćenjem pri skrolovanju iznad 750 px i jednim stupcem na telefonu. Ostaju Fredoka, krem i zelene površine, zaobljenja, zaglavlje, završni CTA i footer. Putanja stranice omogućava povratak na Aktivnosti, a poslednja celina zadržava tekstualni link ka kontaktu.
- Nova stranica podržava statički izvoz i produkcioni prefiks. CMS i objavljivanje sajta nisu predmet izmene.

## 96. Logotipi Muzikarium i Stvori u traci saradnika — 8. decembar 2026.

- U traci **Naši saradnici** na početnoj privremeni naziv **Muzički saradnik** zamenjuje dostavljeni logo **Muzikarium**. Logo **Stvori** iz korisnikovog PDF-a dodaje se na mesto uklonjenog natpisa **Saradnik za ritmiku**. Ovo menja privremene stavke iz odeljka 78; traka i dalje ima osam saradnika.
- Oba logotipa čuvaju se lokalno kao optimizovani WebP, uz izvorne boje, proporcije i sve elemente znakova. Njihovi nazivi dostupni su kroz alt opise. Nisu dostavljena odredišta, pa oba ostaju bez izlaznog linka.
- Ostaju postojeći raspored, kretanje trake, pauza pri pokazivanju i fokusu, pristup tastaturom, smanjeno kretanje i produkcioni prefiks. Objavljivanje nije zatraženo.

## 97. Uklanjanje sekcije ishrane sa početne — 10. decembar 2026.

- Sa početne se uklanja cela sekcija **Iz naše kuhinje / Pažnja se oseća u svakom zalogaju** (`#ishrana`), sa tekstom, fotografijama, ukrasima i linkom **Više o ishrani**, prema korisnikovoj slici. Ovo zamenjuje zahtev za početni prikaz ishrane iz odeljka 6.6 i odgovarajući deo redosleda iz AC-02.
- Posle predstavljanja vrtića sledi galerija, kada ima fotografija, zatim saradnici i zajednički završni CTA. Zasebna stranica `/zivot-u-vrticu/ishrana/`, njen jelovnik i linkovi u navigaciji i footer-u ostaju dostupni.

## 98. Novi sadržaj Kutka za roditelje — 10. decembar 2026.

- Na `/kutak-za-roditelje/` sav prethodni sadržaj zamenjen je sažetim i povezanim tekstovima prema korisnikovoj slici. Pet celina su **Polazak deteta u vrtić**, **Kako olakšati odvajanje?**, **Zašto moje dete grize?**, **Kada prestati sa dojenjem?** i **Ljubav i jasne granice**. Ovo zamenjuje sadržaj i podelu iz odeljka 58.
- Svaka celina ima kratak uvod, tri praktične smernice i jednu različitu fotografiju iz postojećih lokalnih materijala. Izdvojene poruke ističu poverenje, podršku i doslednost. Uklonjeni su prethodni FAQ, savetovalište, radionice, CMS kartice tekstova i materijal za preuzimanje; roditeljska stranica više ne učitava novosti.
- Deo o dojenju ne propisuje jedinstven uzrast za prestanak niti ga uslovljava polaskom u vrtić. Naglašava postepenu promenu, bliskost i podršku pedijatra ili savetnice za dojenje. Deo o griženju izdvaja smirenu reakciju, brigu o povredjenom detetu i saradnju sa vaspitačem, bez kazni ili posramljivanja.
- Ostaju postojeći stil, Fredoka, krem i zelene površine, zaobljene fotografije, praćenje leve kolone pri skrolovanju iznad 750 px i raspored u jednoj koloni na telefonu. Fragment `#adaptacija-deteta` i link sa Upisa ostaju funkcionalni. Naslovi u obliku pitanja nemaju dodatnu ukrasnu tačku.
- Metapodaci prate nove teme. Zajedničko zaglavlje, završni CTA, footer, režim kontakta i produkcioni prefiks ostaju sačuvani. CMS i objavljivanje nisu predmet izmene.

## 99. Učenje i istraživanje van granica vrtića — 10. decembar 2026.

- Na `/vaspitno-obrazovni-rad/aktivnosti/` sekcija **Posete kulturnim ustanovama** dobija naslov **Učenje i istraživanje van granica vrtića** i ceo korisnikov tekst: uvod, zimovanja i proletovanja, istraživanje okruženja i boravak u prirodi, posete muzejima i kulturnim ustanovama, pozorišne aktivnosti i filmska kultura. Prenose se sve navedene destinacije, ustanove i liste aktivnosti.
- Uklanja se link **Zavirite u našu malu biblioteku**; sekcija nema dugmad ni linkove. Postojeći fragment `#posete-kulturnim-ustanovama`, fotografija i zajednički raspored sa praćenjem leve kolone ostaju. Ova odluka zamenjuje raniji sadržaj kulturnih poseta iz odeljaka 51 i 88.

## 100. Mali bočni ukrasi jelovnika — 10. decembar 2026.

- Sekcija `#nedeljni-jelovnik` na `/zivot-u-vrticu/ishrana/` ima pet malih, odvojenih motiva uz bočne ivice: jabuku, pomorandžu i krušku levo, a šargarepu i brokoli desno. Pomorandža i brokoli dodati su na korisnikov naknadni zahtev za još ikonica u istom stilu. Na telefonu su rasporedjeni uz bočne uglove, izvan sadržaja. Ukrasi su u pastelnim bojama sajta; nema zajedničke velike ilustracije uz naslov.
- Najveće dimenzije pojedinačnog SVG-a su 48 × 64 px, a na telefonu i tabletu dodatno se smanjuju. SVG elementi imaju izričite izvorne dimenzije i maksimalnu veličinu, pa ostaju mali i bez svojih CSS klasa. Zaseban apsolutno postavljen dekorativni sloj ne povećava visinu sekcije i ne pomera naslov ili tabelu.
- Ukrasi ne prekrivaju tekst ni tabelu i izuzeti su iz čitača ekrana. Postojeći naslov, tabela, podaci iz CMS-a i horizontalno pomeranje jelovnika ostaju. Izmena se odnosi na lokalni sajt.

## 101. Ponavljajući patern voća i povrća — 10. decembar 2026.

- Cela svetlozelena pozadina sekcije `#nedeljni-jelovnik` koristi patern jabuke, šargarepe, kruške, pomorandže i brokolija. U jednom ponavljanju je 12 malih motiva različitog nagiba, sa više praznog prostora nego na korisnikovoj referenci. Ovo zamenjuje raspored pet pojedinačnih bočnih ikonica iz odeljka 100.
- Ostaju postojeći pastelni tonovi i tanke linije. Patern je diskretan, sa ublaženim prikazom uz naslov i opis; tabela zadržava punu svetlu podlogu. Na telefonu su motivi dodatno smanjeni, a patern i dalje prekriva celu pozadinu.
- Motivi blago lebde za nekoliko piksela, različitim ritmom od 12 do 20 sekundi. Animacija miruje kada fokus tastature udje u sadržaj jelovnika, a uz `prefers-reduced-motion` potpuno je isključena. Sloj je dekorativan, ne prima klikove i nije deo čitača ekrana.
- Patern koristi lokalne SVG crteže i CSS, bez dodatne biblioteke ili klijentske skripte. Naslov, sadržaj i CMS podaci jelovnika ostaju isti. Izmena je lokalna; objavljivanje nije zatraženo.

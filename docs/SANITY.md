# Sanity CMS — Panoramica

Projekat: `l5bwhvuy` · dataset: `production` · [upravljanje projektom](https://www.sanity.io/manage/project/l5bwhvuy).

**Objavljeni Studio:** https://panoramica-l5bwhvuy.sanity.studio/ — prijaviti se nalogom koji je član projekta.

**Ulaz sa adrese sajta:** `/studio` (npr. `https://www.panoramica.rs/studio` posle povezivanja domena). U serverskoj verziji i na Vercelu taj link preusmerava na objavljeni Studio. Putanje unutar Studija i query parametri prenose se na odredište. Posle preusmeravanja u adresnoj traci stoji Sanity adresa. Ovo je ulazni link ka zasebnom Studiju; sam Studio se i dalje objavljuje komandom `studio:deploy`. Na statičkom GitHub Pages prikazu koristi se direktna Sanity adresa.

## Lokalno pokretanje

Potreban je Node.js 24. U glavnom folderu pokrenuti:

```sh
npm ci
npm --prefix studio ci
npm run dev
```

U drugom terminalu, iz glavnog foldera:

```sh
npm run studio:dev
```

Sajt: http://localhost:3000 · Studio: http://127.0.0.1:3333.

Na Windows-u sa blokiranim PowerShell skriptama koristiti `npm.cmd` umesto `npm` i `npx.cmd` umesto `npx`.

Studio se prijavljuje ličnim Sanity nalogom. Za javno čitanje objavljenog sadržaja sajt ne koristi token.

### Prijava i greška „EventSource connection failed” (401)

Studio koristi `auth: { loginMethod: "token" }`: posle uobičajene Sanity prijave korisnikov sesijski token koristi se i za API zahteve i za vezu koja prati izmene sadržaja. Time prijava u zasebnom Studiju ne zavisi od dostupnosti kolačića drugih sajtova. Ovo nije zajednički API token u kodu; svaki urednik se prijavljuje svojim nalogom.

Status 401 na EventSource vezi označava odbijenu sesiju. Posle ažuriranja Studija osvežiti stranicu sa **Ctrl+F5**, pa se ponovo prijaviti istim nalogom i načinom prijave koji ima članstvo u projektu. Ako je stari ekran greške i dalje otvoren, zatvoriti ostale Studio kartice i otvoriti direktno [Sadržaj](https://panoramica-l5bwhvuy.sanity.studio/structure). Privatni prozor može da posluži za proveru sa novom sesijom.

Ako se greška ponavlja i posle nove prijave, proveriti članstvo naloga i neuspešan zahtev u DevTools → Network. Ne kopirati vrednosti Authorization zaglavlja ili sesijske tokene u prijavu greške. CORS origin objavljenog Studija mora ostati tačno `https://panoramica-l5bwhvuy.sanity.studio`, sa uključenim **Allow credentials**.

Reference: [Sanity konfiguracija prijave](https://www.sanity.io/docs/studio/configuration), [objašnjenje odbijene EventSource veze](https://www.sanity.io/docs/developer-guides/live-content-guide).

Ispravka je objavljena 2.12.2026. na postojećoj Studio adresi. Prošli su provera tipova, lint konfiguracije i Studio build. Lokalni produkcioni prikaz je sa stvarnim pristupom projektu otvorio svih pet celina i postojeću formu fotografije; EventSource veze su vratile HTTP 200 sa korisničkim tokenom, bez API ili JavaScript grešaka. Provereno je i prikazivanje nove prijave bez sesije i sa nevažećom sesijom. Provera je bila samo za čitanje, uz blokirane mutacije; broj nacrta i objavljenih dokumenata ostao je isti.

Posle objave potvrđeni su HTTP 200 za `/pocetna`, `/structure`, logo i font, kao i identičnost objavljenog aplikacionog bundle-a sa lokalnim buildom. Novi izolovani prozor preusmerava na zvanični `www.sanity.io/login`, čiji izbor Google prijave traži `type=token`. Ta centralna prijava zahteva prijavljivanje urednika; lokalna provera nije predstavljena kao potvrda korisnikove postojeće sesije u objavljenom Studiju.

## Izgled i početna strana Studija

Objavljena verzija Studija od 28.11.2026. prati vizuelni identitet sajta: Panoramica logo, lokalni Fredoka fontovi, krem površine, tirkizni akcenti i zaobljeni elementi. Paleta standardnih Sanity kontrola koristi `@sanity/themer`; prilagodjena tema zadržava i tamni režim. Fontovi i logo se nalaze u `studio/static/`, jer se Studio objavljuje nezavisno od sajta. Licenca fonta je sačuvana uz fontove.

Prva kartica alata je **Početna**, sa prečicama „Dodaj fotografiju”, „Napiši novost”, „Dodaj člana tima”, „Uredi jelovnik” i „Dodaj jelo”. Linkovi ispod njih otvaraju postojeći sadržaj. Kartica **Sadržaj** vodi na svih pet celina, uključujući **Panoramica kuvar**. Standardna pretraga, prijava, čuvanje nacrta i Publish ostaju Sanity kontrole.

Forme imaju kratko uvodno uputstvo i grupe polja:

- Fotografije: **Fotografija**, **Prikaz na sajtu**, **Tematske galerije**.
- Novosti: **Osnovni podaci**, **Fotografija**, **Tekst objave**.
- Tim: **Predstavljanje**, **Portret**, **Mesto u timu**.
- Jelovnik: **Jelovnik**, **Period i napomena**.
- Panoramica kuvar: **O jelu**, **Fotografija**, **Sastojci i priprema**.

Fotografije i zaposleni se početno sortiraju po redosledu, a novosti od najnovijih. Prikazi zapisa koriste čitljive nazive objekata, kategorije i format datuma dan.mesec.godina. Nazivi polja i postojeći podaci nisu menjani; migracija sadržaja nije potrebna.

Novi dizajn je 28.11.2026. objavljen u postojeću Studio aplikaciju `xhgp5u7a1iopoitur3rio8jb`, zajedno sa šemom. Direktan ulaz na novu početnu stranu je https://panoramica-l5bwhvuy.sanity.studio/pocetna. Link koji se završava na `/structure` otvara sadržaj, a tab „Početna” otvara novi početni ekran. Već otvoren tab po potrebi osvežiti sa Ctrl+F5.

Prošli su provera tipova, Studio build, lint i build javnog sajta. Početna je pregledana izolovano iz stvarnih komponenti na širinama 360, 390, 768, 1024 i 1440 px: fontovi se učitavaju, nema horizontalnog prelivanja, a pomoć se otvara tastaturom. Posle objave potvrđeni su HTTP 200 za početnu, sadržaj, logo i font. Objavljeni JavaScript sa novim komponentama, logo i font identični su lokalno izgradjenim fajlovima. Ove provere ne potvrđuju prijavljeni rad svih formi; urednik se i dalje prijavljuje svojim nalogom. Tokom objave sadržaj i nacrti nisu menjani.

## Izvor sadržaja

Serverski sajt i lokalni razvoj podrazumevano koriste pravi Sanity sadržaj. `production` je prilikom početnog povezivanja bio prazan. Prazan skup ostaje prazan: brisanje ili povlačenje objave ne vraća lokalni primer.

Za pregled postojećeg koncepta postaviti `CONTENT_SOURCE=demo` u `.env.local`, pa ponovo pokrenuti razvojni server. Za CMS koristiti `CONTENT_SOURCE=sanity`. `.env.example` sadrži javne identifikatore i opis opcija; tajne se ne dodaju u Git.

`npm run build` zadržava statički GitHub Pages prikaz sa prefiksom `/vrtic_panoramica`. Bez eksplicitnog izbora izvora taj build koristi postojeće lokalne primere. GitHub Actions to podešava izričito. Takav prikaz nema automatsko serversko osvežavanje CMS-a.

`npm run build:server` pravi punu Next.js aplikaciju bez tog prefiksa. Pokretanje: `npm start`. Vercel koristi ovu komandu kroz `vercel.json`. Serverski podaci se keširaju 60 sekundi; prva poseta posle isteka može dobiti prethodni sadržaj dok se nova verzija priprema, a sledeća svež sadržaj. Nova adresa objave može se generisati pri prvoj poseti, bez novog builda.

Greška CMS-a ima drugačiji prikaz od prazne galerije/novosti/jelovnika. Statični delovi sajta ostaju dostupni. Za članak se pri grešci prikazuje mogućnost ponovnog pokušaja, umesto pogrešnog 404 odgovora.

## Početni uvoz

U `studio/` se prvo prijaviti:

```sh
npx sanity login
```

Zatim, iz glavnog foldera:

```sh
npm run studio:seed
```

Uvoz dodaje 16 fotografija galerije, tri teksta, 11 probnih zaposlenih, jedan primer jelovnika i tri recepta kao **34 nacrta**. Fotografije uključuju postojeće ilustrativne materijale; imena i tekstovi zaposlenih su probni. Recepti su porodične ideje, uz postojeće generisane fotografije, a ne potvrdjeni recepti kuhinje ustanove. Vlasnik sajta proverava i zamenjuje materijale pre objavljivanja.

Za dodavanje samo tri postojeća recepta, bez uvoza ostalog sadržaja, iz glavnog foldera pokrenuti `npm run studio:seed:recipes`. Ponovni unos preskače postojeće recepte po `sourceKey`, uključujući objavljene zapise, i čuva izmene urednika. Nema automatskog Publish.

Nacrt se ne prikazuje javno. Slike u Sanity asset CDN-u imaju javne adrese iako je dokument nacrt, pa se uvoze samo materijali namenjeni sajtu.

Ponovni uvoz preskače zapise sa istom internom oznakom `sourceKey` i ne prepisuje izmene urednika. Jedini unapred odredjen dokument ID je singleton jelovnika `weekly-menu`. Ostalim dokumentima ID dodeljuje Sanity.

## Rad urednika

### Fotografije

Dodati fotografiju, opis za pristupačnost, naslov, objekat, kategoriju i redosled. Manji redni broj dolazi ranije. Za početnu stranicu popuniti „Mesto na početnoj stranici” brojem 1–8; koristiti različite brojeve. Prazno polje znači da fotografija ostaje u glavnoj galeriji.

Oznake CLIL/Eko-škola uključuju isti zapis u odgovarajuće tematske galerije. Ne treba ponovo slati istu fotografiju. Hotspot i crop služe za podešavanje kadra; original ostaje u Sanity-ju. Kliknuti Publish da bi promena postala javna.

### Novosti i blog

Popuniti naslov, generisati jedinstven slug, uneti stvarni datum, izabrati vrstu teksta i naslovnu fotografiju sa alt opisom. Sadržaj podržava pasuse, H2/H3, liste, podebljanje, kurziv, citate, linkove i fotografije. Kratak uvod je opcion; ako nedostaje, koristi se početak teksta.

Tekstovi „Za roditelje” dostupni su i u roditeljskom kutku. Sadržaj sa linkovima na podnaslove, vreme čitanja i SEO podaci izvode se automatski. Tri najnovije objave pojavljuju se na početnoj.

Ne menjati adresu već objavljenog članka bez pripreme preusmerenja. Povučena/obrisana objava nestaje iz pregleda i posle osvežavanja vraća 404. Datum je informativan; nije zakazivanje objave.

### Zaposleni

Uneti ime, grupu u timu, ulogu, kratak opis, portret i redosled u grupi. Uvodni opisi profesija i postojeće informativne celine ostaju u kodu. Nema skrivanja objavljenih članova tima iza slajdera ili ograničenja broja.

### Nedeljni jelovnik

Otvoriti jedinstveni „Nedeljni jelovnik”, popuniti pet radnih dana i sva četiri obroka. Naslov, period i napomena prikazuju se uz tabelu. Datumi su opcioni i ne zakazuju automatsku zamenu jelovnika. Ova verzija koristi jednu zajedničku tabelu za oba objekta; svake nedelje urediti isti dokument i objaviti izmenu. Povučen jelovnik dobija prazno stanje.

### Povlačenje i brisanje

Unpublish povlači sadržaj sa sajta i zadržava ga za kasniju obradu. Delete uklanja dokument. Uklanjanje dokumenta ne mora ukloniti njegov asset iz biblioteke. Materijal koji treba potpuno ukloniti proveriti i u asset biblioteci; voditi računa o drugim upotrebama iste slike i o već keširanim javnim kopijama.

### Panoramica kuvar

Na početnoj izabrati **Dodaj jelo** ili **Sva jela**, a u alatu Sadržaj otvoriti **Panoramica kuvar**. Svako jelo je zaseban recept: naziv, kratak opis, fotografija sa alt opisom, sastojci sa količinama, kratka priprema i redosled. Manji broj prikazuje se ranije; za isti broj koristi se abecedni red naziva. Hotspot i crop podešavaju kadar fotografije 3:2. Sastojci i priprema čuvaju nove redove.

Klik na Publish prikazuje recept na `/zivot-u-vrticu/ishrana/#kuvar-panoramice` u povezanoj serverskoj verziji sajta, uz isto osvežavanje od 60 sekundi kao ostali CMS sadržaji. Broj jela nije ograničen na tri. Za izmene otvoriti postojeći recept i ponovo Publish. Unpublish ili Delete uklanjaju jelo iz prikaza posle osvežavanja; prazan kuvar ne vraća lokalne primere. Greška API-ja ima zasebnu poruku. Statički GitHub Pages pregled koristi lokalna tri recepta i zahteva novi build za promene.

Nova celina je 28.11.2026. objavljena u postojeći Studio. Direktan ulaz: https://panoramica-l5bwhvuy.sanity.studio/structure/recipe. U istom datasetu dodata su tri potpuna nacrta: Proja za zajednički sto (10), Šarena čorba od povrća (20) i Voćni kolač iz rerne (30). Provereni su fotografije, sva polja i preskakanje recepata pri ponovnom uvozu. Ukupan broj nacrta posle ovog unosa je 34; nijedan recept nije objavljen klikom Publish. Studio i šema su objavljeni, dok javni Next.js sajt u ovoj izmeni nije ponovo objavljivan.

## Objavljivanje Studija

```sh
npm run studio:build
npm run studio:deploy
```

Studio je objavljen na `https://panoramica-l5bwhvuy.sanity.studio/`; njegov app ID je sačuvan u `studio/sanity.cli.ts` za naredne deploy-e. Studio je javno dostupan kao aplikacija, ali uređivanje zahteva prijavu i članstvo u projektu.

Lokalni Studio koristi origin `http://127.0.0.1:3333`; taj origin i objavljeni `https://panoramica-l5bwhvuy.sanity.studio` podešeni su sa Allow credentials. Postojeći `http://localhost:3333` je zadržan. Javni sajt čita podatke na serveru i zbog toga mu ne treba dodatni CORS origin. Nema wildcard unosa.

## Serverski hosting i webhook

Na Vercelu povezati Git repozitorijum, izabrati root folder aplikacije i podesiti:

```dotenv
NEXT_PUBLIC_SANITY_PROJECT_ID=l5bwhvuy
NEXT_PUBLIC_SANITY_DATASET=production
CONTENT_SOURCE=sanity
NEXT_PUBLIC_SITE_URL=https://www.panoramica.rs
```

Poslednju vrednost zameniti stvarnim konačnim domenom. Na drugom Node.js hostingu dodati `DEPLOY_TARGET=server`, instalirati zavisnosti, izvršiti `npm run build:server` i pokrenuti `npm start`.

Za Loopia hosting prvo potvrditi podršku za Node.js 24 i trajni Next.js proces. Obično kopiranje `out/` fajlova ne omogućava API rute i ISR. Domen i e-mail mogu ostati kod postojećeg provajdera. Ova integracija ne menja DNS, postojeći sajt niti e-mail naloge.

Webhook je opcion: vremensko osvežavanje radi i bez njega. Za brže osvežavanje postaviti nasumičan `SANITY_REVALIDATE_SECRET` na hostingu. U Sanity Manage → API → Webhooks:

- URL: `https://STVARNI-DOMEN/api/sanity/revalidate/`
- Dataset: `production`
- Method: POST; dogadjaji Create, Update, Delete; draft dogadjaji isključeni.
- Filter: `_type in ["galleryPhoto", "newsPost", "teamMember", "weeklyMenu", "recipe"] && !(_id in path("drafts.**"))`
- Projection: `{_type}`
- Secret: ista vrednost kao `SANITY_REVALIDATE_SECRET`.

Endpoint proverava potpis nad originalnim telom zahteva i odbija nepoznate tipove. Bez postavljenog secreta vraća 503. Webhook se aktivira tek kada postoji stvarna serverska adresa; ne usmeravati ga na GitHub Pages.

## Integraciona provera sa stvarnim API-jem

Posle `npm run build:server`, uz CLI prijavu, može se izvršiti `npm run studio:verify`. Test podiže lokalni server na portu 3312, privremeno dodaje jednu tehničku objavu i jednu fotografiju, proverava novu adresu članka, prikaz teksta/slike i tematskih galerija, potpisan webhook i izmenu. Na kraju uklanja isključivo dokumente koje je sam napravio i proverava HTTP 404. Ti tehnički zapisi su kratko objavljeni u datasetu dok test radi; ne pokretati ovaj test bez dogovora ako je isti dataset već povezan sa javnim produkcionim sajtom.

Početni uvoz je 28.11.2026. uspešno dodao 31 nacrt. Ponovljeni uvoz je preskočio svih 31, bez duplikata. Integraciona provera je prošla, a oba privremena zapisa su uklonjena. Provere javnog sajta uradjene su na širinama 390 i 1440 px, za serverski CMS prikaz i postojeći statički pregled. Status broja nacrta i objava proverava se komandom `npm --prefix studio run status`.

Studio build i objava šeme su prošli. Pri instalaciji Sanity 6.25.0 preostalo je 14 npm audit upozorenja moderate nivoa u tranzitivnim CLI zavisnostima; high upozorenja za stare TOML/YAML parsere rešena su ciljanim overrides podešavanjem. Javni Next.js projekat nema prijavljene audit ranjivosti. Preostala upozorenja proveriti pri sledećoj nadogradnji Sanity alata.

## Provere i granice

```sh
npm run lint
npm run test:cms
npm run build
npm run build:server
npm --prefix studio run check
npm run studio:build
```

Kontakt i upis forme ostaju u ranijem režimu dok se ne dogovore primalac i servis slanja. CMS ne čuva prijave ni poruke. Postojeći `noindex` ostaje do konačnog odobrenja javnog lansiranja. Studio deploy, početni uvoz i javno objavljivanje sadržaja treba razlikovati u zapisniku provere: build sam po sebi ne dokazuje da su izvršeni.

## Putanje prema glavnom meniju — 3. decembar 2026.

Javne stranice koriste grupisane adrese iz [ROUTES.md](ROUTES.md). Objave su na `/zivot-u-vrticu/aktuelnosti/[slug]/`, galerija na `/zivot-u-vrticu/galerija/`, tim na `/o-vrticu/nas-tim/`, a ishrana na `/zivot-u-vrticu/ishrana/`. Deljeni cache tag `sanity-content`, webhook, slugovi i CMS dokumenti ostaju isti. Skripta `studio/scripts/verify.ts` koristi nove direktne adrese. Promena ne zahteva migraciju ili objavljivanje CMS dokumenata.

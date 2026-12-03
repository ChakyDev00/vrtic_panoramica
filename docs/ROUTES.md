# Adrese stranica prema meniju

Važeća struktura: 3. decembar 2026. Putanje su relativne u odnosu na domen sajta. U statičkom GitHub Pages pregledu ispred njih se dodaje `/vrtic_panoramica`.

## Početna i kontakt

| Stranica ili sekcija | Adresa |
| --- | --- |
| Početna | `/` |
| Kontakt | `/kontakt/` |

## O vrtiću

| Stranica ili sekcija | Adresa |
| --- | --- |
| O nama | `/o-vrticu/o-nama/` |
| Objekti i prostor | `/o-vrticu/objekti-i-prostor/` |
| Naš tim | `/o-vrticu/nas-tim/` |
| Postani deo tima — sekcija | `/o-vrticu/nas-tim/#postani-deo-naseg-tima` |

## Vaspitno-obrazovni rad

| Stranica ili sekcija | Adresa |
| --- | --- |
| Vaspitno-obrazovni rad — postojeća sekcija | `/#programi` |
| Dodatne aktivnosti | `/vaspitno-obrazovni-rad/dodatne-aktivnosti/` |
| Projekti i dogadjaji | `/vaspitno-obrazovni-rad/projekti-i-dogadjaji/` |
| Prvi mali koraci | `/vaspitno-obrazovni-rad/programi/prvi-mali-koraci/` |
| Mali istraživači | `/vaspitno-obrazovni-rad/programi/mali-istrazivaci/` |
| Velika radoznalost | `/vaspitno-obrazovni-rad/programi/velika-radoznalost/` |
| Spremni za novi svet | `/vaspitno-obrazovni-rad/programi/spremni-za-novi-svet/` |

## Više od vrtića

| Stranica ili sekcija | Adresa |
| --- | --- |
| Medjunarodna Eko-škola | `/vise-od-vrtica/eko-skola/` |
| CLIL metoda | `/vise-od-vrtica/clil/` |
| Slana soba | `/vise-od-vrtica/slana-soba/` |
| Naša mala biblioteka | `/vise-od-vrtica/nasa-mala-biblioteka/` |

## Život u vrtiću

| Stranica ili sekcija | Adresa |
| --- | --- |
| Jedan dan u Panoramici | `/zivot-u-vrticu/jedan-dan-u-panoramici/` |
| Ishrana u vrtiću | `/zivot-u-vrticu/ishrana/` |
| Aktuelnosti iz vrtića | `/zivot-u-vrticu/aktuelnosti/` |
| Foto i video galerija | `/zivot-u-vrticu/galerija/` |
| Slana soba — arhivska objava | `/zivot-u-vrticu/aktuelnosti/slana-soba/` |
| Prilagodjavanje deteta na vrtić — objava | `/zivot-u-vrticu/aktuelnosti/prilagodjavanje-deteta-na-vrtic/` |
| Privrženost kao oslonac za odrastanje — objava | `/zivot-u-vrticu/aktuelnosti/privrzenost-kao-oslonac-za-odrastanje/` |
| Svaka nova objava | `/zivot-u-vrticu/aktuelnosti/[slug]/` |

## Kutak za roditelje

| Stranica ili sekcija | Adresa |
| --- | --- |
| Kutak za roditelje | `/kutak-za-roditelje/` |
| Upis | `/kutak-za-roditelje/upis/` |

Kategorije bez svoje pregledne stranice služe za grupisanje menija. Prva stavka „Vaspitno-obrazovni rad” zadržava `/#programi`, prema prethodnoj izričitoj odluci. „Postani deo tima” ostaje sekcija iste stranice. Novi članci iz Sanity-ja koriste isti obrazac `[slug]`; prikazuju se samo objavljeni članci. Tri navedene postojeće objave predstavljaju lokalnu prezentacionu arhivu i nisu tvrdnja o trenutno objavljenim CMS dokumentima.

## Preusmeravanja starih adresa

| Stara adresa | Nova adresa |
| --- | --- |
| `/o-vrticu/` | `/o-vrticu/o-nama/` |
| `/objekti/` | `/o-vrticu/objekti-i-prostor/` |
| `/nas-tim/` | `/o-vrticu/nas-tim/` |
| `/eko-skola/` | `/vise-od-vrtica/eko-skola/` |
| `/clil/` | `/vise-od-vrtica/clil/` |
| `/slana-soba/` | `/vise-od-vrtica/slana-soba/` |
| `/nas-svet/biblioteka/` | `/vise-od-vrtica/nasa-mala-biblioteka/` |
| `/jedan-dan-u-panoramici/` | `/zivot-u-vrticu/jedan-dan-u-panoramici/` |
| `/ishrana/` | `/zivot-u-vrticu/ishrana/` |
| `/novosti/` | `/zivot-u-vrticu/aktuelnosti/` |
| `/galerija/` | `/zivot-u-vrticu/galerija/` |
| `/upis/` | `/kutak-za-roditelje/upis/` |
| `/dodatne-aktivnosti/` | `/vaspitno-obrazovni-rad/dodatne-aktivnosti/` |
| `/projekti-i-dogadjaji/` | `/vaspitno-obrazovni-rad/projekti-i-dogadjaji/` |
| `/programi/[slug]/` | `/vaspitno-obrazovni-rad/programi/[slug]/` |
| `/novosti/[slug]/` | `/zivot-u-vrticu/aktuelnosti/[slug]/` |

Na serveru su ovo trajna HTTP 308 preusmeravanja. Statički pregled ima preusmeravanje u pregledaču i rezervni link. Query parametri i postojeći fragmenti ostaju sačuvani. Tehničke putanje `/api/sanity/revalidate`, `/studio` i stranica greške 404 ne pripadaju glavnom meniju i ostaju na postojećim adresama.

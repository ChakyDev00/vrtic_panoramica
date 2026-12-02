import { Card, Stack, Text } from "@sanity/ui";
import type { ObjectInputProps } from "sanity";

const guides: Record<string, { title: string; description: string }> = {
  galleryPhoto: { title: "Jedan trenutak iz našeg malog sveta", description: "Dodajte fotografiju i opis, zatim izaberite gde će se prikazivati. Kada sve proverite, kliknite Publish da je roditelji vide na sajtu." },
  newsPost: { title: "Podelite novu priču iz Panoramice", description: "Popunite osnovne podatke, dodajte naslovnu fotografiju i napišite tekst. Izmene se čuvaju kao nacrt dok ne kliknete Publish." },
  teamMember: { title: "Upoznajmo člana našeg tima", description: "Dodajte ime, ulogu, kratko predstavljanje i portret. Grupa u timu i redosled odredjuju mesto na stranici Naš tim." },
  weeklyMenu: { title: "Šta je ove nedelje na meniju?", description: "Uredite postojeći jelovnik za oba objekta. Otvorite svaki dan i unesite četiri obroka, proverite period, pa kliknite Publish." },
  recipe: { title: "Novi ukusi za Panoramica kuvar", description: "Predstavite jelo, dodajte fotografiju, sastojke sa količinama i kratku pripremu. Redosled odredjuje mesto u kuvaru. Proverite recept, pa kliknite Publish da bude vidljiv na sajtu." },
};

export function EditorGuide(props: ObjectInputProps) {
  const guide = guides[props.schemaType.name];
  return <Stack gap={4}>
    {guide && <Card padding={4} radius={3} tone="primary" border>
      <Stack gap={3}>
        <Text size={2} weight="semibold">{guide.title}</Text>
        <Text size={1} muted style={{ lineHeight: 1.6 }}>{guide.description}</Text>
      </Stack>
    </Card>}
    {props.renderDefault(props)}
  </Stack>;
}

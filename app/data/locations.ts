const mapUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2003.217562804778!2d20.483644164634466!3d44.76087470392592!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x475a711d546730a1%3A0xc648ebd6d4dbd37e!2z0JLQvtGY0LLQvtC00LUg0KHRgtC10L_QtSAzNjMsINCR0LXQvtCz0YDQsNC0IDExMDAw!5e0!3m2!1ssr!2srs!4v1743582334827!5m2!1ssr!2srs";

// Separate records allow either location to change independently.
// Both use this address for the concept, as agreed on 24 November 2026.
export const locations = [
  { id: "panoramica", name: "Panoramica", address: "Vojvode Stepe 363", city: "Voždovac, Beograd", mapQuery: "Vojvode Stepe 363, Beograd, Srbija", mapEmbedUrl: mapUrl },
  { id: "panoramica-junior", name: "Panoramica Junior", address: "Vojvode Stepe 363", city: "Voždovac, Beograd", mapQuery: "Vojvode Stepe 363, Beograd, Srbija", mapEmbedUrl: mapUrl },
] as const;

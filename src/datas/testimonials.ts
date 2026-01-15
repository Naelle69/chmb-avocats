import type { TestimonialListItem } from "../types/TestimoniaI";


export const TESTIMONIALS_FALLBACK: TestimonialListItem[] = [
  {
    id: 1,
    nickname: "Jean-Pierre D.",
    authorType: "individual",
    companyName: null,
    rating: 5,
    message:
      "Une aide précieuse pour mon titre de séjour. Me MASS est réactif, professionnel et surtout très humain.",
    createdAt: "2026-01-08T10:00:00",
  },
  {
    id: 2,
    nickname: "Entreprise Gabonaise BTP",
    authorType: "company",
    companyName: "Entreprise Gabonaise BTP",
    rating: 5,
    message:
      "Un conseil juridique hors pair pour notre implantation en France. Précision et rigueur sont au rendez-vous.",
    createdAt: "2026-01-06T09:00:00",
  },
  {
    id: 3,
    nickname: "Sophie M.",
    authorType: "individual",
    companyName: null,
    rating: 5,
    message:
      "Divorce géré avec tact et efficacité. Je me suis sentie écoutée et défendue avec force.",
    createdAt: "2026-01-05T18:00:00",
  },
];

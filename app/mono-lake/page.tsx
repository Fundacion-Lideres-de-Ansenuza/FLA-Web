import type { Metadata } from "next";
import PlacePage from "@/components/programs/PlacePage";

export const metadata: Metadata = {
  title: "Mono Lake - Experiencia Ambientalia | FLA",
  description:
    "Mono Lake, en California, es el lago salado hermano de la Laguna Mar Chiquita. Allí el programa se implementa con socios locales y en 2024 recibió el primer intercambio juvenil entre los dos lagos.",
  alternates: {
    canonical: "/mono-lake",
  },
  openGraph: {
    title: "Mono Lake - Experiencia Ambientalia",
    description:
      "El lago salado hermano de Mar Chiquita en California y el primer intercambio juvenil entre lagos salados, en 2024.",
    type: "article",
    locale: "es_AR",
    url: "https://www.lideresdeansenuza.org/mono-lake",
    siteName: "Fundación Líderes de Ansenuza",
    images: [
      {
        url: "/images/programs/exp_ambientalia.webp",
        width: 1200,
        height: 630,
        alt: "Experiencia Ambientalia y Mono Lake",
      },
    ],
  },
};

export default function MonoLakePage() {
  return (
    <PlacePage
      es={{
        title: "Mono Lake",
        region: "California, Estados Unidos",
        coordinates: "38.0° N, 119.0° O",
        lead: "Mono Lake es el lago salado hermano de la Laguna Mar Chiquita. Allí el programa se lleva adelante con socios locales y en 2024 recibió el primer intercambio juvenil entre los dos lagos.",
        facts: [
          { value: "2024", label: "primer intercambio juvenil" },
          { value: "5 + 1", label: "estudiantes y una docente de viaje" },
          { value: "2", label: "lagos salados hermanos" },
          { value: "4", label: "lagos de EE. UU. con programa" },
        ],
        sections: [
          {
            title: "Un lago salado del otro lado del continente",
            paragraphs: [
              "Mono Lake está en California, al este de la Sierra Nevada, y comparte con Mar Chiquita lo que importa: agua salada sin salida al mar, aves playeras que dependen de él y una comunidad que discute cómo usarlo sin secarlo.",
              "El programa también se implementa en otros lagos de Estados Unidos, el Gran Lago Salado, Walker y Abert, cada uno con un socio local y con su propia duración y actividades. Mono es el más cercano a la experiencia de Ansenuza.",
            ],
          },
          {
            title: "El intercambio de 2024",
            paragraphs: [
              "En 2024, cinco estudiantes y una docente de la región de Mar Chiquita viajaron a California para participar del primer intercambio juvenil entre lagos salados. Fue una experiencia sin precedentes entre dos ecosistemas hermanos: la Laguna Mar Chiquita y el Lago Mono.",
              "Durante el intercambio los participantes conocieron el lago, se encontraron con jóvenes del programa en Estados Unidos y compartieron los proyectos que cada grupo desarrolló en su comunidad.",
            ],
          },
          {
            title: "Por qué importa la conexión",
            paragraphs: [
              "Mar Chiquita y Mono Lake están unidos por las aves playeras migratorias, como el falaropo, que van y vienen entre ambos hemisferios. Lo que pasa en un lago se siente en el otro.",
              "El intercambio pone a los estudiantes frente a jóvenes que viven los mismos problemas ambientales a miles de kilómetros de distancia, y les muestra que su trabajo local forma parte de algo más grande.",
            ],
          },
        ],
        otherPlaces: [
          {
            name: "Laguna de Mar Chiquita",
            href: "/mar-chiquita",
            detail: "Donde nació el programa: 21 localidades de Ansenuza y 8 meses de recorrido.",
          },
          {
            name: "Tucumán",
            href: "/tucuman",
            detail: "El sitio nuevo de 2026, con el río Salí y la cuenca Salí-Dulce como ecosistema de trabajo.",
          },
        ],
      }}
      en={{
        title: "Mono Lake",
        region: "California, United States",
        coordinates: "38.0° N, 119.0° W",
        lead: "Mono Lake is the sister salt lake of Laguna Mar Chiquita. The program runs there with local partners and in 2024 hosted the first youth exchange between the two lakes.",
        facts: [
          { value: "2024", label: "first youth exchange" },
          { value: "5 + 1", label: "students and a teacher travelling" },
          { value: "2", label: "sister salt lakes" },
          { value: "4", label: "US lakes with the program" },
        ],
        sections: [
          {
            title: "A salt lake on the other side of the continent",
            paragraphs: [
              "Mono Lake sits in California, east of the Sierra Nevada, and shares with Mar Chiquita what matters: salt water with no outlet to the sea, shorebirds that depend on it and a community debating how to use it without draining it.",
              "The program also runs at other lakes in the United States, the Great Salt Lake, Walker and Abert, each with a local partner and its own length and activities. Mono is the closest to the Ansenuza experience.",
            ],
          },
          {
            title: "The 2024 exchange",
            paragraphs: [
              "In 2024, five students and a teacher from the Mar Chiquita region travelled to California for the first youth exchange between salt lakes. It was an unprecedented experience between two sister ecosystems: Laguna Mar Chiquita and Mono Lake.",
              "During the exchange participants got to know the lake, met young people from the program in the United States and shared the projects each group had developed in its community.",
            ],
          },
          {
            title: "Why the connection matters",
            paragraphs: [
              "Mar Chiquita and Mono Lake are linked by migratory shorebirds such as the phalarope, which travel back and forth between both hemispheres. What happens in one lake is felt in the other.",
              "The exchange puts students in front of young people living through the same environmental problems thousands of kilometres away, and shows them that their local work is part of something larger.",
            ],
          },
        ],
        otherPlaces: [
          {
            name: "Laguna de Mar Chiquita",
            href: "/mar-chiquita",
            detail: "Where the program began: 21 towns of Ansenuza and 8 months of journey.",
          },
          {
            name: "Tucumán",
            href: "/tucuman",
            detail: "The new 2026 site, with the Salí river and the Salí-Dulce basin as its working ecosystem.",
          },
        ],
      }}
    />
  );
}

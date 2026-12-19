import type { Metadata } from "next";
import PlacePage from "@/components/programs/PlacePage";

export const metadata: Metadata = {
  title: "Tucumán - Experiencia Ambientalia | FLA",
  description:
    "Experiencia Ambientalia en Tucumán: un sitio nuevo en 2026 para estudiantes de San Miguel de Tucumán, con el río Salí y la cuenca Salí-Dulce como ecosistema de trabajo.",
  alternates: {
    canonical: "/tucuman",
  },
  openGraph: {
    title: "Tucumán - Experiencia Ambientalia",
    description:
      "El programa llega a San Miguel de Tucumán: cuatro encuentros para aprender sobre el río Salí y la cuenca Salí-Dulce.",
    type: "article",
    locale: "es_AR",
    url: "https://www.lideresdeansenuza.org/tucuman",
    siteName: "Fundación Líderes de Ansenuza",
    images: [
      {
        url: "/images/programs/exp_ambientalia.webp",
        width: 1200,
        height: 630,
        alt: "Experiencia Ambientalia en Tucumán",
      },
    ],
  },
};

export default function TucumanPage() {
  return (
    <PlacePage
      es={{
        title: "Tucumán",
        region: "San Miguel de Tucumán, río Salí y cuenca Salí-Dulce, Argentina",
        coordinates: "26.8° S, 65.2° O",
        lead: "En 2026 Experiencia Ambientalia abrió un sitio nuevo en San Miguel de Tucumán, con el río Salí y la cuenca Salí-Dulce como ecosistema de trabajo.",
        facts: [
          { value: "2026", label: "primer año en Tucumán" },
          { value: "4", label: "encuentros, de noviembre a marzo" },
          { value: "4º a 7º", label: "año de secundaria" },
          { value: "Gratis", label: "sin costo para participantes" },
        ],
        sections: [
          {
            title: "El río Salí como punto de partida",
            paragraphs: [
              "El Salí atraviesa San Miguel de Tucumán y sigue viaje hacia el sur hasta desembocar en la Laguna Mar Chiquita. El programa en Tucumán arranca ahí: leer el río, reconocer sus amenazas y pensar qué puede hacer cada escuela para cuidarlo.",
              "Ambientalia se lleva adelante en cada sitio con un socio local, y por eso la duración, las actividades y el enfoque cambian. En Tucumán el eje es la cuenca Salí-Dulce, un ecosistema de río en lugar de un humedal salado, con la misma idea que el programa sostiene desde 2021 en Ansenuza.",
            ],
          },
          {
            title: "Cómo se cursa",
            paragraphs: [
              "Son cuatro encuentros entre noviembre y marzo, gratuitos, para estudiantes de 4º a 7º año de escuelas secundarias de San Miguel de Tucumán. Los grupos trabajan sobre la cuenca y cierran el recorrido con un proyecto propio para su comunidad.",
            ],
          },
          {
            title: "Por qué la cuenca Salí-Dulce",
            paragraphs: [
              "La cuenca Salí-Dulce atraviesa varias provincias del norte argentino y desemboca en la Laguna Mar Chiquita. Trabajar en Tucumán conecta a los estudiantes con el mismo sistema hídrico que sostiene a Ansenuza, río arriba.",
              "Esa continuidad es parte de lo que el programa enseña: lo que pasa en el río se siente en el humedal, y lo que se hace en el humedal también se siente en el río.",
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
            name: "Mono Lake",
            href: "/mono-lake",
            detail: "El lago salado hermano en California y el intercambio juvenil de 2024.",
          },
        ],
      }}
      en={{
        title: "Tucumán",
        region: "San Miguel de Tucumán, Salí river and Salí-Dulce basin, Argentina",
        coordinates: "26.8° S, 65.2° W",
        lead: "In 2026 Experiencia Ambientalia opened a new site in San Miguel de Tucumán, with the Salí river and the Salí-Dulce basin as its working ecosystem.",
        facts: [
          { value: "2026", label: "first year in Tucumán" },
          { value: "4", label: "meetups, November to March" },
          { value: "4th to 7th", label: "year of secondary school" },
          { value: "Free", label: "no cost for participants" },
        ],
        sections: [
          {
            title: "The Salí river as a starting point",
            paragraphs: [
              "The Salí crosses San Miguel de Tucumán and keeps travelling south until it flows into Laguna Mar Chiquita. The program in Tucumán starts there: read the river, recognise its threats and think about what each school can do to take care of it.",
              "Ambientalia runs at every site with a local partner, which is why length, activities and focus change. In Tucumán the axis is the Salí-Dulce basin, a river ecosystem instead of a salt wetland, with the same idea the program has held since 2021 in Ansenuza.",
            ],
          },
          {
            title: "How it works",
            paragraphs: [
              "There are four free meetups between November and March for students in the last four years of secondary school in San Miguel de Tucumán. Teams work on the basin and close the journey with a project of their own for their community.",
            ],
          },
          {
            title: "Why the Salí-Dulce basin",
            paragraphs: [
              "The Salí-Dulce basin crosses several provinces of northern Argentina and flows into Laguna Mar Chiquita. Working in Tucumán connects students with the same water system that sustains Ansenuza, upstream.",
              "That continuity is part of what the program teaches: what happens in the river is felt in the wetland, and what is done in the wetland is felt in the river too.",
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
            name: "Mono Lake",
            href: "/mono-lake",
            detail: "The sister salt lake in California and the 2024 youth exchange.",
          },
        ],
      }}
    />
  );
}

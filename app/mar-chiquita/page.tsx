import type { Metadata } from "next";
import PlacePage from "@/components/programs/PlacePage";

export const metadata: Metadata = {
  title: "Laguna de Mar Chiquita - Experiencia Ambientalia | FLA",
  description:
    "El sitio donde nació Experiencia Ambientalia: 21 localidades de la región de Ansenuza, 8 meses de programa y más de 700 estudiantes y docentes capacitados desde 2021.",
  alternates: {
    canonical: "/mar-chiquita",
  },
  openGraph: {
    title: "Laguna de Mar Chiquita - Experiencia Ambientalia",
    description:
      "El sitio donde nació el programa, en la región de Ansenuza: 21 localidades, 8 meses y 62 proyectos comunitarios.",
    type: "article",
    locale: "es_AR",
    url: "https://www.lideresdeansenuza.org/mar-chiquita",
    siteName: "Fundación Líderes de Ansenuza",
    images: [
      {
        url: "/images/programs/exp_ambientalia.webp",
        width: 1200,
        height: 630,
        alt: "Experiencia Ambientalia en la Laguna Mar Chiquita",
      },
    ],
  },
};

export default function MarChiquitaPage() {
  return (
    <PlacePage
      es={{
        title: "Laguna de Mar Chiquita",
        region: "Mar de Ansenuza, Córdoba, Argentina",
        coordinates: "30.6° S, 62.9° O",
        lead: "Es el lugar donde nació Experiencia Ambientalia en 2021 y hoy reúne a 21 localidades de la región de Ansenuza alrededor del humedal más grande de Argentina.",
        facts: [
          { value: "21", label: "localidades de Ansenuza" },
          { value: "8 meses", label: "dura cada edición" },
          { value: "+700", label: "estudiantes y docentes desde 2021" },
          { value: "62", label: "proyectos comunitarios" },
        ],
        sections: [
          {
            title: "El sitio donde empezó todo",
            paragraphs: [
              "El programa nació en el sitio RHRAP Laguna Mar Chiquita y desde 2021 se lleva adelante todos los años junto a Manomet Conservation Sciences y la Oficina Ejecutiva de la RHRAP. La laguna es el humedal salado más grande de Argentina y el corazón de la región de Ansenuza.",
              "El objetivo es el mismo en cada sitio: que los jóvenes conozcan su ecosistema, entiendan sus amenazas y diseñen proyectos que las mitiguen en su propia comunidad.",
            ],
          },
          {
            title: "Cómo se cursa",
            paragraphs: [
              "Durante 8 meses los participantes recorren un camino de encuentros presenciales, clases virtuales sincrónicas y asincrónicas, visitas de acompañamiento a cada escuela, salidas de campo y desafíos online. El programa es gratuito y de modalidad mixta.",
            ],
            items: [
              "Capacitaciones para docentes, antes y durante el recorrido.",
              "Salidas de campo para observar la biodiversidad del humedal.",
              "Feria de proyectos, donde cada equipo presenta lo que implementó.",
              "Foro de Líderes Ambientales, que cierra el año con talleres y charlas de especialistas.",
            ],
          },
          {
            title: "Quiénes participan",
            paragraphs: [
              "Estudiantes de 4º a 7º año de escuelas secundarias de Miramar de Ansenuza, Balnearia, Marull, La Para, Obispo Trejo, Altos de Chipión, Villa Rosario del Saladillo, Las Arrias, Toro Pujio, La Puerta, Villa Fontana, La Posta, Sebastián Elcano, La Paquita, Morteros, Brinkmann, Seeber, Porteña, Colonia San Pedro, Colonia Vignaud y La Rinconada.",
              "La inscripción se hace en grupos de 3 a 7 estudiantes, con un docente tutor que acompaña el proyecto de principio a fin.",
            ],
          },
          {
            title: "Lo que dejan los proyectos",
            paragraphs: [
              "Desde 2021 pasaron más de 700 estudiantes y docentes y se desarrollaron 62 proyectos comunitarios. Varios trascendieron la escuela: impulsaron ordenanzas municipales de cuidado del ambiente y llegaron a la política pública local y provincial.",
              "En 2022, estudiantes del programa estuvieron en el Senado de la Nación durante la sesión que sancionó la ley del Parque Nacional Ansenuza.",
            ],
          },
        ],
        otherPlaces: [
          {
            name: "Tucumán",
            href: "/tucuman",
            detail: "El sitio nuevo de 2026, con el río Salí y la cuenca Salí-Dulce como ecosistema de trabajo.",
          },
          {
            name: "Mono Lake",
            href: "/mono-lake",
            detail: "El lago salado hermano en California y el intercambio juvenil de 2024.",
          },
        ],
      }}
      en={{
        title: "Laguna de Mar Chiquita",
        region: "Mar de Ansenuza, Córdoba, Argentina",
        coordinates: "30.6° S, 62.9° W",
        lead: "This is where Experiencia Ambientalia began in 2021, and today it brings 21 towns of the Ansenuza region together around the largest wetland in Argentina.",
        facts: [
          { value: "21", label: "towns of Ansenuza" },
          { value: "8 months", label: "each edition lasts" },
          { value: "700+", label: "students and teachers since 2021" },
          { value: "62", label: "community projects" },
        ],
        sections: [
          {
            title: "The site where it all started",
            paragraphs: [
              "The program was born at the RHRAP Laguna Mar Chiquita site and since 2021 has run every year together with Manomet Conservation Sciences and the RHRAP Executive Office. The lagoon is the largest salt wetland in Argentina and the heart of the Ansenuza region.",
              "The goal is the same at every site: for young people to know their ecosystem, understand its threats and design projects that address them in their own community.",
            ],
          },
          {
            title: "How it works",
            paragraphs: [
              "For eight months participants move through in-person meetups, synchronous and asynchronous virtual classes, support visits to every school, field trips and online challenges. The program is free and mixes both formats.",
            ],
            items: [
              "Teacher training before and during the journey.",
              "Field trips to observe the wetland's biodiversity.",
              "Project fair, where each team presents what it implemented.",
              "Environmental Leaders Forum, which closes the year with workshops and talks by specialists.",
            ],
          },
          {
            title: "Who takes part",
            paragraphs: [
              "Students in the last four years of secondary school in Miramar de Ansenuza, Balnearia, Marull, La Para, Obispo Trejo, Altos de Chipión, Villa Rosario del Saladillo, Las Arrias, Toro Pujio, La Puerta, Villa Fontana, La Posta, Sebastián Elcano, La Paquita, Morteros, Brinkmann, Seeber, Porteña, Colonia San Pedro, Colonia Vignaud and La Rinconada.",
              "Registration happens in groups of 3 to 7 students, with a teacher tutor who follows the project from start to finish.",
            ],
          },
          {
            title: "What the projects leave behind",
            paragraphs: [
              "Since 2021 more than 700 students and teachers have taken part and 62 community projects have been developed. Several went beyond the school: they pushed municipal environmental ordinances and reached local and provincial public policy.",
              "In 2022, students from the program were in the National Senate during the session that passed the Ansenuza National Park law.",
            ],
          },
        ],
        otherPlaces: [
          {
            name: "Tucumán",
            href: "/tucuman",
            detail: "The new 2026 site, with the Salí river and the Salí-Dulce basin as its working ecosystem.",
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

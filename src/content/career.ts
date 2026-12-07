import type { Text } from "./types.ts";

export type CareerEntry = {
  id: string;
  organization: string;
  roles: { title: Text; period: Text }[];
  highlights: Text[];
  stack: string[];
};

export const unknown = "[PLACEHOLDER]";

/** Oldest first, so the timeline flows into the roadmap. */
export const career: CareerEntry[] = [
  {
    id: "zuli",
    organization: "ZULI",
    roles: [
      {
        title: {
          en: "UX/UI Designer and Full-Stack Developer",
          es: "Diseñador UX/UI y Desarrollador Full Stack",
        },
        period: { en: "Jan 2023 – Aug 2024", es: "Ene 2023 – Ago 2024" },
      },
    ],
    highlights: [
      {
        en: "Designed the product end to end: user flows, prototypes and every screen of a startup that connects people who need a service with the nearest registered provider.",
        es: "Diseñé el producto de principio a fin: flujos de usuario, prototipos y todas las pantallas de una startup que conecta a quien necesita un servicio con el prestador registrado más cercano.",
      },
      {
        en: "Built the frontend and backend, including real-time, geolocated requests matched to the closest available provider.",
        es: "Desarrollé el frontend y el backend, con solicitudes en tiempo real y geolocalizadas asignadas al prestador disponible más cercano.",
      },
      {
        en: "Added AI-assisted contracts and an escrow payment system that releases funds according to the outcome of the service.",
        es: "Integré contratación asistida por IA y un sistema de pagos con custodia que libera el dinero según el resultado del servicio.",
      },
    ],
    stack: ["UX/UI", "Geolocation", "Generative AI", "Escrow payments"],
  },
  {
    id: "munia",
    organization: "Munia",
    roles: [
      {
        title: { en: "Chief Technology Officer", es: "Chief Technology Officer (CTO)" },
        period: { en: "Aug 2023 – Oct 2024", es: "Ago 2023 – Oct 2024" },
      },
    ],
    highlights: [
      {
        en: "Designed and built a polyglot microservices platform on AWS, with NestJS for high-concurrency I/O and .NET for compute-heavy logic across telehealth, ed-tech and AI.",
        es: "Diseñé y construí una plataforma de microservicios políglota en AWS, con NestJS para E/S de alta concurrencia y .NET para cómputo intensivo en telesalud, ed-tech e IA.",
      },
      {
        en: "Developed a recommendation engine that matched patients with wellness services, and led the server-rendered Next.js frontend.",
        es: "Desarrollé un motor de recomendación que emparejaba pacientes con servicios de bienestar y lideré el frontend en Next.js con renderizado en el servidor.",
      },
      {
        en: "Kept infrastructure costs 20% below projection with CI/CD and serverless strategies.",
        es: "Mantuve los costos de infraestructura un 20 % por debajo de lo proyectado con CI/CD y estrategias serverless.",
      },
      {
        en: "Drove the technology and R&D roadmap that secured USD 50,000 in angel investment and entry into the ParqueTec and Espacio_RES accelerators.",
        es: "Impulsé la hoja de ruta tecnológica y de I+D que consiguió 50.000 USD de inversión ángel y el ingreso a las aceleradoras ParqueTec y Espacio_RES.",
      },
    ],
    stack: ["AWS", "NestJS", ".NET", "Next.js", "Serverless"],
  },
  {
    id: "optimal",
    organization: "Optimal Technology S.A.S.",
    roles: [
      {
        title: {
          en: "Technical Leader · EMCALI software factory",
          es: "Líder Técnico · Fábrica de software de EMCALI",
        },
        period: { en: "Aug 2025 – Present", es: "Ago 2025 – Actualidad" },
      },
      {
        title: { en: "Full-Stack Software Engineer", es: "Ingeniero de Software Full Stack" },
        period: { en: "Oct 2024 – Aug 2025", es: "Oct 2024 – Ago 2025" },
      },
    ],
    highlights: [
      {
        en: "Lead delivery end to end: requirements, development workload and a team of more than 10 engineers, analysts and designers.",
        es: "Lidero la entrega de punta a punta: requerimientos, carga de desarrollo y un equipo de más de 10 ingenieros, analistas y diseñadores.",
      },
      {
        en: "Delivered the workflow platform for the CREG 174 self-generation connection process.",
        es: "Entregué la plataforma de flujos de trabajo para el proceso de conexión de autogeneración CREG 174.",
      },
      {
        en: "Coordinated the accelerated delivery of a citizen service during the 2026 Cali earthquake emergency.",
        es: "Coordiné la entrega acelerada de un servicio ciudadano durante la emergencia por el terremoto de Cali en 2026.",
      },
      {
        en: "Built an application for voltage measurements and their statistics under CREG 175.",
        es: "Construí una aplicación para las mediciones de tensión y sus estadísticas bajo la CREG 175.",
      },
      {
        en: "Designed the real-time data strategy for transformers and smart meters that feeds the yearly SAIDI/SAIFI regulatory indicators.",
        es: "Diseñé el manejo de datos en tiempo real de transformadores y medidores inteligentes que alimenta los indicadores regulatorios anuales SAIDI/SAIFI.",
      },
      {
        en: "Modernized public-sector systems for Colpensiones and the Palmira mayor's office: parallel batch processing in Java EJB, Sybase changes for the pension reform and SSIS ETL pipelines.",
        es: "Modernicé sistemas del sector público para Colpensiones y la Alcaldía de Palmira: procesamiento por lotes en paralelo con Java EJB, cambios en Sybase para la reforma pensional y pipelines ETL en SSIS.",
      },
    ],
    stack: ["React", "TypeScript", "NestJS", "Java", "Oracle", "Sybase", "SSIS"],
  },
  {
    id: "wun",
    organization: "WuN S.A.S.",
    roles: [
      {
        title: { en: "Co-founder and Tech Lead", es: "Cofundador y Líder Técnico" },
        period: { en: unknown, es: unknown },
      },
    ],
    highlights: [
      {
        en: "A Colombian company seeking work with the Bucaramanga government. No contract signed yet.",
        es: "Empresa colombiana que busca trabajar con la Alcaldía de Bucaramanga. Aún sin contrato firmado.",
      },
    ],
    stack: [],
  },
];

export const roadmap: { year: number; goal: Text }[] = [2027, 2028, 2029, 2030].map((year) => ({
  year,
  goal: { en: unknown, es: unknown },
}));

export const currentYear = 2026;

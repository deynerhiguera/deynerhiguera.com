import type { Text } from "./types.ts";

export type Service = { id: string; title: Text; body: Text; points: Text[] };

/** What I do. Built only from facts already confirmed for the resume. */
export const services: Service[] = [
  {
    id: "leadership",
    title: { en: "Technical Leadership", es: "Liderazgo técnico" },
    body: {
      en: "I lead the software factory that serves EMCALI at Optimal Technology, taking work from requirements and architecture all the way to production.",
      es: "Lidero la fábrica de software que atiende a EMCALI en Optimal Technology, llevando el trabajo desde los requerimientos y la arquitectura hasta producción.",
    },
    points: [
      { en: "Teams of 10+ people", es: "Equipos de más de 10 personas" },
      { en: "Requirements to production", es: "De requerimientos a producción" },
      { en: "Public-sector delivery", es: "Entregas para el sector público" },
    ],
  },
  {
    id: "fullstack",
    title: { en: "Full-Stack Development", es: "Desarrollo full stack" },
    body: {
      en: "I build production systems end to end with React, TypeScript, Node.js, NestJS and Java.",
      es: "Construyo sistemas productivos de principio a fin con React, TypeScript, Node.js, NestJS y Java.",
    },
    points: [
      { en: "React & Next.js", es: "React y Next.js" },
      { en: "Node.js & NestJS", es: "Node.js y NestJS" },
      { en: "Java & Spring Boot", es: "Java y Spring Boot" },
    ],
  },
  {
    id: "architecture",
    title: { en: "Cloud & Architecture", es: "Nube y arquitectura" },
    body: {
      en: "Software and cloud architecture on AWS, enterprise integration, authentication and application security, and legacy platform modernization.",
      es: "Arquitectura de software y nube en AWS, integración empresarial, autenticación y seguridad de aplicaciones, y modernización de plataformas legadas.",
    },
    points: [
      { en: "AWS architecture", es: "Arquitectura en AWS" },
      { en: "Enterprise integration", es: "Integración empresarial" },
      { en: "Legacy modernization", es: "Modernización de sistemas legados" },
    ],
  },
];

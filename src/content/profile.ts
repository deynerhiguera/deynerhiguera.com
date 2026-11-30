import type { Text } from "./types.ts";

export const profile = {
  name: "Deyner Higuera",
  title: {
    en: "Technical Leader · Full-Stack Engineer",
    es: "Líder Técnico · Ingeniero Full Stack",
  } satisfies Text,
  location: {
    en: "Bucaramanga, Colombia · Remote (UTC-5)",
    es: "Bucaramanga, Colombia · Remoto (UTC-5)",
  } satisfies Text,
  github: "https://github.com/deynerhiguera",
  linkedin: "https://www.linkedin.com/in/deyner-santiago-higuera-750878343/",
  about: [
    {
      en: "I'm a technical leader and full-stack engineer based in Bucaramanga, Colombia, working remotely. At Optimal Technology I lead the software factory that serves EMCALI, a public utilities and telecommunications company, coordinating a team of more than 10 people from requirements and architecture to production.",
      es: "Soy líder técnico e ingeniero full stack en Bucaramanga, Colombia, y trabajo de forma remota. En Optimal Technology lidero la fábrica de software que atiende a EMCALI, empresa de servicios públicos y telecomunicaciones, coordinando un equipo de más de 10 personas desde los requerimientos y la arquitectura hasta producción.",
    },
    {
      en: "I build production systems with React, TypeScript, Node.js, NestJS and Java on AWS, with experience in software and cloud architecture, enterprise integration, authentication and application security, and legacy platform modernization.",
      es: "Construyo sistemas productivos con React, TypeScript, Node.js, NestJS y Java sobre AWS, con experiencia en arquitectura de software y nube, integración empresarial, autenticación y seguridad de aplicaciones, y modernización de plataformas legadas.",
    },
    {
      en: "My public-sector work includes EMCALI, Colpensiones, the mayor's offices of Cali and Palmira, and health secretariats.",
      es: "Mi trabajo en el sector público incluye a EMCALI, Colpensiones, las alcaldías de Cali y Palmira, y secretarías de salud.",
    },
  ] satisfies Text[],
} as const;

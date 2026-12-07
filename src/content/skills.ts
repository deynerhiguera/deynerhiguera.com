import type { Text } from "./types.ts";

export type SkillGroup = { id: string; title: Text; items: (string | Text)[] };

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    title: { en: "Languages", es: "Lenguajes" },
    items: ["TypeScript", "JavaScript", "Java (8, 11, 17)", "C# (.NET Core)", "SQL", "Dart"],
  },
  {
    id: "frontend",
    title: { en: "Frontend", es: "Frontend" },
    items: ["React", "Next.js", "Angular", "Flutter"],
  },
  {
    id: "backend",
    title: { en: "Backend", es: "Backend" },
    items: ["Node.js", "NestJS", "Spring Boot", "Enterprise JavaBeans", ".NET Core", "Prisma", "Supabase", "Appwrite"],
  },
  {
    id: "integrations",
    title: { en: "API & integrations", es: "APIs e integraciones" },
    items: [
      "Axios",
      "Postman",
      { en: "Payment integration", es: "Integración de pagos" },
      "Google Auth",
      "NextAuth.js",
    ],
  },
  {
    id: "cloud",
    title: { en: "Cloud & DevOps", es: "Nube y DevOps" },
    items: [
      "AWS (Lambda, API Gateway, S3, EKS, ECS, EC2, RDS, Rekognition)",
      "Docker",
      "Kubernetes",
      "Terraform",
      "Jenkins",
      "GitHub Actions",
      "CI/CD",
      "Serverless",
    ],
  },
  {
    id: "data",
    title: { en: "Databases & data", es: "Bases de datos y datos" },
    items: [
      "Oracle",
      "PostgreSQL",
      "MongoDB",
      "SQL Server",
      "Sybase ASE 16",
      "SSIS",
      { en: "ETL pipelines", es: "Pipelines ETL" },
      { en: "Data modeling", es: "Modelado de datos" },
      "Data warehousing",
    ],
  },
  {
    id: "architecture",
    title: { en: "Architecture", es: "Arquitectura" },
    items: [
      { en: "Microservices", es: "Microservicios" },
      { en: "REST APIs", es: "APIs REST" },
      { en: "Cloud architecture", es: "Arquitectura en la nube" },
      { en: "Legacy modernization", es: "Modernización de sistemas legados" },
      { en: "Enterprise integration", es: "Integración empresarial" },
      { en: "Application security", es: "Seguridad de aplicaciones" },
      { en: "Workflow orchestration", es: "Orquestación de flujos de trabajo" },
    ],
  },
  {
    id: "ai",
    title: { en: "AI & data systems", es: "IA y sistemas basados en datos" },
    items: [
      "Claude",
      "Cursor",
      "Codex",
      { en: "Generative AI", es: "IA generativa" },
      { en: "Recommendation engines", es: "Motores de recomendación" },
      { en: "Applied machine learning", es: "Machine learning aplicado" },
      { en: "Inference pipelines", es: "Pipelines de inferencia" },
    ],
  },
  {
    id: "tools",
    title: { en: "Tools & testing", es: "Herramientas y pruebas" },
    items: ["Git / GitHub", "Figma", "Jest", "React Testing Library"],
  },
];

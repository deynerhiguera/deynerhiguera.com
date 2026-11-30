import type { Text } from "./types.ts";

export const education: { school: string; program: Text; detail: Text }[] = [
  {
    school: "Universidad de Santander (UDES)",
    program: {
      en: "Computer Science and AI Engineering",
      es: "Ingeniería en Ciencias de la Computación e Inteligencia Artificial",
    },
    detail: { en: "Student · ICFES scholarship", es: "Estudiante · Beca ICFES" },
  },
  {
    school: "SENA",
    program: { en: "Software Programming Technician", es: "Técnico en Programación de Software" },
    detail: { en: "2022", es: "2022" },
  },
];

export const certifications = [
  { issuer: "NIIS", name: "X-Road® Service Developer", year: "2026" },
  { issuer: "NIIS", name: "X-Road® Fundamentals", year: "2026" },
] as const;

export const languages: Text[] = [
  { en: "Spanish (native)", es: "Español (nativo)" },
  { en: "English (B2, still learning)", es: "Inglés (B2, sigo aprendiendo)" },
];

export const interests: Text[] = [
  { en: "Basketball in Santander", es: "Baloncesto en Santander" },
  { en: "Learning English", es: "Aprender inglés" },
];

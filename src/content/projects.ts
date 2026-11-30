import type { Text } from "./types.ts";

export type Project = {
  slug: string;
  title: Text;
  summary: Text;
  kind: "client" | "personal";
  context: string;
  stack: string[];
  repository?: string;
  image?: { src: string; width: number; height: number; alt: Text };
  sections: { title: Text; body?: Text; points?: Text[] }[];
};

export const projects: Project[] = [
  {
    slug: "creg-174",
    title: { en: "CREG 174 connection platform", es: "Plataforma de conexión CREG 174" },
    summary: {
      en: "Enterprise workflow platform for EMCALI's self-generation connection process.",
      es: "Plataforma empresarial de flujos de trabajo para la conexión de autogeneración en EMCALI.",
    },
    kind: "client",
    context: "Optimal Technology · EMCALI",
    stack: [],
    sections: [
      {
        title: { en: "Context", es: "Contexto" },
        body: {
          en: "EMCALI, a public utilities and telecommunications company, handles self-generation connection requests under Colombia's CREG 174 regulation.",
          es: "EMCALI, empresa de servicios públicos y telecomunicaciones, gestiona las solicitudes de conexión de autogeneración bajo la regulación colombiana CREG 174.",
        },
      },
      {
        title: { en: "What it automates", es: "Qué automatiza" },
        points: [
          { en: "Capacity validation and reservation", es: "Validación y reserva de capacidad" },
          {
            en: "Customer, contract and grid node checks",
            es: "Verificaciones de cliente, contrato y nodo",
          },
          {
            en: "Document upload with automatic validation and correction cycles",
            es: "Carga de documentos con validación automática y ciclos de subsanación",
          },
          {
            en: "State management, traceability and service deadline control",
            es: "Gestión de estados, trazabilidad y control de ANS",
          },
          { en: "Automatic notifications", es: "Notificaciones automáticas" },
        ],
      },
      {
        title: { en: "Integrations", es: "Integraciones" },
        body: {
          en: "Integrated with the company's core systems and document manager, including a georeferenced view of available capacity and energy system data that feeds connection studies and capacity calculations.",
          es: "Integrada con los sistemas core y el gestor documental de la empresa, incluida la visualización georreferenciada de disponibilidad y datos del sistema de energía para estudios de conexión y cálculos de capacidad.",
        },
      },
    ],
  },
  {
    slug: "earthquake-relief",
    title: { en: "Earthquake billing relief", es: "Alivio de cobros tras el terremoto" },
    summary: {
      en: "Citizen service for residents affected by the 2026 Cali earthquake.",
      es: "Servicio ciudadano para los afectados por el terremoto de Cali en 2026.",
    },
    kind: "client",
    context: "Optimal Technology · EMCALI",
    stack: [],
    sections: [
      {
        title: { en: "Situation", es: "Situación" },
        body: {
          en: "The 2026 earthquake emergency in Cali created high demand from affected residents, under strong time pressure.",
          es: "La emergencia por el terremoto de Cali en 2026 generó una alta demanda de los afectados, bajo una fuerte presión de tiempo.",
        },
      },
      {
        title: { en: "What residents could do", es: "Qué permitía" },
        body: {
          en: "Request the suspension or review of charges for EMCALI's public utility and telecommunications services.",
          es: "Solicitar la suspensión o revisión de cobros de los servicios públicos y de telecomunicaciones de EMCALI.",
        },
      },
      {
        title: { en: "My part", es: "Mi parte" },
        body: {
          en: "I coordinated the accelerated delivery of the service.",
          es: "Coordiné la entrega acelerada del servicio.",
        },
      },
    ],
  },
  {
    slug: "tally",
    title: { en: "Tally", es: "Tally" },
    summary: {
      en: "A personal habit and challenge tracker for macOS, built in public.",
      es: "Un registro personal de hábitos y retos para macOS, construido en público.",
    },
    kind: "personal",
    context: "Open source",
    stack: ["Electron", "React", "TypeScript", "SQLite", "Vitest"],
    repository: "https://github.com/deynerhiguera/tally",
    image: {
      src: "/work/tally/month.png",
      width: 1600,
      height: 1066,
      alt: {
        en: "Tally's month grid, with example data from demo mode",
        es: "Cuadrícula mensual de Tally, con datos de ejemplo del modo demo",
      },
    },
    sections: [
      {
        title: { en: "Why", es: "Por qué" },
        body: {
          en: "I tracked habits on a paper poster and liked seeing the whole month at once. I wanted that view, plus what paper can't do: limits, target times, a 1 to 5 scale and streaks calculated for me.",
          es: "Registraba mis hábitos en un póster de papel y me gustaba ver el mes completo. Quería esa vista y lo que el papel no hace: límites, horas objetivo, una escala de 1 a 5 y rachas calculadas.",
        },
      },
      {
        title: { en: "What it does", es: "Qué hace" },
        points: [
          {
            en: "Tracks habits to build and habits to keep within a limit, with six kinds of targets",
            es: "Registra hábitos por construir y hábitos por limitar, con seis tipos de objetivo",
          },
          {
            en: "Month grid, habit detail with streaks and trends, menu bar progress and a daily reminder",
            es: "Cuadrícula mensual, detalle con rachas y tendencias, progreso en la barra de menú y recordatorio diario",
          },
          {
            en: "Keeps all data on the Mac: no account, no cloud, no tracking",
            es: "Todos los datos quedan en el Mac: sin cuenta, sin nube, sin rastreo",
          },
        ],
      },
      {
        title: { en: "How it's built", es: "Cómo está hecho" },
        body: {
          en: "The business logic is pure TypeScript and the React interface talks to the platform only through a typed contract, so both can be reused with another storage backend.",
          es: "La lógica de negocio es TypeScript puro y la interfaz en React habla con la plataforma solo mediante un contrato tipado, así ambas pueden reutilizarse con otro almacenamiento.",
        },
      },
    ],
  },
  {
    slug: "anki-builder",
    title: { en: "AI Anki card builder", es: "Generador de tarjetas Anki con IA" },
    summary: {
      en: "Highlight an English word on a Mac and get a complete Anki card.",
      es: "Selecciona una palabra en inglés en el Mac y obtén una tarjeta Anki completa.",
    },
    kind: "personal",
    context: "Open source",
    stack: ["Electron", "React", "TypeScript", "OpenAI API", "AnkiConnect"],
    repository: "https://github.com/deynerhiguera/anki-english-deck-generator",
    sections: [
      {
        title: { en: "Why", es: "Por qué" },
        body: {
          en: "I'm learning English. Making good cards by hand was slow, and dictionary examples never sounded like things I would say.",
          es: "Estoy aprendiendo inglés. Crear buenas tarjetas a mano era lento y los ejemplos de diccionario no sonaban a cosas que yo diría.",
        },
      },
      {
        title: { en: "How it works", es: "Cómo funciona" },
        points: [
          {
            en: "A keyboard shortcut captures the selected text from any app",
            es: "Un atajo de teclado captura el texto seleccionado en cualquier aplicación",
          },
          {
            en: "A language model writes the card and quality rules validate it, retrying on failure",
            es: "Un modelo de lenguaje redacta la tarjeta y reglas de calidad la validan, reintentando si falla",
          },
          {
            en: "Audio is generated and the card is saved to Anki with duplicate detection",
            es: "Se genera el audio y la tarjeta se guarda en Anki detectando duplicados",
          },
        ],
      },
    ],
  },
];

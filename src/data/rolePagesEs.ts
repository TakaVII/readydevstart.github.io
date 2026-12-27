/**
 * Páginas de rol en español (Oleada 3, dic 2026).
 *
 * Espejo de las páginas EN en src/pages/career-guide/roles/<disciplina>/<rol>/
 * más el contenido extendido de src/data/roleGuides*.ts, traducido con el
 * proceso de AGENTS.md (traductor, 4 reader sims ciegos, redactor).
 * El nombre del rol queda en inglés, como aparece en las ofertas, con la
 * equivalencia en español visible arriba de cada página.
 */

export interface RolePageEs {
  /** Disciplina de la URL canónica EN, ej. "design". */
  discipline: string;
  /** Nombre de la disciplina en español para la barra lateral. */
  disciplineEs: string;
  /** Slug del rol, igual que en inglés. */
  slug: string;
  /** Nombre del rol en inglés, como en las ofertas. */
  name: string;
  /** Equivalencia en español, ej. "diseñador de juegos". */
  esName: string;
  /** Title SEO en español, orientado a búsqueda. */
  title: string;
  /** Meta description en español. */
  description: string;
  /** Párrafo "Sobre este rol". */
  about: string;
  responsibilities: string[];
  salaries: { name: string; url: string }[];
  resources: { name: string; url: string }[];
  books: { name: string; url: string }[];
  tools: string[];
  steps: { title: string; body: string }[];
  skills: { title: string; body: string }[];
  portfolio: string[];
  portfolioTitle?: string;
  portfolioIntro?: string;
  faqs: { question: string; answer: string }[];
}

import { animationAudioEs } from "./rolePagesEs/animation-audio";
import { artEs } from "./rolePagesEs/art";
import { designQaInfraEs } from "./rolePagesEs/design-qa-infra";
import { marketingEs } from "./rolePagesEs/marketing";
import { productionBusinessEs } from "./rolePagesEs/production-business";
import { programmingEs } from "./rolePagesEs/programming";

export const rolePagesEs: RolePageEs[] = [
  ...animationAudioEs,
  ...artEs,
  ...designQaInfraEs,
  ...marketingEs,
  ...productionBusinessEs,
  ...programmingEs,
];

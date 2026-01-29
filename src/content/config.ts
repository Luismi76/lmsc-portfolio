import { defineCollection, z } from "astro:content";

/* ====== Proyectos ====== */
export const proyectoSchema = z.object({
  title: z.string(),
  excerpt: z.string(),
  tech: z.array(z.string()).min(1, "Debes indicar al menos 1 tecnología"),
  image: z.string().optional(),
  demo: z.string().url().optional(),
  repo: z.string().url().optional(),
  status: z.enum(["online", "offline"]).default("online"),
});
const proyectos = defineCollection({ type: "content", schema: proyectoSchema });

/* ====== Cursos ======
   Ampliado para encajar con la página de detalle:
   - `resumen` (string)
   - `duracion` (string) ó `horas` (legacy, number)
   - `nivel` (string)
   - `requisitos` (string[])
*/
export const cursoSchema = z.object({
  title: z.string(),
  resumen: z.string(),
  // acepta cualquiera de los dos: `duracion` moderno o `horas` legacy
  duracion: z.string().optional(),
  horas: z.number().optional(),
  nivel: z.string().optional(),
  requisitos: z.array(z.string()).optional(),
});
const cursos = defineCollection({ type: "content", schema: cursoSchema });

/* ====== Blog ======
   Nueva colección (sustituye a `posts`) compatible con las páginas /blog
*/
const blog = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    excerpt: z.string().max(280),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    cover: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { proyectos, cursos, blog };

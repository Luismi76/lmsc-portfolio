import { defineCollection, z } from 'astro:content';

export const proyectoSchema = z.object({
  title: z.string(),
  excerpt: z.string(),
  tech: z.array(z.string()).min(1, 'Debes indicar al menos 1 tecnología'),
  demo: z.string().url().optional(),
  repo: z.string().url().optional(),
  status: z.enum(['online', 'offline']).default('online')
});

export const cursoSchema = z.object({
  title: z.string(),
  resumen: z.string(),
  horas: z.number(),
  nivel: z.string()
});

const proyectos = defineCollection({ type: 'content', schema: proyectoSchema });
const cursos = defineCollection({ type: 'content', schema: cursoSchema });
const posts = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.string(),
    tags: z.array(z.string()).default([])
  })
});

export const collections = { proyectos, cursos, posts };

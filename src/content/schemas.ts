import { z } from 'zod';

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
import { describe, it, expect } from 'vitest';
import { proyectoSchema, cursoSchema } from '../src/content/schemas';

describe('Schemas locales de contenido', () => {
  it('proyectoSchema acepta un frontmatter válido', () => {
    const valid = proyectoSchema.safeParse({
      title: 'Demo',
      excerpt: 'Ejemplo',
      tech: ['Astro', 'Tailwind'],
      demo: 'https://ejemplo.com',
      repo: 'https://github.com/user/repo',
      status: 'online'
    });
    expect(valid.success).toBe(true);
  });

  it('proyectoSchema rechaza tech vacío', () => {
    const invalid = proyectoSchema.safeParse({ title: 'X', excerpt: 'Y', tech: [] });
    expect(invalid.success).toBe(false);
  });

  it('cursoSchema acepta un frontmatter válido', () => {
    const valid = cursoSchema.safeParse({
      title: 'UF1351',
      resumen: 'Unidad',
      horas: 90,
      nivel: 'Intermedio'
    });
    expect(valid.success).toBe(true);
  });

  it('cursoSchema rechaza horas no numérico', () => {
    const invalid = cursoSchema.safeParse({
      title: 'UF',
      resumen: 'U',
      horas: '90' as unknown as number,
      nivel: 'Básico'
    });
    expect(invalid.success).toBe(false);
  });
});
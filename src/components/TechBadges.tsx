import * as React from 'react';

export interface TechBadgesProps {
  /** Lista de tecnologías a pintar */
  items: ReadonlyArray<string>;
  /** Máximo de chips visibles antes de mostrar +N (por defecto 4) */
  max?: number;
  /** Clases extra para el <ul> contenedor */
  ulClassName?: string;
  /** Clases extra para cada <li> chip */
  liClassName?: string;
  /** Clases extra para el contador +N */
  counterClassName?: string;
}

/**
 * Componente de chips de tecnología, 100% tipado.
 * Uso en .astro:
 *   ---
 *   import TechBadges from '@/components/TechBadges';
 *   const tech = ['Astro','Tailwind','Vercel','TypeScript','Resend'];
 *   ---
 *   <TechBadges items={tech} max={4} ulClassName="flex flex-wrap gap-2 mt-3" />
 */
const TechBadges: React.FC<TechBadgesProps> = ({
  items,
  max = 4,
  ulClassName = 'flex flex-wrap gap-2',
  liClassName = 'text-[11px] px-2 py-1 rounded-full bg-gray-100',
  counterClassName = 'text-[11px] px-2 py-1 rounded-full bg-gray-50',
}) => {
  const safeItems: string[] = Array.isArray(items) ? items.map(String) : [];
  const shown = safeItems.slice(0, Math.max(0, max));
  const extra = Math.max(0, safeItems.length - shown.length);

  return (
    <ul className={ulClassName}>
      {shown.map((t, idx) => (
        <li key={`${t}-${idx}`} className={liClassName}>
          {t}
        </li>
      ))}
      {extra > 0 && (
        <li className={counterClassName}>+{extra}</li>
      )}
    </ul>
  );
};

export default TechBadges;

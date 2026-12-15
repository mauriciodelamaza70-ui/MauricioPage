'use client';

import { usePathname } from 'next/navigation';

/** Páginas cuyo pie muestra su licencia en lugar de "Todos los derechos reservados". */
const LICENSED_PAGES: Record<string, { year: number; name: string; url: string }> = {
  '/revista/narrativa-como-sustituto-de-la-razon': {
    year: 2026,
    name: 'CC BY-NC-ND 4.0',
    url: 'https://creativecommons.org/licenses/by-nc-nd/4.0/',
  },
};

export function FooterCopyright() {
  const pathname = usePathname();
  const license = LICENSED_PAGES[pathname.replace(/\/$/, '')];

  if (license) {
    return (
      <p>
        &copy; {license.year} Mauricio de la Maza-Benignos.{' '}
        <a
          href={license.url}
          target="_blank"
          rel="license noopener noreferrer"
          className="hover:text-accent transition-colors"
        >
          {license.name}
        </a>
      </p>
    );
  }

  return (
    <p>&copy; {new Date().getFullYear()} Mauricio de la Maza-Benignos. Todos los derechos reservados.</p>
  );
}

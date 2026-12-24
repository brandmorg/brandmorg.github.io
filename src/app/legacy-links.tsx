'use client';

import { useEffect } from 'react';
import { chapters } from '../content';

const legacyPaths = new Map([
  ...chapters.map(({ slug }): [string, string] => [`#/${slug}`, `/${slug}/`]),
  ['#/about', '/about/'],
  ['#/', '/']
]);

export function LegacyLinks() {
  useEffect(() => {
    function redirect() {
      const path = legacyPaths.get(window.location.hash);
      if (path) window.location.replace(path + window.location.search);
    }

    redirect();
    window.addEventListener('hashchange', redirect);
    return () => window.removeEventListener('hashchange', redirect);
  }, []);

  return null;
}

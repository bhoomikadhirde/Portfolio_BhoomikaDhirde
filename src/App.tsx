import { lazy, Suspense } from 'react';
import { parseHash } from './router/routes';
import { useHashRoute } from './router/useHashRoute';
import { ProfessionalPage } from './modes/professional/ProfessionalPage';

// Code-split: the Professional route never downloads the cover or the magical book.
const loadCover = () => import('./components/Book/Cover');
const loadMagical = () => import('./modes/magical/MagicalPage');

// Start fetching the active lazy route chunk immediately, before React's first Suspense pass.
const initialRoute = typeof window !== 'undefined' ? parseHash(window.location.hash) : { name: 'cover' as const };
if (initialRoute.name === 'cover') void loadCover();
else if (initialRoute.name === 'magic') void loadMagical();

const Cover = lazy(loadCover);
const MagicalPage = lazy(loadMagical);

export function App() {
  const route = useHashRoute();

  return (
    // Book routes get a dark fallback so moving between them never flashes light.
    <Suspense fallback={<div className={`route-loading ${route.name === 'pro' ? '' : 'route-loading--dark'}`} />}>
      {route.name === 'pro' && <ProfessionalPage section={route.section} />}
      {route.name === 'magic' && <MagicalPage chapter={route.chapter} />}
      {route.name === 'cover' && <Cover />}
    </Suspense>
  );
}

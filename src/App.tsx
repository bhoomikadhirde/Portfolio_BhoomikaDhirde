import { lazy, Suspense } from 'react';
import { useHashRoute } from './router/useHashRoute';
import { ProfessionalPage } from './modes/professional/ProfessionalPage';

// Code-split: the Professional route never downloads the cover or the magical book.
const Cover = lazy(() => import('./components/Book/Cover'));
const MagicalPage = lazy(() => import('./modes/magical/MagicalPage'));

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

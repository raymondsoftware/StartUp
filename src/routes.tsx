import { RouteObject } from 'react-router';
import HomePage from './pages/index';
import ContactPage from './pages/contact';
import SolutionsPage from './pages/solutions';
// Eager import so renderToString doesn't hit a Suspense boundary on 404 routes
// and abort to client rendering. The prod 404 page is tiny; the dev-tools
// variant stays lazy because it pulls in dev-only code we don't want in
// production bundles.
import ProdNotFoundPage from './pages/_404';

const NotFoundPage = ProdNotFoundPage;

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <HomePage />,
  },
  {
    path: '/solutions',
    element: <SolutionsPage />,
  },
  {
    path: '/contact',
    element: <ContactPage />,
  },
  {
    id: 'not-found',
    path: '*',
    element: <NotFoundPage />,
  },
];

// Types for type-safe navigation
export type Path = '/' | '/contact' | '/solutions';

export type Params = Record<string, string | undefined>;

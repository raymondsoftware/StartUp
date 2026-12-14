import { type RouteObject } from 'react-router';
import HomePage from './pages/index';
import ContactPage from './pages/contact';
import SolutionsPage from './pages/solutions';
import NotFoundPage from './pages/_404';

export const routes: RouteObject[] = [
  { path: '/', element: <HomePage /> },
  { path: '/solutions', element: <SolutionsPage /> },
  { path: '/contact', element: <ContactPage /> },
  { id: 'not-found', path: '*', element: <NotFoundPage /> },
];

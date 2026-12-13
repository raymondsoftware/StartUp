import { Outlet, RouterProvider, createBrowserRouter } from 'react-router';
import CookieBanner from './components/CookieBanner';
import RootLayout from './layouts/RootLayout';
import { routes } from './routes';

const router = createBrowserRouter([{ element: <RootLayout><Outlet /></RootLayout>, children: routes }]);
export default function App() { return <><RouterProvider router={router} /><CookieBanner /></>; }

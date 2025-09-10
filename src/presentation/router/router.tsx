
import { Navigate, createBrowserRouter } from 'react-router-dom';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { menuRoutes } from './menu-routes';

export const router = createBrowserRouter([
    {
        path: "/",
        element: <DashboardLayout />,
        children: [
            ...menuRoutes.map(route => ({
                path: route.to,
                element: route.component
            })),
            {
                path: "*",
                element: <div>404 Not Found</div>
            },
            {
                path: "",
                element: <Navigate to={menuRoutes[0].to} />
            }
        ]
    }
])

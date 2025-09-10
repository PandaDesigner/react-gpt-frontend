import { router } from '@/presentation';
import { RouterProvider } from 'react-router-dom';
import { ThemeProvider } from './provider/theme-provider';


export default function ReactGPT() {
    return (
        <ThemeProvider defaultTheme="light" storageKey="vite-ui-theme">
            <RouterProvider router={router} />
        </ThemeProvider>

    )
}

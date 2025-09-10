import { useTheme } from "@/provider/theme-provider";
import { LogOut, Menu, Moon, Sun, X } from "lucide-react";
import { useState } from "react";
import { Outlet } from "react-router-dom";
import { SidebarMenuItem } from '../components/sidebar/sidebar-menu-item';
import { menuRoutes } from '../router/menu-routes';

export const DashboardLayout = () => {
    const { theme, setTheme } = useTheme();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const toggleTheme = () => {
        setTheme(theme === "dark" ? "light" : "dark");
    };

    const toggleSidebar = () => {
        setIsSidebarOpen(!isSidebarOpen);
    };

    return (
        <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 dark:from-slate-950 dark:via-purple-950 dark:to-slate-950">
            {/* Header móvil */}
            <header className="sm:hidden flex items-center justify-between p-4 bg-black/20 backdrop-blur-sm border-b border-white/10 h-full">
                <h1 className="font-bold text-xl bg-gradient-to-r from-white to-purple-300 bg-clip-text text-transparent">
                    ReactGPT<span className="text-purple-400">.</span>
                </h1>
                <div className="flex items-center gap-2">
                    <button
                        onClick={toggleTheme}
                        className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                        aria-label="Cambiar tema"
                    >
                        {theme === "dark" ? (
                            <Sun className="w-5 h-5 text-yellow-400" />
                        ) : (
                            <Moon className="w-5 h-5 text-blue-400" />
                        )}
                    </button>
                    <button
                        onClick={toggleSidebar}
                        className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                        aria-label="Abrir menú"
                    >
                        <Menu className="w-5 h-5 text-white" />
                    </button>
                </div>
            </header>

            <main className="flex flex-row">
                {/* Sidebar */}
                <nav className={`
                    fixed sm:relative z-50 sm:z-auto
                    ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} sm:translate-x-0
                    transition-transform duration-300 ease-in-out
                    flex flex-col w-80 sm:w-[370px] h-screen sm:min-h-[calc(100vh-3.0rem)] 
                    bg-black/30 backdrop-blur-xl border-r border-white/10
                    p-6 sm:ml-5 sm:mt-7 sm:rounded-3xl sm:h-[calc(100vh-3.5rem)]
                `}>
                    {/* Header del sidebar */}
                    <div className="flex items-center justify-between mb-1">
                        <h1 className="font-bold text-2xl lg:text-3xl bg-gradient-to-r from-white via-purple-200 to-purple-300 bg-clip-text text-transparent">
                            ReactGPT<span className="text-purple-400">.</span>
                        </h1>
                        <button
                            onClick={toggleSidebar}
                            className="sm:hidden p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                            aria-label="Cerrar menú"
                        >
                            <X className="w-5 h-5 text-white" />
                        </button>
                    </div>

                    {/* Saludo */}
                    <div className="mb-1">
                        <span className="text-xl text-white/90">¡Bienvenido!</span>
                        <p className="text-sm text-white/60 mt-1">¿En qué puedo ayudarte hoy?</p>
                    </div>

                    <div className="border-white/20 border-t my-4" />

                    {/* Menú de navegación */}
                    <div className="flex-1 space-y-1 overflow-x-hidden overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']">
                        <h3 className="text-sm font-medium text-white/70 uppercase tracking-wider mb-3">
                            Navegación
                        </h3>
                        {menuRoutes.map((item) => (
                            <SidebarMenuItem key={item.to} item={item} />
                        ))}
                    </div>

                    {/* Controles inferiores */}
                    <div className="mt-auto space-y-3">
                        <div className="border-white/20 border-t pt-4" />

                        {/* Toggle de tema */}
                        <button
                            onClick={toggleTheme}
                            className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-white/80 hover:text-white hover:bg-white/10 transition-all duration-200 group"
                            aria-label="Cambiar tema"
                        >
                            {theme === "dark" ? (
                                <Sun className="w-5 h-5 text-yellow-400 group-hover:scale-110 transition-transform" />
                            ) : (
                                <Moon className="w-5 h-5 text-blue-400 group-hover:scale-110 transition-transform" />
                            )}
                            <span className="font-medium">
                                {theme === "dark" ? "Modo Claro" : "Modo Oscuro"}
                            </span>
                        </button>

                        {/* Cerrar sesión */}
                        <button className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-all duration-200 group">
                            <LogOut className="w-5 h-5 group-hover:scale-110 transition-transform" />
                            <span className="font-medium">Cerrar Sesión</span>
                        </button>
                    </div>
                </nav>

                {/* Overlay para móvil */}
                {isSidebarOpen && (
                    <div
                        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 sm:hidden"
                        onClick={toggleSidebar}
                        aria-label="Cerrar menú"
                    />
                )}

                {/* Contenido principal */}
                <section className="flex-1 flex flex-col min-h-screen sm:min-h-[calc(100vh-3.5rem)] mx-3 sm:mx-6 sm:mt-7">
                    {/* Header del contenido principal */}
                    <div className="hidden sm:flex items-center justify-between mb-6 px-6 py-4 bg-black/20 backdrop-blur-sm rounded-2xl border border-white/10">
                        <div>
                            <h2 className="text-xl font-semibold text-white">Dashboard</h2>
                            <p className="text-sm text-white/60">Gestiona tus conversaciones con IA</p>
                        </div>
                        <button
                            onClick={toggleTheme}
                            className="p-3 rounded-xl bg-white/10 hover:bg-white/20 transition-colors group"
                            aria-label="Cambiar tema"
                        >
                            {theme === "dark" ? (
                                <Sun className="w-5 h-5 text-yellow-400 group-hover:scale-110 transition-transform" />
                            ) : (
                                <Moon className="w-5 h-5 text-blue-400 group-hover:scale-110 transition-transform" />
                            )}
                        </button>
                    </div>

                    {/* Área de contenido */}
                    <div className="flex-1 bg-black/20 backdrop-blur-sm rounded-2xl border border-white/10 p-6 overflow-hidden">
                        <div className="h-full overflow-auto">
                            <Outlet />
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
};

import { useEffect, useState } from 'react';
import type { Vehiculos } from './Tipos'
import VehiculosManager from './vehiculos/VehiculosManager'
import { api } from './api';

export default function App() {
    const [vehiculos, setVehiculos] = useState<Vehiculos>([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [recargar, setRecargar] = useState(0);

    useEffect(() => {
        const controller = new AbortController();

        async function cargar() {
            setCargando(true);
            setError(null);
            try {
                const datos = await api.listar(controller.signal);
                setVehiculos(datos);
            } catch (err) {
                if (err instanceof Error && err.name !== "AbortError") {
                    setError(err.message);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setCargando(false);
                }
            }
        }

        void cargar();
        return () => controller.abort();
    }, [recargar]);

    return (
        <div className="min-h-screen bg-slate-100 text-slate-900 flex flex-col">
            <header className="bg-white border-b border-slate-200 shadow-sm py-4 px-6">
                <div className="mx-auto w-full max-w-5xl flex items-center justify-between">
                    <div>
                        <h1 className="text-xl font-bold text-slate-900 tracking-tight">Gestión de Taller</h1>
                        <p className="text-xs text-slate-500">Sistema de Control de Vehículos</p>
                    </div>
                </div>
            </header>

            <main className="mx-auto w-full max-w-5xl px-4 py-8 flex-1">
                {cargando && (
                    <div className="flex flex-col items-center justify-center py-16" role="status" aria-busy="true">
                        <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-3"></div>
                        <p className="text-sm font-medium text-slate-600">Cargando vehículos...</p>
                    </div>
                )}

                {error && (
                    <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center max-w-lg mx-auto shadow-sm" role="alert">
                        <svg className="w-10 h-10 text-red-500 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                        <h2 className="text-base font-bold text-red-900 mb-1">Error al conectar con el servidor</h2>
                        <p className="text-sm text-red-700 mb-4">{error}</p>
                        <button
                            type="button"
                            onClick={() => setRecargar(r => r + 1)}
                            className="px-4 py-2 bg-blue-600 text-white font-medium text-sm rounded-lg shadow-sm hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-colors duration-200"
                        >
                            Reintentar
                        </button>
                    </div>
                )}

                {!cargando && !error && <VehiculosManager datos={vehiculos} />}
            </main>

            <footer className="bg-white border-t border-slate-200 py-4 text-center text-xs text-slate-500">
                Gestión de Vehículos &bull; Tailwind CSS &bull; React
            </footer>
        </div>
    )
}

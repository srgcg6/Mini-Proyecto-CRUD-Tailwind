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
        <div style={{ fontFamily: "Arial" }}>
            <h2>Taller</h2>
            <h3>Vehículos</h3>
            {cargando && <p>Cargando vehículos...</p>}
            {error && (
                <div>
                    <p>Error al cargar datos: {error}</p>
                    <button onClick={() => setRecargar(r => r + 1)}>Reintentar</button>
                </div>
            )}
            {!cargando && !error && <VehiculosManager datos={vehiculos} />}
        </div>
    )
}

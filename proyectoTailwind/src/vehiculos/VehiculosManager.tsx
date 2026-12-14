import { useEffect, useState } from 'react'
import VehiculosTable from './VehiculosTable'
import VehiculosForm from './VehiculosForm'
import type { VehiculoNuevo, Vehiculos } from '../Tipos'
import Buscador from '../Buscador'
import { api } from '../api'
import VehiculosCard from './VehiculosCard'

type VehiculosFormProps = {
    datos: Vehiculos,
}

export default function VehiculosManager({ datos }: VehiculosFormProps) {
    const [busqueda, setBusqueda] = useState<string>("")
    const [modoEdicion, setModoEdicion] = useState<number | null>(null)
    const [vehiculos, setVehiculos] = useState<Vehiculos>(datos)
    const [modoTabla, setModoTabla] = useState<boolean>(true)
    const [notificacion, setNotificacion] = useState<string | null>(null)

    useEffect(() => {
        setVehiculos(datos)
    }, [datos])

    useEffect(() => {
        if (notificacion) {
            const timer = setTimeout(() => setNotificacion(null), 4000);
            return () => clearTimeout(timer);
        }
    }, [notificacion]);

    const vehiculosFiltrados = busqueda !== ""
        ? vehiculos.filter(vehiculo =>
            vehiculo.matricula.toLowerCase().includes(busqueda.toLowerCase()) ||
            vehiculo.marca.toLowerCase().includes(busqueda.toLowerCase()) ||
            vehiculo.modelo.toLowerCase().includes(busqueda.toLowerCase())
        )
        : vehiculos

    const vehiculoEditandose = modoEdicion !== null ? vehiculos.find(vehiculo => vehiculo.id === modoEdicion) : undefined;

    async function anadir(nuevoVehiculo: VehiculoNuevo) {
        try {
            const vehiculoCreado = await api.crear(nuevoVehiculo)
            setVehiculos(vehiculosActuales => [...vehiculosActuales, vehiculoCreado])
            setNotificacion(`Vehículo ${vehiculoCreado.matricula} añadido con éxito.`)
        } catch (err) {
            console.error("Error al añadir vehículo:", err)
            throw err;
        }
    }

    async function borrar(id: number) {
        const vehiculoABorrar = vehiculos.find(v => v.id === id);
        const mensaje = vehiculoABorrar
            ? `¿Está seguro de que desea eliminar el vehículo con matrícula ${vehiculoABorrar.matricula}?`
            : "¿Está seguro de eliminar este vehículo?";

        if (!window.confirm(mensaje)) return;

        try {
            await api.eliminar(id)
            setVehiculos(vehiculosActuales => vehiculosActuales.filter(vehiculo => vehiculo.id !== id))
            setNotificacion("Vehículo eliminado correctamente.")
            if (modoEdicion === id) setModoEdicion(null);
        } catch (err) {
            console.error("Error al borrar vehículo:", err)
            setNotificacion("Error al eliminar el vehículo.")
        }
    }

    async function editar(id: number, datosGuardar: VehiculoNuevo) {
        try {
            const vehiculoActualizado = await api.actualizar(id, datosGuardar)
            setVehiculos(vehiculosActuales => vehiculosActuales.map(vehiculo => vehiculo.id === id
                ? vehiculoActualizado
                : vehiculo
            ))
            setNotificacion(`Vehículo ${vehiculoActualizado.matricula} actualizado correctamente.`)
        } catch (err) {
            console.error("Error al editar vehículo:", err)
            throw err;
        }
    }

    return (
        <div className="space-y-6">
            {notificacion && (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 rounded-xl shadow-sm flex items-center justify-between text-sm" role="status" aria-live="polite">
                    <div className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-emerald-600 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                        <span>{notificacion}</span>
                    </div>
                    <button
                        type="button"
                        onClick={() => setNotificacion(null)}
                        className="text-emerald-700 hover:text-emerald-900 font-bold text-base px-2"
                        aria-label="Cerrar notificación"
                    >
                        &times;
                    </button>
                </div>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900">Listado de Vehículos</h2>
                    <p className="text-sm text-slate-500">Gestione el inventario y estado del taller mecánico.</p>
                </div>
                {modoEdicion !== null && (
                    <button
                        type="button"
                        onClick={() => setModoEdicion(null)}
                        className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-colors duration-200 self-start sm:self-auto"
                    >
                        Cancelar edición
                    </button>
                )}
            </div>

            <VehiculosForm
                key={modoEdicion ?? "nueva"}
                inicial={vehiculoEditandose}
                modo={modoEdicion !== null ? "editar" : "crear"}
                onSubmit={async datosForm => {
                    if (modoEdicion !== null) {
                        await editar(modoEdicion, datosForm);
                    } else {
                        await anadir(datosForm);
                    }
                    setModoEdicion(null);
                }}
                onCancel={() => setModoEdicion(null)}
            />

            <section aria-label="Acciones" className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <Buscador value={busqueda} onChange={setBusqueda} placeholder="Buscar por matrícula, marca o modelo..." />
                    <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                        <button
                            type="button"
                            onClick={() => setModoTabla(valor => !valor)}
                            className="inline-flex items-center justify-center px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-colors duration-200 shadow-sm"
                            aria-label="Cambiar vista entre tabla y tarjetas"
                        >
                            <svg className="w-4 h-4 mr-2 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                {modoTabla ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                                )}
                            </svg>
                            Ver en modo {modoTabla ? "tarjetas" : "tabla"}
                        </button>
                    </div>
                </div>
            </section>

            {vehiculosFiltrados.length > 0 ? (
                modoTabla ? (
                    <VehiculosTable vehiculos={vehiculosFiltrados} onEditar={setModoEdicion} onBorrar={borrar} />
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {vehiculosFiltrados.map(vehiculo => (
                            <VehiculosCard vehiculo={vehiculo} onEditar={setModoEdicion} onBorrar={borrar} key={vehiculo.id} />
                        ))}
                    </div>
                )
            ) : (
                <div className="bg-white border border-slate-200 rounded-xl p-12 text-center shadow-sm" role="status">
                    <svg className="w-12 h-12 text-slate-300 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                    <h3 className="text-base font-bold text-slate-900 mb-1">
                        {busqueda !== "" ? "Sin resultados para la búsqueda" : "No hay vehículos registrados"}
                    </h3>
                    <p className="text-sm text-slate-500 mb-4">
                        {busqueda !== "" ? `No se encontraron vehículos que coincidan con "${busqueda}".` : "Añada un nuevo vehículo utilizando el formulario superior."}
                    </p>
                    {busqueda !== "" && (
                        <button
                            type="button"
                            onClick={() => setBusqueda("")}
                            className="px-4 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-colors duration-200"
                        >
                            Limpiar búsqueda
                        </button>
                    )}
                </div>
            )}
        </div>
    )
}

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

    useEffect(() => {
        setVehiculos(datos)
    }, [datos])

    const vehiculosFiltrados = busqueda !== ""
        ? vehiculos.filter(vehiculo => vehiculo.matricula.toLowerCase().includes(busqueda.toLowerCase()))
        : vehiculos

    const vehiculoEditandose = modoEdicion !== null ? vehiculos.find(vehiculo => vehiculo.id === modoEdicion) : undefined;

    async function anadir(nuevoVehiculo: VehiculoNuevo) {
        try {
            const vehiculoCreado = await api.crear(nuevoVehiculo)
            setVehiculos(vehiculosActuales => [...vehiculosActuales, vehiculoCreado])
        } catch (err) {
            console.error("Error al añadir vehículo:", err)
        }
    }

    async function borrar(id: number) {
        try {
            await api.eliminar(id)
            setVehiculos(vehiculosActuales => vehiculosActuales.filter(vehiculo => vehiculo.id !== id))
        } catch (err) {
            console.error("Error al borrar vehículo:", err)
        }
    }

    async function editar(id: number, datosGuardar: VehiculoNuevo) {
        try {
            const vehiculoActualizado = await api.actualizar(id, datosGuardar)
            setVehiculos(vehiculosActuales => vehiculosActuales.map(vehiculo => vehiculo.id === id
                ? vehiculoActualizado
                : vehiculo
            ))
        } catch (err) {
            console.error("Error al editar vehículo:", err)
        }
    }

    return (
        <div>
            <Buscador value={busqueda} onChange={setBusqueda} placeholder={"Buscar por matrícula..."} />
            <VehiculosForm
                key={modoEdicion ?? "nueva"}
                inicial={vehiculoEditandose}
                modo={modoEdicion ? "editar" : "crear"}
                onSubmit={datosForm => {
                    if (modoEdicion !== null) {
                        void editar(modoEdicion, datosForm);
                    } else {
                        void anadir(datosForm);
                    }
                    setModoEdicion(null);
                }}
                onCancel={() => setModoEdicion(null)} />
            <div>
                <button onClick={() => setModoTabla(valor => !valor)} style={{marginBottom: 10}} >Cambiar a modo {modoTabla? "card" : "tabla"}</button>
            </div>
            {
                modoTabla
                ? <VehiculosTable vehiculos={vehiculosFiltrados} onEditar={setModoEdicion} onBorrar={borrar} />
                : vehiculosFiltrados.map(vehiculo => (
                    <VehiculosCard vehiculo={vehiculo} onEditar={setModoEdicion} onBorrar={borrar} key={vehiculo.id} />
                ))
            }
            
            {busqueda !== "" && vehiculosFiltrados.length === 0 && <p>Sin resultados.</p>}
        </div>
    )
}

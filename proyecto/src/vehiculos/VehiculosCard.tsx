import type { Vehiculo } from '../Tipos'

type VehiculosCardProps = {
    vehiculo: Vehiculo,
    onEditar: (id: number) => void,
    onBorrar: (id: number) => void
}

export default function VehiculosCard({vehiculo, onEditar, onBorrar}: VehiculosCardProps) {
    return (
        <div>
            <h2>{vehiculo.matricula} - {vehiculo.marca} {vehiculo.modelo}</h2>
            <p>Matrícula: {vehiculo.matricula}</p>
            <p>Marca y modelo: {vehiculo.marca} {vehiculo.modelo}</p>
            <p>Año: {vehiculo.anio}</p>
            <p>Kilometraje: {vehiculo.kilometraje}km</p>
            <p>Color: {vehiculo.color}</p>
            <div style={{display: "flex", gap: 10}}>
                <button type="button" onClick={() => onEditar(vehiculo.id)}>Editar</button>
                <button type="button" onClick={() => onBorrar(vehiculo.id)}>Borrar</button>
            </div>
        </div>
    )
}

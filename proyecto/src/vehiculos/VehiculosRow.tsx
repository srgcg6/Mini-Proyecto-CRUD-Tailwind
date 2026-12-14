import type { Vehiculo } from '../Tipos'

type VehiculosRowProps = {
    vehiculo: Vehiculo,
    indice: number,
    onEditar: (id: number) => void,
    onBorrar: (id: number) => void
}

export default function VehiculosRow({vehiculo, indice, onEditar, onBorrar}: VehiculosRowProps) {
    return (
        <>
            <tr>
                <td>{indice}</td>
                <td>{vehiculo.matricula}</td>
                <td>{vehiculo.marca} {vehiculo.modelo}</td>
                <td>{vehiculo.anio}</td>
                <td>{vehiculo.kilometraje}</td>
                <td>{vehiculo.color}</td>
                <td>
                    <button type="button" onClick={() => onEditar(vehiculo.id)}>Editar</button>
                    <button type="button" onClick={() => onBorrar(vehiculo.id)}>Borrar</button>
                </td>
            </tr>
        </>
    )
}

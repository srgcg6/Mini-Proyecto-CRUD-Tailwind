import type { Vehiculos } from '../Tipos'
import VehiculosRow from './VehiculosRow'

type VehiculosTableProps = {
    vehiculos: Vehiculos,
    onEditar: (id: number) => void,
    onBorrar: (id: number) => void
}

export default function VehiculosTable({ vehiculos, onEditar, onBorrar }: VehiculosTableProps) {
    return (
        <table style={{ border: "1px solid black", borderCollapse: "collapse", width: "50%" }}>
            <thead>
                <tr style={{ border: "1px solid black" }}>
                    <th>#</th>
                    <th>Matrícula</th>
                    <th>Marca y modelo</th>
                    <th>Año</th>
                    <th>Kilometraje</th>
                    <th>Color</th>
                    <th></th>
                </tr>
            </thead>
            <tbody>
                {vehiculos.map((vehiculo, indice) => (
                    <VehiculosRow
                        indice={indice + 1}
                        vehiculo={vehiculo}
                        onBorrar={onBorrar}
                        onEditar={onEditar}
                        key={vehiculo.id}
                    />
                ))}
            </tbody>
        </table>
    )
}

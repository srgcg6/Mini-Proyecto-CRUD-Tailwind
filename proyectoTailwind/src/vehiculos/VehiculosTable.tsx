import type { Vehiculos } from '../Tipos'
import VehiculosRow from './VehiculosRow'

type VehiculosTableProps = {
    vehiculos: Vehiculos,
    onEditar: (id: number) => void,
    onBorrar: (id: number) => void
}

export default function VehiculosTable({ vehiculos, onEditar, onBorrar }: VehiculosTableProps) {
    return (
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm text-slate-700">
                    <thead className="bg-slate-200 text-slate-800 font-semibold uppercase tracking-wider text-xs border-b border-slate-300">
                        <tr>
                            <th scope="col" className="px-4 py-3.5">#</th>
                            <th scope="col" className="px-4 py-3.5">Matrícula</th>
                            <th scope="col" className="px-4 py-3.5">Marca y modelo</th>
                            <th scope="col" className="px-4 py-3.5">Año</th>
                            <th scope="col" className="px-4 py-3.5">Kilometraje</th>
                            <th scope="col" className="px-4 py-3.5">Color</th>
                            <th scope="col" className="px-4 py-3.5 text-right">Acciones</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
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
            </div>
        </div>
    )
}

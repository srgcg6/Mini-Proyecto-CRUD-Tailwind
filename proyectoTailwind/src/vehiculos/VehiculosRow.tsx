import type { Vehiculo } from '../Tipos'

type VehiculosRowProps = {
    vehiculo: Vehiculo,
    indice: number,
    onEditar: (id: number) => void,
    onBorrar: (id: number) => void
}

export default function VehiculosRow({ vehiculo, indice, onEditar, onBorrar }: VehiculosRowProps) {
    return (
        <tr className="even:bg-slate-50 hover:bg-slate-100 transition-colors duration-150 border-b border-slate-200 text-sm">
            <td className="px-4 py-3 font-medium text-slate-500">{indice}</td>
            <td className="px-4 py-3">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                    {vehiculo.matricula}
                </span>
            </td>
            <td className="px-4 py-3 font-medium text-slate-900">{vehiculo.marca} {vehiculo.modelo}</td>
            <td className="px-4 py-3 text-slate-600">{vehiculo.anio}</td>
            <td className="px-4 py-3 text-slate-600">{vehiculo.kilometraje.toLocaleString()} km</td>
            <td className="px-4 py-3">
                <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border border-slate-200 bg-white text-slate-700 shadow-xs">
                    {vehiculo.color}
                </span>
            </td>
            <td className="px-4 py-3 text-right">
                <div className="flex items-center justify-end gap-2">
                    <button
                        type="button"
                        onClick={() => onEditar(vehiculo.id)}
                        className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-colors duration-200"
                        aria-label={`Editar vehículo ${vehiculo.matricula}`}
                    >
                        Editar
                    </button>
                    <button
                        type="button"
                        onClick={() => onBorrar(vehiculo.id)}
                        className="px-3 py-1.5 text-xs font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 transition-colors duration-200 shadow-sm"
                        aria-label={`Borrar vehículo ${vehiculo.matricula}`}
                    >
                        Eliminar
                    </button>
                </div>
            </td>
        </tr>
    )
}

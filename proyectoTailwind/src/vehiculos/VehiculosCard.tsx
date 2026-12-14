import type { Vehiculo } from '../Tipos'

type VehiculosCardProps = {
    vehiculo: Vehiculo,
    onEditar: (id: number) => void,
    onBorrar: (id: number) => void
}

export default function VehiculosCard({ vehiculo, onEditar, onBorrar }: VehiculosCardProps) {
    return (
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
            <div>
                <div className="flex items-start justify-between gap-2 mb-3">
                    <div>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200 mb-1">
                            {vehiculo.matricula}
                        </span>
                        <h3 className="text-base font-bold text-slate-900">
                            {vehiculo.marca} {vehiculo.modelo}
                        </h3>
                    </div>
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border border-slate-200 bg-slate-50 text-slate-700">
                        {vehiculo.color}
                    </span>
                </div>

                <dl className="grid grid-cols-2 gap-2 text-sm text-slate-600 mb-4">
                    <div>
                        <dt className="text-xs text-slate-400">Año</dt>
                        <dd className="font-medium text-slate-800">{vehiculo.anio}</dd>
                    </div>
                    <div>
                        <dt className="text-xs text-slate-400">Kilometraje</dt>
                        <dd className="font-medium text-slate-800">{vehiculo.kilometraje.toLocaleString()} km</dd>
                    </div>
                </dl>
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                    type="button"
                    onClick={() => onEditar(vehiculo.id)}
                    className="px-3.5 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-colors duration-200"
                    aria-label={`Editar vehículo ${vehiculo.matricula}`}
                >
                    Editar
                </button>
                <button
                    type="button"
                    onClick={() => onBorrar(vehiculo.id)}
                    className="px-3.5 py-1.5 text-xs font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 transition-colors duration-200 shadow-sm"
                    aria-label={`Borrar vehículo ${vehiculo.matricula}`}
                >
                    Eliminar
                </button>
            </div>
        </div>
    )
}

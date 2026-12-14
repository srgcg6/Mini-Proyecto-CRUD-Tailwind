import { useState, type ChangeEvent, type FormEvent } from 'react'
import type { Vehiculo, VehiculoNuevo } from '../Tipos'

type FormularioProps = {
    inicial?: Partial<Vehiculo>,
    modo: "crear" | "editar",
    onSubmit: (datos: VehiculoNuevo) => Promise<void> | void,
    onCancel: () => void
}

export type VehiculoFormulario = {
    matricula: string,
    marca: string,
    modelo: string,
    anio: string,
    kilometraje: string,
    color: string
}

// Type Guards
function esTextoValido(valor: unknown): valor is string {
    return typeof valor === 'string' && valor.trim() !== ''
}

function esNumeroEnteroValido(valor: unknown): valor is string {
    if (!esTextoValido(valor)) return false
    const num = Number(valor)
    return !Number.isNaN(num) && Number.isInteger(num) && num >= 0
}

function esVehiculoFormularioValido(v: VehiculoFormulario): v is VehiculoFormulario {
    return esTextoValido(v.matricula) &&
        esTextoValido(v.marca) &&
        esTextoValido(v.modelo) &&
        esNumeroEnteroValido(v.anio) &&
        Number(v.anio) > 0 &&
        esNumeroEnteroValido(v.kilometraje) &&
        Number(v.kilometraje) >= 0 &&
        esTextoValido(v.color)
}

const inputClasses = "w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 placeholder-slate-400 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-colors duration-200 text-sm";
const labelClasses = "block text-sm font-medium text-slate-700 mb-1";

export default function Formulario({ inicial, modo, onSubmit, onCancel }: FormularioProps) {
    const [error, setError] = useState<string>("")
    const [cargando, setCargando] = useState<boolean>(false)
    const [campos, setCampos] = useState<VehiculoFormulario>({
        matricula: inicial?.matricula ?? "",
        marca: inicial?.marca ?? "",
        modelo: inicial?.modelo ?? "",
        anio: inicial?.anio?.toString() ?? "",
        kilometraje: inicial?.kilometraje?.toString() ?? "",
        color: inicial?.color ?? ""
    })

    async function guardar(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setError("");

        if (!esVehiculoFormularioValido(campos)){
            setError("Por favor, rellene todos los campos correctamente. El año y el kilometraje deben ser números enteros no negativos.")
            return;
        }

        setCargando(true);
        try {
            await onSubmit({
                matricula: campos.matricula.trim(),
                marca: campos.marca.trim(),
                modelo: campos.modelo.trim(),
                anio: Number.parseInt(campos.anio, 10),
                kilometraje: Number.parseInt(campos.kilometraje, 10),
                color: campos.color.trim()
            });
            setCampos({ matricula: "", marca: "", modelo: "", anio: "", kilometraje: "", color: "" })
        } catch (err) {
            setError(err instanceof Error ? err.message : "Error al guardar el vehículo.");
        } finally {
            setCargando(false);
        }
    }

    function handleChange(e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
        const { name, value } = e.target
        // Prevent negative values for number inputs
        if ((name === 'anio' || name === 'kilometraje') && value !== '') {
            const num = Number(value)
            if (num < 0) return
        }
        setCampos(camposActuales => ({ ...camposActuales, [name]: value }))
    }

    return (
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm mb-6">
            <h3 className="text-lg font-bold text-slate-900 mb-4">
                {modo === "editar" ? "Editar Vehículo" : "Nuevo Vehículo"}
            </h3>

            {error !== "" && (
                <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700" role="alert" id="form-error">
                    {error}
                </div>
            )}

            <form onSubmit={guardar} noValidate aria-label="Formulario de vehículo">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div>
                        <label htmlFor="matricula" className={labelClasses}>Matrícula *</label>
                        <input
                            id="matricula"
                            name="matricula"
                            value={campos.matricula}
                            onChange={handleChange}
                            placeholder="Ej. 1234ABC"
                            aria-describedby={error ? "form-error" : undefined}
                            className={inputClasses}
                        />
                    </div>
                    <div>
                        <label htmlFor="marca" className={labelClasses}>Marca *</label>
                        <input
                            id="marca"
                            name="marca"
                            value={campos.marca}
                            onChange={handleChange}
                            placeholder="Ej. Toyota"
                            className={inputClasses}
                        />
                    </div>
                    <div>
                        <label htmlFor="modelo" className={labelClasses}>Modelo *</label>
                        <input
                            id="modelo"
                            name="modelo"
                            value={campos.modelo}
                            onChange={handleChange}
                            placeholder="Ej. Corolla"
                            className={inputClasses}
                        />
                    </div>
                    <div>
                        <label htmlFor="anio" className={labelClasses}>Año *</label>
                        <input
                            id="anio"
                            name="anio"
                            type="number"
                            min="0"
                            value={campos.anio}
                            onChange={handleChange}
                            onKeyDown={(e) => {
                                if (e.key === '-' || e.key === 'e' || e.key === 'E' || e.key === '+') {
                                    e.preventDefault();
                                }
                            }}
                            placeholder="Ej. 2022"
                            className={inputClasses}
                        />
                    </div>
                    <div>
                        <label htmlFor="kilometraje" className={labelClasses}>Kilometraje *</label>
                        <input
                            id="kilometraje"
                            name="kilometraje"
                            type="number"
                            min="0"
                            value={campos.kilometraje}
                            onChange={handleChange}
                            onKeyDown={(e) => {
                                if (e.key === '-' || e.key === 'e' || e.key === 'E' || e.key === '+') {
                                    e.preventDefault();
                                }
                            }}
                            placeholder="Ej. 45000"
                            className={inputClasses}
                        />
                    </div>
                    <div>
                        <label htmlFor="color" className={labelClasses}>Color *</label>
                        <input
                            id="color"
                            name="color"
                            value={campos.color}
                            onChange={handleChange}
                            placeholder="Ej. Blanco"
                            className={inputClasses}
                        />
                    </div>
                </div>

                <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                    {modo === "editar" && (
                        <button
                            type="button"
                            onClick={onCancel}
                            disabled={cargando}
                            className="px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Cancelar
                        </button>
                    )}
                    <button
                        type="submit"
                        disabled={cargando}
                        className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-blue-600 rounded-lg shadow-sm hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed min-w-[120px]"
                    >
                        {cargando ? (
                            <>
                                <svg className="w-4 h-4 mr-2 animate-spin text-white" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Guardando...
                            </>
                        ) : (
                            modo === "editar" ? "Guardar cambios" : "Añadir vehículo"
                        )}
                    </button>
                </div>
            </form>
        </div>
    )
}

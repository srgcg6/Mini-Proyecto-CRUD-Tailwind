import { useState, type ChangeEvent, type SubmitEvent } from 'react'
import type { Vehiculo, VehiculoNuevo } from '../Tipos'

type FormularioProps = {
    inicial?: Partial<Vehiculo>,
    modo: "crear" | "editar",
    onSubmit: (datos: VehiculoNuevo) => void,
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
    return !Number.isNaN(num) && Number.isInteger(num) && num > 0
}

function esVehiculoFormularioValido(v: VehiculoFormulario): v is VehiculoFormulario {
    return esTextoValido(v.matricula) &&
        esTextoValido(v.marca) &&
        esTextoValido(v.modelo) &&
        esNumeroEnteroValido(v.anio) &&
        esNumeroEnteroValido(v.kilometraje) &&
        esTextoValido(v.color)
}

export default function Formulario({ inicial, modo, onSubmit, onCancel }: FormularioProps) {
    const [error, setError] = useState<string>("")
    const [campos, setCampos] = useState<VehiculoFormulario>({
        matricula: inicial?.matricula ?? "",
        marca: inicial?.marca ?? "",
        modelo: inicial?.modelo ?? "",
        anio: inicial?.anio?.toString() ?? "",
        kilometraje: inicial?.kilometraje?.toString() ?? "",
        color: inicial?.color ?? ""
    })

    function guardar(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault(); // Evitar recargar página al guardar formulario

        // Type guard validation
        if (!esVehiculoFormularioValido(campos)){
            setError("Los datos deben ser válidos.")
            return;
        }

        onSubmit({ // Pasar objeto nuevo al elemento padre
            matricula: campos.matricula,
            marca: campos.marca,
            modelo: campos.modelo,
            anio: Number.parseInt(campos.anio, 10),
            kilometraje: Number.parseInt(campos.kilometraje, 10),
            color: campos.color
        })
        // Vaciar campos del formulario
        setCampos({ matricula: "", marca: "", modelo: "", anio: "", kilometraje: "", color: "" })
    }

    function handleChange(e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
        const { name, value } = e.target
        setCampos(camposActuales => ({ ...camposActuales, [name]: value }))
    }

    return (
        <>
        {error !== "" && <p>Error: {error}</p>}
        <form onSubmit={guardar} style={{ display: "flex", gap: 10, marginBottom: 10, flexWrap: "wrap"}} >
            <input name="matricula" value={campos.matricula} onChange={handleChange} placeholder={"Matrícula"} />
            <input name="marca" value={campos.marca} onChange={handleChange} placeholder={"Marca"} />
            <input name="modelo" value={campos.modelo} onChange={handleChange} placeholder={"Modelo"} />
            <input name="anio" value={campos.anio} onChange={handleChange} placeholder={"Año"} />
            <input name="kilometraje" value={campos.kilometraje} onChange={handleChange} placeholder={"Kilometraje"} />
            <input name="color" value={campos.color} onChange={handleChange} placeholder={"Color"} />

            <button type={"submit"}>{modo === "editar" ? "Guardar" : "Añadir"}</button>
            {modo === "editar" && <button type="button" onClick={onCancel}>Cancelar</button>}
        </form>
        </>
    )
}

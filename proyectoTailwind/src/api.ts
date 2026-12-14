import type { Vehiculo, VehiculoNuevo, Vehiculos } from "./Tipos";

const URL_VEHICULOS = "http://localhost:3000/vehiculos";

async function peticion<T>(url: string, opciones?: RequestInit): Promise<T> {
    const res = await fetch(url, {
        headers: { "Content-Type": "application/json" },
        ...opciones,
    });
    if (!res.ok) throw new Error(`Error ${res.status}: ${res.statusText}`);
    if (res.status === 204) return undefined as T; // 204 == No Content
    return (await res.json()) as T;
}

export const api = {
    listar: (signal?: AbortSignal) => peticion<Vehiculos>(URL_VEHICULOS, { signal }),

    crear: (datos: VehiculoNuevo) =>
        peticion<Vehiculo>(URL_VEHICULOS, {
            method: "POST",
            body: JSON.stringify(datos),
        }),

    actualizar: (id: number, datos: VehiculoNuevo) =>
        peticion<Vehiculo>(`${URL_VEHICULOS}/${id}`, {
            method: "PUT",
            body: JSON.stringify({ ...datos, id }),
        }),

    eliminar: (id: number) =>
        peticion<unknown>(`${URL_VEHICULOS}/${id}`, { method: "DELETE" }),
};
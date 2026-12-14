export type Vehiculo = {
    id: number,
    matricula: string,
    marca: string,
    modelo: string,
    anio: number,
    color: string,
    kilometraje: number
}

export type Vehiculos = Vehiculo[]

export type Datos = {
    vehiculos: Vehiculos
}

export type VehiculoNuevo = Omit<Vehiculo, "id">
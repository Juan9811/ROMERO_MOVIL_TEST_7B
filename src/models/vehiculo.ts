// Interfaz que representa la estructura de un vehículo en el sistema
// Se usa para tipar datos en formularios y listas
export interface Vehiculo {
  marca: string;
  modelo: string;
  placa: string;
  nombreDueño: string;
  año: string;
  tipoGasolina: string;
}

// Objeto inicial vacío (similar a emptyPerson en el ejemplo proporcionado)
export const vehiculoVacio: Vehiculo = {
  marca: "",
  modelo: "",
  placa: "",
  nombreDueño: "",
  año: "",
  tipoGasolina: "",
};

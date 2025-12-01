import { useState } from "react";
import { Vehiculo, vehiculoVacio } from "../models/vehiculo";

// Total de pasos del flujo (similar a TOTAL_STEPS en el ejemplo dado)
export const TOTAL_PASOS = 3;

// Hook principal del formulario de vehículo (similar a usePersonForm pero en español)
export const useFormularioVehiculo = () => {
  // Estado del vehículo actual
  const [vehiculo, setVehiculo] = useState<Vehiculo>(vehiculoVacio);
  // Paso actual (empieza en 0 para seguir el patrón del ejemplo)
  const [paso, setPaso] = useState<number>(0);

  // Actualiza un campo del vehículo
  const actualizarCampo = (campo: keyof Vehiculo, valor: string) => {
    setVehiculo((prev) => ({ ...prev, [campo]: valor }));
  };

  // Ir a un paso específico
  const irAlPaso = (destino: number) => {
    setPaso(destino);
  };

  // Avanzar al siguiente paso
  const siguientePaso = () => irAlPaso(paso + 1);

  // Reiniciar el formulario y volver al paso inicial
  const reiniciar = () => {
    setVehiculo(vehiculoVacio);
    setPaso(0);
  };

  return {
    vehiculo,
    paso,
    actualizarCampo,
    siguientePaso,
    reiniciar,
    irAlPaso,
  };
};

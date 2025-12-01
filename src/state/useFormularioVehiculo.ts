import { useState } from "react";
import { Vehiculo, vehiculoVacio } from "../models/vehiculo";

export const TOTAL_PASOS = 3;

export const useFormularioVehiculo = () => {
  const [vehiculo, setVehiculo] = useState<Vehiculo>(vehiculoVacio);
  const [paso, setPaso] = useState(0);
  const [vehiculosRegistrados, setVehiculosRegistrados] = useState<Vehiculo[]>(
    []
  );
  const [mostrarLista, setMostrarLista] = useState(false);

  const actualizarCampo = (campo: keyof Vehiculo, valor: string) => {
    setVehiculo((anterior) => ({
      ...anterior,
      [campo]: valor,
    }));
  };

  const irAlPaso = (objetivo: number) => {
    setPaso(objetivo);
  };

  const siguientePaso = () => irAlPaso(paso + 1);
  const pasoAnterior = () => irAlPaso(paso - 1);

  const registrarVehiculo = () => {
    setVehiculosRegistrados((anterior) => [...anterior, vehiculo]);
    setMostrarLista(true);
  };

  const reiniciar = () => {
    setVehiculo(vehiculoVacio);
    setPaso(0);
    setMostrarLista(false);
  };

  return {
    vehiculo,
    paso,
    vehiculosRegistrados,
    mostrarLista,
    actualizarCampo,
    siguientePaso,
    pasoAnterior,
    registrarVehiculo,
    reiniciar,
  };
};

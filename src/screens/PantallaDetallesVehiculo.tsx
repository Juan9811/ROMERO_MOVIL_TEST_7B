import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { EntradaFormulario } from "../components/EntradaFormulario";
import { BotonFormulario } from "../components/BotonFormulario";
import { Vehiculo } from "../models/vehiculo";

// Pantalla Paso 1: Detalles del vehículo (placa, dueño, año, gasolina)
interface PropiedadesPantallaDetallesVehiculo {
  vehiculo: Vehiculo;
  onChange: (campo: keyof Vehiculo, valor: string) => void;
  onNext: () => void;
  onBack: () => void;
}

export const PantallaDetallesVehiculo: React.FC<
  PropiedadesPantallaDetallesVehiculo
> = ({ vehiculo, onChange, onNext, onBack }) => {
  // Validación: todos los campos del paso 1 deben estar completos
  const esValido =
    vehiculo.placa.trim() !== "" &&
    vehiculo.nombreDueño.trim() !== "" &&
    vehiculo.año.trim() !== "" &&
    vehiculo.tipoGasolina.trim() !== "";

  return (
    <View style={estilos.contenedor}>
      <Text style={estilos.titulo}>Registro de un vehículo - Paso 2 de 3</Text>
      <EntradaFormulario
        etiqueta="Placa"
        valor={vehiculo.placa}
        alCambiarTexto={(texto) => onChange("placa", texto)}
        marcadorPosicion="Ej: ABC-1234"
      />
      <EntradaFormulario
        etiqueta="Nombre del dueño"
        valor={vehiculo.nombreDueño}
        alCambiarTexto={(texto) => onChange("nombreDueño", texto)}
        marcadorPosicion="Ej: Juan Romero"
      />
      <EntradaFormulario
        etiqueta="Año"
        valor={vehiculo.año}
        alCambiarTexto={(texto) => onChange("año", texto)}
        marcadorPosicion="Ej: 2023"
        tipoTeclado="numeric"
      />
      <EntradaFormulario
        etiqueta="Tipo de gasolina"
        valor={vehiculo.tipoGasolina}
        alCambiarTexto={(texto) => onChange("tipoGasolina", texto)}
        marcadorPosicion="Ej: Super"
      />
      <BotonFormulario
        titulo="Regresar"
        alPresionar={onBack}
        variante="secundario"
      />
      <BotonFormulario
        titulo="Continuar"
        alPresionar={onNext}
        deshabilitado={!esValido}
      />
    </View>
  );
};

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f5f5",
  },
  titulo: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 24,
    color: "#333",
  },
});

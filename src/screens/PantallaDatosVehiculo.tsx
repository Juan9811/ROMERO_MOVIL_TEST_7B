import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { EntradaFormulario } from "../components/EntradaFormulario";
import { BotonFormulario } from "../components/BotonFormulario";
import { Vehiculo } from "../models/vehiculo";

// Pantalla Paso 0: Marca y Modelo (primer paso del flujo)
interface PropiedadesPantallaDatosVehiculo {
  vehiculo: Vehiculo;
  onChange: (campo: keyof Vehiculo, valor: string) => void;
  onNext: () => void;
}

export const PantallaDatosVehiculo: React.FC<
  PropiedadesPantallaDatosVehiculo
> = ({ vehiculo, onChange, onNext }) => {
  // Validación interna: ambos campos deben tener contenido
  const esValido =
    vehiculo.marca.trim() !== "" && vehiculo.modelo.trim() !== "";

  return (
    <View style={estilos.contenedor}>
      <Text style={estilos.titulo}>Registro de un vehículo - Paso 1 de 3</Text>
      <EntradaFormulario
        etiqueta="Marca"
        valor={vehiculo.marca}
        alCambiarTexto={(texto) => onChange("marca", texto)}
        marcadorPosicion="Ej: Toyota"
      />
      <EntradaFormulario
        etiqueta="Modelo"
        valor={vehiculo.modelo}
        alCambiarTexto={(texto) => onChange("modelo", texto)}
        marcadorPosicion="Ej: Corolla"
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

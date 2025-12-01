import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { BotonFormulario } from "../components/BotonFormulario";
import { Vehiculo } from "../models/vehiculo";

// Pantalla Paso 2: Resumen de todos los datos ingresados
interface PropiedadesPantallaResumenVehiculo {
  vehiculo: Vehiculo;
  onRegistrar: () => void;
  onBack: () => void;
}

export const PantallaResumenVehiculo: React.FC<
  PropiedadesPantallaResumenVehiculo
> = ({ vehiculo, onRegistrar, onBack }) => {
  return (
    <View style={estilos.contenedor}>
      <Text style={estilos.titulo}>Registro de un vehículo - Paso 3 de 3</Text>
      <Text style={estilos.subtitulo}>Resumen</Text>

      <View style={estilos.seccion}>
        <Text style={estilos.etiqueta}>Marca:</Text>
        <Text style={estilos.valor}>{vehiculo.marca}</Text>
      </View>

      <View style={estilos.seccion}>
        <Text style={estilos.etiqueta}>Modelo:</Text>
        <Text style={estilos.valor}>{vehiculo.modelo}</Text>
      </View>

      <View style={estilos.seccion}>
        <Text style={estilos.etiqueta}>Placa:</Text>
        <Text style={estilos.valor}>{vehiculo.placa}</Text>
      </View>

      <View style={estilos.seccion}>
        <Text style={estilos.etiqueta}>Dueño:</Text>
        <Text style={estilos.valor}>{vehiculo.nombreDueño}</Text>
      </View>

      <View style={estilos.seccion}>
        <Text style={estilos.etiqueta}>Año:</Text>
        <Text style={estilos.valor}>{vehiculo.año}</Text>
      </View>

      <View style={estilos.seccion}>
        <Text style={estilos.etiqueta}>Tipo de gasolina:</Text>
        <Text style={estilos.valor}>{vehiculo.tipoGasolina}</Text>
      </View>

      <BotonFormulario
        titulo="Regresar"
        alPresionar={onBack}
        variante="secundario"
      />
      <BotonFormulario titulo="Registrar" alPresionar={onRegistrar} />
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
    marginBottom: 8,
    color: "#333",
  },
  subtitulo: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 24,
    color: "#333",
  },
  seccion: {
    marginBottom: 16,
  },
  etiqueta: {
    fontSize: 12,
    color: "#6b7280",
    marginBottom: 4,
  },
  valor: {
    fontSize: 16,
    fontWeight: "500",
    color: "#111827",
  },
});

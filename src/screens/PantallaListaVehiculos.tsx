import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { BotonFormulario } from "../components/BotonFormulario";
import { Vehiculo } from "../models/vehiculo";

// Pantalla final: Lista de vehículos registrados
interface PropiedadesPantallaListaVehiculos {
  vehiculos: Vehiculo[];
  onRegistrarOtro: () => void;
}

export const PantallaListaVehiculos: React.FC<
  PropiedadesPantallaListaVehiculos
> = ({ vehiculos, onRegistrarOtro }) => {
  return (
    <ScrollView style={estilos.contenedor}>
      <Text style={estilos.titulo}>Vehículos Registrados</Text>

      {vehiculos.length === 0 ? (
        <Text style={estilos.textoVacio}>No hay vehículos registrados</Text>
      ) : (
        <View style={estilos.tabla}>
          {/* Encabezado de la tabla */}
          <View style={estilos.filaEncabezado}>
            <Text style={[estilos.celdaEncabezado, estilos.columnaPlaca]}>
              Placa
            </Text>
            <Text style={[estilos.celdaEncabezado, estilos.columnaDueno]}>
              Dueño
            </Text>
            <Text style={[estilos.celdaEncabezado, estilos.columnaMarca]}>
              Marca
            </Text>
            <Text style={[estilos.celdaEncabezado, estilos.columnaModelo]}>
              Modelo
            </Text>
          </View>

          {/* Filas de datos */}
          {vehiculos.map((vehiculo, indice) => (
            <View key={indice} style={estilos.fila}>
              <Text style={[estilos.celda, estilos.columnaPlaca]}>
                {vehiculo.placa}
              </Text>
              <Text style={[estilos.celda, estilos.columnaDueno]}>
                {vehiculo.nombreDueño}
              </Text>
              <Text style={[estilos.celda, estilos.columnaMarca]}>
                {vehiculo.marca}
              </Text>
              <Text style={[estilos.celda, estilos.columnaModelo]}>
                {vehiculo.modelo}
              </Text>
            </View>
          ))}
        </View>
      )}

      <BotonFormulario titulo="Registrar otro" alPresionar={onRegistrarOtro} />
    </ScrollView>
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
  textoVacio: {
    textAlign: "center",
    fontSize: 16,
    color: "#666",
    marginVertical: 40,
  },
  tabla: {
    backgroundColor: "#fff",
    borderRadius: 8,
    marginBottom: 20,
    overflow: "hidden",
  },
  filaEncabezado: {
    flexDirection: "row",
    backgroundColor: "#007AFF",
    padding: 12,
  },
  celdaEncabezado: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 14,
  },
  fila: {
    flexDirection: "row",
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  celda: {
    fontSize: 14,
    color: "#333",
  },
  columnaPlaca: {
    flex: 1.2,
  },
  columnaDueno: {
    flex: 1.5,
  },
  columnaMarca: {
    flex: 1.2,
  },
  columnaModelo: {
    flex: 1.2,
  },
});

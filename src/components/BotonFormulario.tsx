import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

// Props del botón reutilizable.
// "variante" permite elegir entre estilo primario o secundario.
// "deshabilitado" controla el estado inactivo del botón.
interface PropiedadesBotonFormulario {
  titulo: string;
  alPresionar: () => void;
  variante?: "primario" | "secundario";
  deshabilitado?: boolean;
}

export const BotonFormulario: React.FC<PropiedadesBotonFormulario> = ({
  titulo,
  alPresionar,
  variante = "primario",
  deshabilitado = false,
}) => {
  // El TouchableOpacity aplica estilos según la variante y si está deshabilitado.
  // Al presionar, ejecuta el callback recibido por props.
  return (
    <TouchableOpacity
      style={[
        estilos.boton,
        variante === "secundario" && estilos.botonSecundario,
        deshabilitado && estilos.botonDeshabilitado,
      ]}
      onPress={alPresionar}
      disabled={deshabilitado}
    >
      <Text
        style={[
          estilos.texto,
          variante === "secundario" && estilos.textoSecundario,
          deshabilitado && estilos.textoDeshabilitado,
        ]}
      >
        {titulo}
      </Text>
    </TouchableOpacity>
  );
};

// Estilos del botón para estados primario, secundario y deshabilitado
const estilos = StyleSheet.create({
  boton: {
    backgroundColor: "#007AFF",
    padding: 16,
    borderRadius: 8,
    alignItems: "center",
    marginVertical: 8,
  },
  botonSecundario: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#007AFF",
  },
  botonDeshabilitado: {
    backgroundColor: "#ccc",
    borderColor: "#ccc",
  },
  texto: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  textoSecundario: {
    color: "#007AFF",
  },
  textoDeshabilitado: {
    color: "#888",
  },
});

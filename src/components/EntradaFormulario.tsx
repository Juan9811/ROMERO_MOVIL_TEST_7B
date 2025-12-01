import React from "react";
import { TextInput, StyleSheet, Text, View } from "react-native";

// Props del componente de entrada reutilizable.
// Permite renderizar una etiqueta y un TextInput controlado.
interface PropiedadesEntradaFormulario {
  etiqueta: string;
  valor: string;
  alCambiarTexto: (texto: string) => void;
  marcadorPosicion?: string;
  tipoTeclado?: "default" | "numeric";
}

export const EntradaFormulario: React.FC<PropiedadesEntradaFormulario> = ({
  etiqueta,
  valor,
  alCambiarTexto,
  marcadorPosicion,
  tipoTeclado = "default",
}) => {
  // Renderiza un contenedor con la etiqueta y el campo de texto.
  // "valor" y "alCambiarTexto" hacen que el input sea controlado desde el padre.
  return (
    <View style={estilos.contenedor}>
      <Text style={estilos.etiqueta}>{etiqueta}</Text>
      <TextInput
        style={estilos.entrada}
        value={valor}
        onChangeText={alCambiarTexto}
        placeholder={marcadorPosicion}
        keyboardType={tipoTeclado}
      />
    </View>
  );
};

// Estilos simples para mantener consistencia visual en los formularios
const estilos = StyleSheet.create({
  contenedor: {
    marginBottom: 16,
  },
  etiqueta: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
    color: "#333",
  },
  entrada: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: "#fff",
  },
});

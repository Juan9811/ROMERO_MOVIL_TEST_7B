import { StatusBar } from "expo-status-bar";
import { StyleSheet, SafeAreaView } from "react-native";
import { useFormularioVehiculo } from "./src/state/useFormularioVehiculo";
import { PantallaDatosVehiculo } from "./src/screens/PantallaDatosVehiculo";
import { PantallaDetallesVehiculo } from "./src/screens/PantallaDetallesVehiculo";

export default function App() {
  const { vehiculo, paso, actualizarCampo, siguientePaso } =
    useFormularioVehiculo();

  return (
    <SafeAreaView style={estilos.contenedor}>
      <StatusBar style="auto" />
      {paso === 0 && (
        <PantallaDatosVehiculo
          vehiculo={vehiculo}
          onChange={actualizarCampo}
          onNext={siguientePaso}
        />
      )}
      {paso === 1 && (
        <PantallaDetallesVehiculo
          vehiculo={vehiculo}
          onChange={actualizarCampo}
          onNext={siguientePaso}
        />
      )}
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: "#fff",
  },
});

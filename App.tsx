import { StatusBar } from "expo-status-bar";
import { StyleSheet, SafeAreaView } from "react-native";
import { useFormularioVehiculo } from "./src/state/useFormularioVehiculo";
import { PantallaDatosVehiculo } from "./src/screens/PantallaDatosVehiculo";
import { PantallaDetallesVehiculo } from "./src/screens/PantallaDetallesVehiculo";
import { PantallaResumenVehiculo } from "./src/screens/PantallaResumenVehiculo";
import { PantallaListaVehiculos } from "./src/screens/PantallaListaVehiculos";

export default function App() {
  const {
    vehiculo,
    paso,
    vehiculosRegistrados,
    mostrarLista,
    actualizarCampo,
    siguientePaso,
    pasoAnterior,
    registrarVehiculo,
    reiniciar,
  } = useFormularioVehiculo();

  return (
    <SafeAreaView style={estilos.contenedor}>
      <StatusBar style="auto" />
      {mostrarLista ? (
        <PantallaListaVehiculos
          vehiculos={vehiculosRegistrados}
          onRegistrarOtro={reiniciar}
        />
      ) : (
        <>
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
              onBack={pasoAnterior}
            />
          )}
          {paso === 2 && (
            <PantallaResumenVehiculo
              vehiculo={vehiculo}
              onRegistrar={registrarVehiculo}
              onBack={pasoAnterior}
            />
          )}
        </>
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

import { View, Text } from "react-native";
import styles from "../css/perfilStyle";

export default function Perfil() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Your profile</Text>
      <Text style={styles.texto}>"Rise and shine, Mr. Freeman." - Gman, Half-life</Text>
    </View>
  );
}
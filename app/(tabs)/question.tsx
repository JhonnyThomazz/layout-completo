import { View, Text } from "react-native";
import styles from "../css/perfilStyle";

export default function Perfil() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Help center</Text>
      <Text style={styles.texto}>"Kept you waiting, huh?" - Solid Snake, Metal Gear</Text>
    </View>
  );
}
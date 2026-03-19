import { View, Text, Image } from "react-native";
import styles from "../css/homeStyle";
import { ScrollView } from "react-native";

export default function Home() {
  return (
    <ScrollView>
        <View style={styles.container}>
        <Text style={styles.titulo}>Welcome!</Text>
        <Text style={styles.texto}>
            "The right man in the wrong place can make all the difference in the world." - Gman, Half-life
        </Text>
        <View style={styles.contCard}>
            <View style={styles.card}>

            </View>
            <View style={styles.card}>

            </View>
            <View style={styles.card}>

            </View>
            <View style={styles.card}>

            </View>
        </View>
        </View>
    </ScrollView>
  );
}
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  imagem: {
    width: 120,
    height: 120,
    marginBottom: 20,
    resizeMode: "contain",
  },
  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 10,
  },
  texto: {
    fontSize: 16,
    textAlign: "center",
  },

  contCard: {
    width: "100%",
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    paddingHorizontal: 20,
    gap: 10,
    marginTop: 15,
  },

  card:{
    backgroundColor: "#ffffff",
    width: "45%",
    height: 200,
    borderRadius: 20,
    boxShadow: "2px 3px 10px 0 rgba(0, 0, 0, 0.5)", 
  },
});

export default styles;
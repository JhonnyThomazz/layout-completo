import { AntDesign, Fontisto, Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ 
        tabBarStyle: {
            backgroundColor: '#000000',
            height: 70,
        },
        tabBarLabelStyle:{
            fontWeight: 100,
            fontSize: 12,
        },
        headerShown: true,
        tabBarActiveTintColor: '#ab00a3', // Cor da aba selecionada (Azul)
        tabBarInactiveTintColor: '#636363', // Cor da aba inativa (Cinza)
        }}>
      <Tabs.Screen
        name="index"
        options={{ 
            title: "Home",
            tabBarIcon: ({ color }) => <AntDesign name="car" size={24} color={color} /> 
         }}
      />
      <Tabs.Screen
        name="perfil"
        options={{ 
            title: "Profile", 
            tabBarIcon: ({ color }) => <Fontisto name="person" size={24} color={color} />,
            tabBarBadge: 2,
        }}
      />
      <Tabs.Screen
        name="question"
        options={{ 
            title: "Help",
            tabBarIcon: ({ color }) => <AntDesign name="question-circle" size={24} color={color} /> 
         }}
      />
    </Tabs>
  );
}
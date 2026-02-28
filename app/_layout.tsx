import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import "./globals.css";

const TabsLayout = () => {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "blue", // Adds a blue tint when the tab is active
        tabBarInactiveTintColor: "black",
        tabBarInactiveBackgroundColor: "grey",
        tabBarStyle: {
          backgroundColor: "cream",
          borderTopWidth: 1,
          borderTopColor: "brown",
          height: 90,
          paddingBottom: 30,
          paddingTop: 10,
        },
        tabBarLabelStyle: {
          fontSize: 12,
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Academee",
          // Destructure 'color' and 'size' correctly from the object
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="flash-outline" size={size} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="login"
        options={{
          title: "Academee",
          // Destructure 'color' and 'size' correctly from the object
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="flash-outline" size={size} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="courses"
        options={{
          title: "Academee",
          // Destructure 'color' and 'size' correctly from the object
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="flash-outline" size={size} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="search"
        options={{
          title: "Academee",
          // Destructure 'color' and 'size' correctly from the object
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="flash-outline" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
};

export default TabsLayout;

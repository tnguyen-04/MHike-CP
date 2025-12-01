import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HikesScreen from "./src/screens/HikesScreen";
import ObservationsScreen from "./src/screens/ObservationsScreen";
import CreateHikeScreen from "./src/screens/CreateHikeScreen";
import EditHikeScreen from "./src/screens/EditHikeScreen";
import CreateObservationScreen from "./src/screens/CreateObservationScreen";
import EditObservationScreen from "./src/screens/EditObservationScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Hikes" component={HikesScreen} options={{ title: "All Hikes" }} />
        <Stack.Screen name="Observations" component={ObservationsScreen} options={({ route }) => ({ title: route.params?.title || "Observations" })} />
        <Stack.Screen name="CreateHike" component={CreateHikeScreen} options={{ title: "Create Hike" }} />
        <Stack.Screen name="EditHike" component={EditHikeScreen} options={{ title: "Edit Hike" }} />
        <Stack.Screen name="CreateObservation" component={CreateObservationScreen} options={{ title: "Create Observation" }} />
        <Stack.Screen name="EditObservation" component={EditObservationScreen} options={{ title: "Edit Observation" }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}


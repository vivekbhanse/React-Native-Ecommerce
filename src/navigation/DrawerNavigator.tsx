import React from "react";
import { createDrawerNavigator } from "@react-navigation/drawer";

import MainAppBottomTab from "./MainAppBottomTab";
import HomeScreen from "../screen/home/HomeScreen";

const Drawer = createDrawerNavigator();

const DrawerNavigator=()=> {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Drawer.Screen name="MainTabs" component={MainAppBottomTab} />
      <Drawer.Screen name="Settings" component={HomeScreen} />
    </Drawer.Navigator>
  );
}
export default DrawerNavigator
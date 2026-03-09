// import { createBottomTabNavigator } from "@react-navigation/bottom-tabs"
import ProfileScreen from "../screen/profile/ProfileScreen"
import HomeScreen from "../screen/home/HomeScreen"
import CartScreen from "../screen/cart/CartScreen"

import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import CustomTabBar from "./CustomTabBar";

const Tab = createBottomTabNavigator();

const MainAppBottomTab =() => {
  return (
    <Tab.Navigator
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Cart" component={CartScreen} />

      {/* 🔥 Center Button */}
      <Tab.Screen name="Add" component={HomeScreen} />

      <Tab.Screen name="Profile" component={ProfileScreen} />
      <Tab.Screen name="Settings" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
export default MainAppBottomTab;
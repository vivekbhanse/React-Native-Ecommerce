// import { createBottomTabNavigator } from "@react-navigation/bottom-tabs"
import ProfileScreen from "../screen/profile/ProfileScreen"
import HomeScreen from "../screen/home/HomeScreen"
import CartScreen from "../screen/cart/CartScreen"
import { AppColors } from "../styles/colors"
// import { s, vs } from 'react-native-size-matters'
// import Ionicons from "@expo/vector-icons/Ionicons";
// const Tab = createBottomTabNavigator()

// export default function MainAppBottomTabs() {
//     return (
//         <Tab.Navigator screenOptions={{
//             headerShown: false,
//             tabBarActiveTintColor: AppColors.primary
//             , tabBarLabelStyle: {
//                 marginTop: vs(4),
//                 fontSize: s(12)
//             }
//         }

//         }>
//             <Tab.Screen
//                 name="Home"
//                 component={HomeScreen}
//                 options={{
//                     tabBarIcon: ({ color, size }) => (
//                         <Ionicons name="home-outline" size={size} color={color} />
//                     ),
//                 }}
//             />

//             <Tab.Screen
//                 name="Cart"
//                 component={CartScreen}
//                 options={{
//                     tabBarIcon: ({ color, size }) => (
//                         <Ionicons name="cart-outline" size={size} color={color} />
//                     ),
//                 }}
//             />

//             <Tab.Screen
//                 name="Profile"
//                 component={ProfileScreen}
//                 options={{
//                     tabBarIcon: ({ color, size }) => (
//                         <Ionicons name="person-outline" size={size} color={color} />
//                     ),
//                 }}
//             />
//         </Tab.Navigator>
//     )
// }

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
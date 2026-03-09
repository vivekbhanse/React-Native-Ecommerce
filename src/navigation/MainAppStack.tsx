import { createStackNavigator } from "@react-navigation/stack";
import SingInScreen from "../screen/auth/SignInScreen";
import SingUpScreen from "../screen/auth/SignUpScreen";
import AuthStack from "./AuthNavigation";
import MainAppBottomTabs from "./MainAppBottomTab";
import CheckoutScreen from "../screen/cart/CheckoutScreen";
import MyOrdersScreen from "../screen/profile/MyOrdersScreen";

const Stack = createStackNavigator()

export default function MainAppStack() {
    return (
        <Stack.Navigator screenOptions={{headerShown:false}}>
            <Stack.Screen name='AuthStack' component={AuthStack} />
             <Stack.Screen name="SingInScreen" component={SingInScreen} />
            <Stack.Screen name='MainAppBottomTabs' component={MainAppBottomTabs} />
            <Stack.Screen name='CheckoutScreen' component={CheckoutScreen} options={{headerShown:true , title:"Checkout Details"}} />
              <Stack.Screen name='MyOrdersScreen' component={MyOrdersScreen} options={{headerShown:true , title:"My Orders"}} />
        </Stack.Navigator>
    )
}
import { createStackNavigator } from "@react-navigation/stack";
import SingInScreen from "../screen/auth/SignInScreen";
import SingUpScreen from "../screen/auth/SignUpScreen";
import AuthStack from "./AuthNavigation";
import MainAppBottomTabs from "./MainAppBottomTab";

const Stack = createStackNavigator()

export default function MainAppStack() {
    return (
        <Stack.Navigator screenOptions={{headerShown:false}}>
            <Stack.Screen name='AuthStack' component={AuthStack} />
            <Stack.Screen name='MainAppBottomTabs' component={MainAppBottomTabs} />
        </Stack.Navigator>
    )
}
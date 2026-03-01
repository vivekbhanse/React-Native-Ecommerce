import { createStackNavigator } from "@react-navigation/stack";
import SingInScreen from "../screen/auth/SignInScreen";
import SingUpScreen from "../screen/auth/SignUpScreen";

const Stack = createStackNavigator()

export default function AuthStack() {
    return (
        <Stack.Navigator screenOptions={{headerShown:false}}>
            <Stack.Screen name='SignInScreen' component={SingInScreen} />
            <Stack.Screen name='SingUpScreen' component={SingUpScreen} />
        </Stack.Navigator>
    )
}
import { Text, View, StyleSheet } from "react-native";
import AppSaveView from "../../components/views/AppSaveView";
import { sharedPaddingHorizontal } from "../../styles/sharedStyles";
import HomeHeader from "../../components/headers/HomeHeader";
import { SafeAreaView } from "react-native-safe-area-context";

const CartScreen = () => {
    return (
        <SafeAreaView>
            <HomeHeader />
            <View>
                <Text>this is Cart screen</Text>
            </View>
        </SafeAreaView>
    )
}
export default CartScreen;

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        paddingHorizontal: sharedPaddingHorizontal
    },
})
import { Text, View, StyleSheet } from "react-native";
import AppSaveView from "../../components/views/AppSaveView";
import { sharedPaddingHorizontal } from "../../styles/sharedStyles";
import HomeHeader from "../../components/headers/HomeHeader";
import { SafeAreaView } from "react-native-safe-area-context";
import EmptyCart from "./EmptyCart";
import AppText from "../../components/texts/AppText";

const CartScreen = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <HomeHeader />

      <View style={styles.container}>
        <EmptyCart />
      </View>
    </SafeAreaView>
  );
};
export default CartScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },

  container: {
    flex: 1,
    // alignItems: "center",
    // paddingHorizontal: sharedPaddingHorizontal,
  },
});
import { Text, View, StyleSheet } from "react-native";
import AppSaveView from "../../components/views/AppSaveView";
import { sharedPaddingHorizontal } from "../../styles/sharedStyles";
import HomeHeader from "../../components/headers/HomeHeader";
import { SafeAreaView } from "react-native-safe-area-context";
import EmptyCart from "./EmptyCart";
import AppText from "../../components/texts/AppText";
import { useNavigation } from '@react-navigation/native';
import { FlatList } from "react-native-gesture-handler";
import { products } from "../../data/products";
import { s, vs } from "react-native-size-matters";
import CartItem from "../../components/cart/CartItem";
import TotalView from "../../components/cart/TotalView";
import AppButton from "../../components/buttons/AppButton";

const CartScreen = () => {

const navigation = useNavigation()
  return (
    <SafeAreaView style={styles.safeArea}>
      <HomeHeader />

      <View style={styles.container}>
        {/* <EmptyCart /> */}
        <FlatList
          data={products}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <CartItem
              image={item.imageURL}
              title={item.title}
              price={item.price.toString()}
              onDelete={() => console.log("Deleted:", item.title)}
            />
          )}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            // paddingHorizontal: s(10),
          }}
          ItemSeparatorComponent={() => (
            <View style={{ height: s(10) }} />
          )}
        />
        <View>
          <TotalView sumOrder={1234} orderTotal={12345} />
          {/* <AppButton title="Continue" onPress={() =>navigation.navigate("CheckoutScreen")} /> */}
             <AppButton title="Continue" onPress={() => navigation.navigate("CheckoutScreen")} />
        </View>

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
    marginTop: s(10),
    // alignItems: "center",
    padding: sharedPaddingHorizontal,
  },
});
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
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../store/store";
import { clearCart, decreaseQty, increaseQty, removeItemFromCart } from "../../store/reducers/cartSlice";
import { shipping, taxes } from "../../constants/Constants";

const CartScreen = () => {
  const dispatch = useDispatch()
  const navigation = useNavigation()
  const { items } = useSelector((state: RootState) => state.cartSlice)
  const totalproductPriceSun = items.reduce((acc, item) => acc + item.sum, 0)
  const orderTotal = totalproductPriceSun + shipping + taxes
  console.log(items)
  return (
    <SafeAreaView style={styles.safeArea}>
      <HomeHeader />

      <View style={styles.container}>
        {
          items.length > 0 ?
            <View>
              <FlatList
                data={items}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                  <CartItem
                    image={item.imageURL}
                    title={item.title}
                    price={item.sum.toString()}
                    itemCount={item.qty}
                    onDelete={() => { dispatch(removeItemFromCart(item.id)) }}
                    onDecrease={() => { dispatch(decreaseQty(item.id)) }}
                    onIncrease={() => { dispatch(increaseQty(item.id)) }}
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
                <TotalView sumOrder={orderTotal} orderTotal={totalproductPriceSun} />
                {/* <AppButton title="Continue" onPress={() =>navigation.navigate("CheckoutScreen")} /> */}
                <AppButton title="Continue" onPress={() => navigation.navigate("CheckoutScreen")} />
              </View>
            </View>
            :
            <EmptyCart />
        }


        {/* <EmptyCart /> */}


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
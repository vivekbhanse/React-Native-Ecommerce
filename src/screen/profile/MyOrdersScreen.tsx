import { SafeAreaView } from "react-native-safe-area-context";
import { FlatList, StyleSheet, View } from "react-native";
import { useNavigation } from "@react-navigation/native";


import { sharedPaddingHorizontal } from "../../styles/sharedStyles";
import OrderItems from "../../components/cards/OrderItems";

const ordersData = [
  {
    id: "1",
    totalPrice: 140,
    status: "Delivered",
    orderDate: "12 Mar 2026",
    deliveryDate: "15 Mar 2026",
  },
  {
    id: "2",
    totalPrice: 90,
    status: "Pending",
    orderDate: "10 Mar 2026",
    deliveryDate: "13 Mar 2026",
  },
  {
    id: "3",
    totalPrice: 220,
    status: "Cancelled",
    orderDate: "08 Mar 2026",
    deliveryDate: "11 Mar 2026",
  },
];

const MyOrdersScreen = () => {
  const navigation = useNavigation();

  const renderItem = ({ item }) => (
    <OrderItems
      totalPrice={item.totalPrice}
      status={item.status}
      orderDate={item.orderDate}
      deliveryDate={item.deliveryDate}
    />
  );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={ordersData}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
      />
    </SafeAreaView>
  );
};

export default MyOrdersScreen;

const styles = StyleSheet.create({
  container: {
    
    paddingHorizontal: sharedPaddingHorizontal,
  },
});
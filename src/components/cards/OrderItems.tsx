import { StyleSheet, View } from "react-native";
import { s, vs } from "react-native-size-matters";
import { AppColors } from "../../styles/colors";
import AppText from "../texts/AppText";
import { commonStyles } from "../../styles/sharedStyles";

interface OrderItemsProps {
  totalPrice: number;
  status: string;
  orderDate: string;
  deliveryDate: string;
}

const OrderItems = ({
  totalPrice,
  status,
  orderDate,
  deliveryDate,
}: OrderItemsProps) => {
  return (
    <View style={styles.container}>
      
      <AppText varient="medium" style={styles.title}>
        Order Details :
      </AppText>

      <View style={styles.breaker} />

      <View style={styles.detailsContainer}>
        
        <View style={styles.row}>
          <AppText varient="medium">Total Price:</AppText>
          <AppText varient="medium">${totalPrice}</AppText>
        </View>

        <View style={styles.row}>
          <AppText varient="medium">Status:</AppText>
          <AppText varient="medium" style={styles.redText}>
            {status}
          </AppText>
        </View>

        <View style={styles.row}>
          <AppText varient="medium">Order Date:</AppText>
          <AppText varient="medium">{orderDate}</AppText>
        </View>

        <View style={styles.row}>
          <AppText varient="medium">Delivery Date:</AppText>
          <AppText varient="medium">{deliveryDate}</AppText>
        </View>

      </View>
    </View>
  );
};

export default OrderItems;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    backgroundColor: AppColors.background,
    borderRadius: s(10),
    ...commonStyles.shadow,
    padding: s(10),
  },

  title: {
    marginBottom: vs(5),
  },

  breaker: {
    height: s(1),
    width: "100%",
    backgroundColor: AppColors.blueGray,
    marginBottom: vs(8),
  },

  detailsContainer: {
    gap: vs(5),
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  redText: {
    color: "red",
    fontSize: s(12),
  },
});
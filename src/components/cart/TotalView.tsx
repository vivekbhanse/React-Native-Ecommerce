import { StyleSheet, View } from "react-native";
import { s, vs } from "react-native-size-matters";
import { AppColors } from "../../styles/colors";
import AppText from "../texts/AppText";
import { shipping, taxes } from "../../constants/Constants";



interface TotalViewProps {
  orderTotal: number;
  sumOrder:number;
}

const TotalView = ({ orderTotal, sumOrder }: TotalViewProps) => {
//   const sum = orderTotal + taxes + shippingFees;

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <AppText style={styles.textTitle}>Order Total :</AppText>
        <AppText style={styles.textPrice}>$ {orderTotal}</AppText>
      </View>

      <View style={styles.row}>
        <AppText style={styles.textTitle}>Taxes :</AppText>
        <AppText style={styles.textPrice}>$ {taxes}</AppText>
      </View>

      <View style={styles.row}>
        <AppText style={styles.textTitle}>Shipping fees :</AppText>
        <AppText style={styles.textPrice}>$ {shipping}</AppText>
      </View>

      <View style={styles.separator} />

      <View style={styles.row}>
        <AppText style={styles.textTitle}>Sum :</AppText>
        <AppText style={styles.textPrice}>$ {sumOrder}</AppText>
      </View>
    </View>
  );
};

export default TotalView;

const styles = StyleSheet.create({
  container: {
    // padding: s(10),
  },
  row: {
    flexDirection: "row",
    marginBottom: vs(10),
    justifyContent: "space-between",
  },
  textTitle: {
    fontSize: s(16),
    flex: 1,
  },
  textPrice: {
    fontSize: s(16),
    color: AppColors.primary,
  },
  separator: {
    height: s(1),
    width: "100%",
    backgroundColor: AppColors.primary,
    marginBottom: vs(10),
  },
});
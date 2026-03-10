import React, { memo } from "react";
import { Image, Pressable, StyleSheet, View } from "react-native";
import { s, vs } from "react-native-size-matters";
import { AntDesign, FontAwesome } from "@expo/vector-icons";

import { AppColors } from "../../styles/colors";
import { AppFonts } from "../../constants/AppFonts";
import AppText from "../texts/AppText";

interface CartItemProps {
  title: string;
  price: string | number;
  itemCount: string | number;
  image: string;
  onDelete: () => void;
  onIncrease: () => void;
  onDecrease: () => void;
}

const CartItem: React.FC<CartItemProps> = ({ title, price, image, itemCount, onDelete, onIncrease, onDecrease }) => {
  return (
    <View style={styles.container}>

      <Image
        style={styles.image}
        source={{ uri: image }}
        resizeMode="cover"
      />

      <View style={styles.detailContainer}>
        <AppText style={styles.title}>{title}</AppText>
        <AppText style={styles.price}>{price}</AppText>
        <View style={styles.qtyContainer}>
          <Pressable style={styles.iconButton} onPress={onDecrease}>
            <FontAwesome name='minus' size={s(10)} color={AppColors.primary} />
          </Pressable>
          <AppText style={styles.textQty}>{itemCount}</AppText>
          <Pressable style={styles.iconButton} onPress={onIncrease}>
            <FontAwesome name='plus' size={s(10)} color={AppColors.primary} />
          </Pressable>
        </View>
      </View>

      <View style={styles.deleteContainer}>
        <Pressable style={styles.deleteButton} onPress={onDelete}>
          <AntDesign name="delete" size={s(14)} color="red" />
          <AppText style={styles.deleteText}>delete</AppText>
        </Pressable>
      </View>

    </View>
  );
};

export default CartItem;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    width: "100%",
    borderBottomWidth: 1,
    paddingBottom: vs(10),
    borderColor: AppColors.blueGray,
    alignItems: "center",

  },

  image: {
    height: s(80),
    width: s(80),
    borderRadius: s(10),
  },

  detailContainer: {
    flex: 3.5,
    marginLeft: s(10),
  },

  title: {
    fontFamily: AppFonts.Medium,
  },

  price: {
    marginTop: vs(5),
  },

  deleteContainer: {
    justifyContent: "flex-end",
  },

  deleteButton: {
    flexDirection: "row",
    alignItems: "center",

  },

  deleteText: {
    fontSize: s(12),
    color: AppColors.medGray,
    marginLeft: s(7),
    fontFamily: AppFonts.Medium,

  },
  qtyContainer: {
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    paddingHorizontal: s(5),
    borderRadius: s(30),
    borderWidth: s(1),
    borderColor: AppColors.blueGray,
    width: s(80),
    paddingVertical: vs(5)
  },

  iconButton: {
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: AppColors.lightGray,
    padding: s(5),
    height: s(28),
    width: s(20),
    borderRadius: s(10),
  },
  textQty: {
    textAlign: "center",
    flex: 1,
    color: AppColors.primary
  }
});
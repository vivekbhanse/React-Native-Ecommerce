import { View, StyleSheet, Image, TouchableOpacity } from "react-native"
import { s, vs } from 'react-native-size-matters'
import { AppColors } from "../../styles/colors"
import AppText from "../texts/AppText"
import { AppFonts } from "../../constants/AppFonts"
import { Ionicons } from "@expo/vector-icons"
import { commonStyles } from "../../styles/sharedStyles"
import { FC } from "react"
interface ProductCardProps {
    image: string;
    title: string;
    price: string;
    addToCardPress?: () => void;
}

const ProductCards: FC<ProductCardProps> = ({
    image,
    title,
    price,
    addToCardPress,
}) => {
    return (
        <View style={styles.container}>
            <TouchableOpacity style={styles.addToCartButton}
                onPress={addToCardPress}
                activeOpacity={0.7}>
                <Ionicons name='cart' size={s(15)} color={AppColors.white} />
            </TouchableOpacity>

            <View style={styles.imageContainer}>
                <Image style={styles.image} source={{ uri: image }} />
            </View>

            <View style={styles.detailsContainer}>
                <AppText style={styles.titleText}
                    numberOfLines={1}
                    ellipsizeMode="tail"
                >
                    {title}
                </AppText>

                <AppText style={styles.priceText}>
                    {price + " $"}
                </AppText>
            </View>
        </View>
    )

}


const styles = StyleSheet.create({
    container: {
        height: vs(190),
        width: "48%",
        backgroundColor: AppColors.background,
        borderRadius: s(10),
        // borderWidth: 1,
        ...commonStyles.shadow
    },
    imageContainer: {
        overflow: "hidden",
        borderTopLeftRadius: s(10),
        borderTopRightRadius: s(10),
        height: vs(130),
        width: "100%"
    },
    image: {
        height: "100%",
        width: "100%",
        resizeMode: "contain"
    },
    detailsContainer: {
        paddingTop: s(10),
        paddingBottom: s(14),
        paddingHorizontal: s(10)
    },
    titleText: {
        fontSize: s(14),
        fontFamily: AppFonts.Medium,
        color: AppColors.primary
    },
    priceText: {
        fontSize: s(14),
        fontFamily: AppFonts.Bold,
        color: AppColors.primary,
        marginTop: vs(7)
    },
    addToCartButton: {
        height: s(28),
        width: s(28),
        position: "absolute",
        left: 5,
        top: 5,
        borderRadius: s(14),
        backgroundColor: AppColors.primary,
        zIndex: 1,
        justifyContent: 'center',
        alignItems: 'center',

    }
})
export default ProductCards
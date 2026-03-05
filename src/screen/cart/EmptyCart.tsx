import { StyleSheet, View } from "react-native"
import AppText from "../../components/texts/AppText"
import { s, vs } from "react-native-size-matters"
import { AppFonts } from "../../constants/AppFonts"
import { AppColors } from "../../styles/colors"
import AppButton from "../../components/buttons/AppButton"
import { useNavigation } from '@react-navigation/native';
import { MaterialCommunityIcons } from "@expo/vector-icons"

const EmptyCart = () => {
    const navigation = useNavigation()
    return (
        <View style={styles.container}>
            <MaterialCommunityIcons  style={styles.icon} name='shopping-outline' size={s(100)} color={AppColors.primary}/>

          
            <AppText style={styles.title}>Your Cart is Empty</AppText>
            <AppText style={styles.subtitle}>Browse our product and find something</AppText>
            <AppButton style={styles.button} title="Start Shopping" onPress={() => navigation.navigate("Home")} />
        </View>
    )
}

export default EmptyCart;

const styles = StyleSheet.create({
    container: {
        flex:1,
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: s(20)
    },
    title: {
        fontSize: s(20),
        fontFamily: AppFonts.Bold,
        color: AppColors.primary,
        marginBottom: vs(10)
    },
    subtitle: {
        fontSize: s(16),
        fontFamily: AppFonts.Medium,
        color: AppColors.medGray,
        textAlign: "center",
        marginBottom: vs(20)
    },
    button:{
        width:"80%"
    },
    icon:{
            marginBottom:vs(20),
            opacity:.9
    }

})
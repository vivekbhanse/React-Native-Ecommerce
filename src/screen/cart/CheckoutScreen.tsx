import { View, Text, StyleSheet, Image, ActivityIndicator } from "react-native"
import AppSaveView from "../../components/views/AppSaveView"
import { commonStyles, sharedPaddingHorizontal } from "../../styles/sharedStyles"
import { IMAGES } from "../../constants/images-paths"
import { s, vs } from 'react-native-size-matters'
import AppTextInput from "../../components/inputs/AppTextInput"
import { useEffect, useState } from "react"
import AppText from "../../components/texts/AppText"
import AppButton from "../../components/buttons/AppButton"
import { AppColors } from "../../styles/colors"
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context'
import { IS_ANDROID, IS_IOS } from "../../constants/Constants"


const CheckoutScreen = () => {

    const navigation = useNavigation()



    return (
        <SafeAreaView style={styles.container}>
            <View style={{paddingHorizontal:sharedPaddingHorizontal}}>

            
            <View style={styles.inputContainer}>
                <AppTextInput placeholder="Full Name"></AppTextInput>
                <AppTextInput keyboardType="number-pad" maxLength={(10)} placeholder="Phone Number"></AppTextInput>
                <AppTextInput placeholder="Detailed Address"></AppTextInput>
            </View>
            </View>
            <View>
            </View>
            <View style={styles.bottomButtonContainer}>
                <AppButton title="Confirm" ></AppButton>
            </View>
        </SafeAreaView >
    )
}
export default CheckoutScreen

const styles = StyleSheet.create({
    container: {
    flex: 1,
    justifyContent: "space-between",
  },

    inputContainer: {
        ...commonStyles.shadow,
        padding: s(8),
        borderRadius: s(8),
        backgroundColor: AppColors.white,
        marginTop:IS_IOS ? vs(15) : undefined,
        paddingTop:vs(15)
    },
    bottomButtonContainer: {
        paddingHorizontal: sharedPaddingHorizontal,
        position: "absolute",
        width: "100%",
        bottom: IS_ANDROID ? vs(15) : 0,
        borderTopWidth: 1,
        borderColor: AppColors.lightGray,
        paddingTop: vs(10)
    }
})


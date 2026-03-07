import { View, Text, StyleSheet, Image, ActivityIndicator, Alert } from "react-native"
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
import AppTextInputController from "../../components/inputs/AppTextInputController"
import { useForm } from "react-hook-form"


const CheckoutScreen = () => {

    const { control, handleSubmit } = useForm();
    const onSubmit = (data: any) => {
        console.log(data);
        Alert.alert(JSON.stringify(data))
    };
    const navigation = useNavigation()

    return (
        <SafeAreaView style={styles.container}>
            <View style={{ paddingHorizontal: sharedPaddingHorizontal }}>
                <View style={styles.inputContainer}>
                    <AppTextInputController
                        name="fullName"
                        control={control}
                        placeholder="Full Name"
                        rules={{ required: "Full Name is required" }}
                    />

                    <AppTextInputController
                        name="phone"
                        control={control}
                        placeholder="Phone Number"
                        keyboardType="number-pad"
                        maxLength={10}
                        rules={{
                            required: "Phone number is required",
                            minLength: {
                                value: 10,
                                message: "Phone number must be 10 digits",
                            },
                            maxLength: {
                                value: 10,
                                message: "Phone number must be 10 digits",
                            },
                            pattern: {
                                value: /^[0-9]+$/,
                                message: "Only numbers allowed",
                            },
                        }}
                    />

                    <AppTextInputController
                        name="address"
                        control={control}
                        placeholder="Detailed Address"
                        rules={{ required: "Address is required" }}
                    /></View>
            </View>
            <View>
            </View>
            <View style={styles.bottomButtonContainer}>
                <AppButton title="Confirm" onPress={handleSubmit(onSubmit)}></AppButton>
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
        marginTop: IS_IOS ? vs(15) : undefined,
        paddingTop: vs(15)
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


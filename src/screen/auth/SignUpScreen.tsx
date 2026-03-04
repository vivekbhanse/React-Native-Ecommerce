import { View, Text, StyleSheet, Image } from "react-native"
import AppSaveView from "../../components/views/AppSaveView"
import { sharedPaddingHorizontal } from "../../styles/sharedStyles"
import { IMAGES } from "../../constants/images-paths"
import { s, vs } from 'react-native-size-matters'
import AppTextInput from "../../components/inputs/AppTextInput"
import { useState } from "react"
import AppText from "../../components/texts/AppText"
import AppButton from "../../components/buttons/AppButton"
import { AppColors } from "../../styles/colors"
import { useNavigation } from '@react-navigation/native';
import {SafeAreaView } from 'react-native-safe-area-context'

const SingUpScreen = () => {
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [usename, setUserName] = useState<string>("")
        const navigation = useNavigation()
    return (
        <SafeAreaView  style={styles.container}>
            <Image source={IMAGES.appLogo} style={styles.logo} />
            <AppTextInput placeholder="User Name" onChangeText={setUserName} />
            <AppTextInput placeholder="Email" onChangeText={setEmail} />
            <AppTextInput placeholder="Password" onChangeText={setPassword} secureTextEntry />
            <AppText style={styles.appName}>Smart E-Commerce</AppText>
            <AppButton title="Create new account" />
            <AppButton title="Go to Sign In" style={styles.signInButton} textColor={AppColors.primary} onPress={()=> navigation.navigate("SignInScreen")} />
        </SafeAreaView >
    )
}
export default SingUpScreen

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        paddingHorizontal: sharedPaddingHorizontal
    },
    logo: {
        height: s(150),
        width: s(150),
        marginBottom: vs(30)
    },
    appName: {
        fontSize: s(16),
        marginBottom: vs(15)
    },
    signInButton: {
        backgroundColor: AppColors.white,
        borderWidth: 1,
        marginTop: vs(15),
        borderColor: AppColors.primary
    }
})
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

const SingInScreen = () => {
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const navigation = useNavigation()
    return (
        <AppSaveView style={styles.container}>
            <Image source={IMAGES.appLogo} style={styles.logo} />
            <AppTextInput placeholder="Email" onChangeText={setEmail} />
            <AppTextInput placeholder="Password" onChangeText={setPassword} secureTextEntry />
            <AppText style={styles.appName}>Smart E-Commerce</AppText>
            <AppButton title="Login"  onPress={()=> navigation.navigate("MainAppBottomTabs")}/>
            <AppButton title="Sign Up" style={styles.registerButton} textColor={AppColors.primary} onPress={()=> navigation.navigate("SingUpScreen")}/>
        </AppSaveView>
    )
}
export default SingInScreen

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
    registerButton: {
        backgroundColor: AppColors.white,
        borderWidth: 1,
        marginTop: vs(15),
        borderColor: AppColors.primary
    }
})
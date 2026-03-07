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
import HomeHeader from "../../components/headers/HomeHeader"
import { SafeAreaView  } from "react-native-safe-area-context";
import ProfileSectionButton from "../../components/buttons/ProfileSectionButton"
const ProfileScreen = () => {
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [usename, setUserName] = useState<string>("")
        const navigation = useNavigation()
    return (
        <SafeAreaView  >
            <HomeHeader />
            <AppText varient="bold" style={{fontSize:s(18), marginTop:s(10)}}> Hello, Vivek</AppText>
            <View style={{paddingHorizontal:sharedPaddingHorizontal}}>
            <ProfileSectionButton title={"My Order"} onPress={()=>
                navigation.navigate("MyOrdersScreen")
            }/>
            <ProfileSectionButton title={"Language"}/>
            <ProfileSectionButton title={"Logout"}/>
            </View>
        </SafeAreaView >
    )
}
export default ProfileScreen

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
import { Text, View, StyleSheet, Image } from "react-native";
import AppSaveView from "../../components/views/AppSaveView";
import { sharedPaddingHorizontal } from "../../styles/sharedStyles";
import { AppColors } from "../../styles/colors";
import { s, vs } from 'react-native-size-matters'
import { IMAGES } from "../../constants/images-paths";

const HomeHeader = () => {
    return (
        <View style={styles.container2}>
            <Image style={styles.logo}source={IMAGES.appLogo}/>
        </View>
    )
}
export default HomeHeader;

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        paddingHorizontal: sharedPaddingHorizontal
    },
    container2: {
        backgroundColor: AppColors.primary,
        alignItems: 'center',
        justifyContent: 'center',
        paddingBottom: vs(10)
    }
,
logo:{
    height:vs(40),
    width:vs(40),
    tintColor:AppColors.white
}
})
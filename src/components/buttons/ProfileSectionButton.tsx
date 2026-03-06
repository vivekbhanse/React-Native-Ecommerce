import { StyleSheet, TouchableOpacity, View } from "react-native"
import AppText from "../texts/AppText"
import { AppColors } from "../../styles/colors"
import { s, vs } from "react-native-size-matters";
import { AppFonts } from "../../constants/AppFonts";
import { MaterialIcons } from "@expo/vector-icons";
const ProfileSectionButton = ({ onPress, title }) => {
    return (
        <TouchableOpacity onPress={onPress} style={styles.container}>
            <View style={styles.textContainer}>
                <AppText style={styles.textTitle}>{title}</AppText>
            </View>

            <View>
                <MaterialIcons name="arrow-forward-ios" size={s(14)} color={AppColors.medGray}/>
            </View>
        </TouchableOpacity>
    )
}

export default ProfileSectionButton;

const styles = StyleSheet.create({
    container: {
        width: "100%",
        borderBottomColor: AppColors.blueGray,
        paddingBottom: vs(10),
        marginTop: vs(14),
        flexDirection: "row",
        borderBottomWidth:s(2)
    },
    textTitle: {
        fontSize: s(16),
        fontFamily: AppFonts.Medium,
        color: AppColors.primary
    },
    textContainer: {
        flex: 5,
        justifyContent: "flex-start",
        alignItems: "flex-start",
        marginHorizontal: s(8)
    }
})
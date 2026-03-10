import React, { useState } from "react";
import { View, StyleSheet, Alert } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { s, vs } from "react-native-size-matters";

import { sharedPaddingHorizontal } from "../../styles/sharedStyles";
import { AppColors } from "../../styles/colors";

import HomeHeader from "../../components/headers/HomeHeader";
import AppText from "../../components/texts/AppText";
import ProfileSectionButton from "../../components/buttons/ProfileSectionButton";
import ProgressDialog from "../../components/headers/ProgressDialog";
import { SafeAreaView } from "react-native-safe-area-context";
import { logoutUser } from "../../components/utils/logoutUser";
import FlashMessage from "react-native-flash-message";


const ProfileScreen = () => {
  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);

  // Dummy user data, can be replaced with actual auth user
  const userName = "Vivek";
  const confirmLogout = () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Logout",
          style: "destructive",
          onPress: handleLogout,
        },
      ],
      { cancelable: true }
    );
  };
  const handleLogout = async () => {
    setLoading(true);
    const success = await logoutUser();
    setTimeout(() => {
      setLoading(false);

    if (success) {
      // Navigate to auth flow after logout and clear stack
      navigation.replace("AuthStack", {
        screen: "SignInScreen",
      })
    }
    }, 2000);


    
  };

  return (
    <SafeAreaView style={styles.container}>
      <FlashMessage position="top" />
      <HomeHeader />

      <AppText varient="bold" style={styles.greeting}>
        Hello, {userName}
      </AppText>

      <View style={{ paddingHorizontal: sharedPaddingHorizontal }}>
        <ProfileSectionButton
          title="My Orders"
          onPress={() => navigation.navigate("MyOrdersScreen")}
        />
        <ProfileSectionButton title="Language" />
        <ProfileSectionButton title="Logout" onPress={confirmLogout} />
      </View>

      {/* Show progress dialog when logging out */}
      <ProgressDialog visible={loading} message="Logging out..." />
    </SafeAreaView>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.white,
  },
  greeting: {
    fontSize: s(18),
    marginTop: s(10),
    marginLeft: sharedPaddingHorizontal,
  },
});
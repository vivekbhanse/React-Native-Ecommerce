import React, { useState } from "react";
import { View, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { s } from "react-native-size-matters";
import { SafeAreaView } from "react-native-safe-area-context";

import { sharedPaddingHorizontal } from "../../styles/sharedStyles";
import { AppColors } from "../../styles/colors";

import HomeHeader from "../../components/headers/HomeHeader";
import AppText from "../../components/texts/AppText";
import ProfileSectionButton from "../../components/buttons/ProfileSectionButton";
import ProgressDialog from "../../components/headers/ProgressDialog";

import { logoutUser } from "../../components/utils/logoutUser";

const ProfileScreen = () => {
  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);

  const userName = "Vivek";

  const handleLogout = async () => {
    setLoading(true);
    const success = await logoutUser();
    setLoading(false);

    if (success) {
      // Make sure the screen name matches your stack navigator exactly
      navigation.reset({
        index: 0,
        routes: [{ name: "SignInScreen" }], 
      });
    }
  };

  return (
    <SafeAreaView style={styles.container}>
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
        <ProfileSectionButton title="Logout" onPress={handleLogout} />
      </View>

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
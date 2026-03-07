import { View, StyleSheet, Image } from "react-native";
import { sharedPaddingHorizontal } from "../../styles/sharedStyles";
import { IMAGES } from "../../constants/images-paths";
import { s, vs } from "react-native-size-matters";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useForm } from "react-hook-form";

import AppText from "../../components/texts/AppText";
import AppButton from "../../components/buttons/AppButton";
import AppTextInputController from "../../components/inputs/AppTextInputController";
import { AppColors } from "../../styles/colors";

const SingInScreen = () => {
  const navigation = useNavigation();

  const { control, handleSubmit } = useForm();

  const onSubmit = (data: any) => {
    console.log(data);
    navigation.navigate("MainAppBottomTabs");
  };

  return (
    <SafeAreaView style={styles.container}>
      <Image source={IMAGES.appLogo} style={styles.logo} />

      {/* Email */}
      <AppTextInputController
        name="email"
        control={control}
        placeholder="Email"
        keyboardType="email-address"
        rules={{
          required: "Email is required",
          pattern: {
            value: /^\S+@\S+$/i,
            message: "Enter a valid email",
          },
        }}
      />

      {/* Password */}
      <AppTextInputController
        name="password"
        control={control}
        placeholder="Password"
        secureTextEntry
        rules={{
          required: "Password is required",
          minLength: {
            value: 6,
            message: "Password must be at least 6 characters",
          },
        }}
      />

      <AppText style={styles.appName}>Smart E-Commerce</AppText>

      <AppButton title="Login" onPress={handleSubmit(onSubmit)} />

      <AppButton
        title="Sign Up"
        style={styles.registerButton}
        textColor={AppColors.primary}
        onPress={() => navigation.navigate("SingUpScreen")}
      />
    </SafeAreaView>
  );
};

export default SingInScreen;

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    paddingHorizontal: sharedPaddingHorizontal,
  },
  logo: {
    height: s(150),
    width: s(150),
    marginBottom: vs(30),
  },
  appName: {
    fontSize: s(16),
    marginBottom: vs(15),
  },
  registerButton: {
    backgroundColor: AppColors.white,
    borderWidth: 1,
    marginTop: vs(15),
    borderColor: AppColors.primary,
  },
});
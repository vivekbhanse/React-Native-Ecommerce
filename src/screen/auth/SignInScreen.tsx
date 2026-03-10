import { View, StyleSheet, Image, KeyboardAvoidingView, Platform } from "react-native";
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
import { signInWithEmailAndPassword } from "firebase/auth";

import { showMessage } from "react-native-flash-message";
import { auth } from "../../config/firebase";
import FlashMessage from "react-native-flash-message";
import { useState } from "react";
import ProgressDialog from "../../components/headers/ProgressDialog";
import ExitAppHandler from "../../navigation/ExitAppHandler";
import { ScrollView } from "react-native-gesture-handler";
const SignInScreen = () => {
  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);
  type FormData = {
    email: string;
    password: string;
  };

  const { control, handleSubmit } = useForm<FormData>({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: FormData) => {
    try {
      setLoading(true);
      const userCredentials = await signInWithEmailAndPassword(
        auth,
        data.email,
        data.password
      );

      const user = userCredentials.user;

      console.log("User UID:", user.uid);
      console.log("User Email:", user.email);

      navigation.reset({
        index: 0,   // not allow to back screen
        routes: [{ name: "MainAppBottomTabs" }],
      });

    } catch (error: any) {

      let message = "Something went wrong. Please try again.";

      switch (error.code) {
        case "auth/invalid-email":
          message = "Invalid email format.";
          break;

        case "auth/user-not-found":
          message = "No account found with this email.";
          break;

        case "auth/wrong-password":
          message = "Incorrect password.";
          break;

        case "auth/invalid-credential":
          message = "Invalid email or password.";
          break;

        case "auth/too-many-requests":
          message = "Too many login attempts. Try again later.";
          break;

        case "auth/network-request-failed":
          message = "Network error. Check your internet connection.";
          break;
        default:
          message = error?.message || "Unexpected error occurred.";
          break;

      }
      console.log("Error : " + message)
      showMessage({
        message,
        type: "danger",
        icon: "danger",
        duration: 3000,
      });
    } finally {
      setLoading(false);
    }
  };
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
        >
          <FlashMessage position="center" />

          <Image source={IMAGES.appLogo} style={styles.logo} />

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
            onPress={() => navigation.replace("SignUpScreen")}
          />

          <ProgressDialog visible={loading} message="Logging in..." />

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default SignInScreen;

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
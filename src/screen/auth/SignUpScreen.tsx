import React, { useState } from "react";
import { StyleSheet, Image, Platform, ScrollView, KeyboardAvoidingView } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useForm } from "react-hook-form";
import { s, vs } from "react-native-size-matters";

import AppText from "../../components/texts/AppText";
import AppButton from "../../components/buttons/AppButton";
import AppTextInputController from "../../components/inputs/AppTextInputController";

import FlashMessage, { showMessage } from "react-native-flash-message";

import { AppColors } from "../../styles/colors";
import { IMAGES } from "../../constants/images-paths";
import { sharedPaddingHorizontal } from "../../styles/sharedStyles";

import { createUserWithEmailAndPassword, AuthError } from "firebase/auth";
import { auth } from "../../config/firebase";
import ProgressDialog from "../../components/headers/ProgressDialog";
import { SafeAreaView } from "react-native-safe-area-context";

type FormData = {
  username: string;
  email: string;
  password: string;
};

const SignUpScreen = () => {
  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);

  const { control, handleSubmit, reset } = useForm<FormData>({
    defaultValues: { username: "", email: "", password: "" },
  });

  // Helper: Firebase error messages
  const getFirebaseErrorMessage = (error: AuthError) => {
    switch (error.code) {
      case "auth/email-already-in-use":
        return "This email is already registered.";
      case "auth/invalid-email":
        return "Invalid email format.";
      case "auth/operation-not-allowed":
        return "Email/password accounts are not enabled.";
      case "auth/weak-password":
        return "Password is too weak (min 6 characters).";
      case "auth/network-request-failed":
        return "Network error. Check your connection.";
      default:
        return error?.message || "Unexpected error occurred.";
    }
  };

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      const userCredentials = await createUserWithEmailAndPassword(
        auth,
        data.email,
        data.password
      );

      const user = userCredentials.user;
      console.log("User UID:", user.uid);
      console.log("User Email:", user.email);

      showMessage({
        message: "Account created successfully!",
        type: "success",
        icon: "success",
        duration: 2000
      });

      setTimeout(() => {
        reset({
          username: "",
          email: "",
          password: "",
        });
        navigation.reset({
          index: 1,
          routes: [{ name: "AuthStack" }],
        });

      }, 2000);


    } catch (error: any) {
      const message = getFirebaseErrorMessage(error);
      console.log("Signup Error:", message);
      showMessage({ message, type: "danger", icon: "danger", duration: 3000 });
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
          {/* FlashMessage */}
          <FlashMessage position="top" />

          {/* Logo */}
          <Image source={IMAGES.appLogo} style={styles.logo} />

          {/* Username */}
          <AppTextInputController
            name="username"
            control={control}
            placeholder="User Name"
            rules={{ required: "User Name is required" }}
          />

          {/* Email */}
          <AppTextInputController
            name="email"
            control={control}
            placeholder="Email"
            keyboardType="email-address"
            rules={{
              required: "Email is required",
              pattern: { value: /^\S+@\S+$/i, message: "Enter a valid email" },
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

          {/* Signup button */}
          <AppButton
            title="Create new account"
            onPress={handleSubmit(onSubmit)}
          />

          {/* Go to SignIn */}
          <AppButton
            title="Go to Sign In"
            style={styles.signInButton}
            textColor={AppColors.primary}
            onPress={() => navigation.replace("SignInScreen")}
          />

          {/* Progress dialog */}
          <ProgressDialog visible={loading} message="Creating account..." />

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );




}

export default SignUpScreen;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    paddingHorizontal: sharedPaddingHorizontal,
    justifyContent: "center",
  },
  logo: {
    height: s(150),
    width: s(150),
    marginBottom: vs(30),
    alignSelf: "center",
  },
  appName: {
    fontSize: s(16),
    marginVertical: vs(15),
    alignSelf: "center",
  },
  signInButton: {
    backgroundColor: AppColors.white,
    borderWidth: 1,
    borderColor: AppColors.primary,
    marginTop: vs(15),
  },
});
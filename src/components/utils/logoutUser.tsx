
import { showMessage } from "react-native-flash-message";
import { auth } from "../../config/firebase";

export const logoutUser = async (): Promise<boolean> => {
  try {
    await auth.signOut();
    showMessage({
      message: "Logged out successfully",
      type: "success",
      icon: "success",
      duration: 2000,
    });
    return true;
  } catch (error: any) {
    showMessage({
      message: error?.message || "Failed to logout. Try again.",
      type: "danger",
      icon: "danger",
      duration: 3000,
    });
    return false;
  }
};
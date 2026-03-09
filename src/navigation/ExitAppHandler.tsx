import React, { useEffect } from "react";
import { BackHandler, Alert } from "react-native";

type ExitAppHandlerProps = {
  /** 
   * If true, pressing back shows alert to exit the app.
   * If false, the component does nothing (optional for other behaviors)
   */
  enableExitAlert?: boolean;
};

const ExitAppHandler: React.FC<ExitAppHandlerProps> = ({ enableExitAlert = true }) => {
  useEffect(() => {
    if (!enableExitAlert) return;

    const backAction = () => {
      Alert.alert(
        "Hold on!",
        "Are you sure you want to exit the app?",
        [
          { text: "Cancel", onPress: () => null, style: "cancel" },
          { text: "Exit", onPress: () => BackHandler.exitApp() },
        ],
        { cancelable: true }
      );
      return true; // prevent default behavior
    };

    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      backAction
    );

    return () => backHandler.remove();
  }, [enableExitAlert]);

  return null; // No UI, just logic
};

export default ExitAppHandler;
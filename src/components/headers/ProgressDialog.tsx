import React from "react";
import { View, ActivityIndicator, StyleSheet, Modal, Text } from "react-native";
import { AppColors } from "../../styles/colors";
import { s, vs } from "react-native-size-matters";

type ProgressDialogProps = {
  visible: boolean;
  message?: string;
};

const ProgressDialog: React.FC<ProgressDialogProps> = ({ visible, message }) => {
  return (
    <Modal
      transparent
      animationType="fade"
      visible={visible}
      statusBarTranslucent
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          <ActivityIndicator size="large" color={AppColors.primary} />
          {message && <Text style={styles.message}>{message}</Text>}
        </View>
      </View>
    </Modal>
  );
};

export default ProgressDialog;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "center",
    alignItems: "center",
  },
  container: {
    width: s(200),
    paddingVertical: vs(20),
    paddingHorizontal: s(15),
    backgroundColor: AppColors.white,
    borderRadius: 10,
    alignItems: "center",
  },
  message: {
    marginTop: vs(10),
    fontSize: s(14),
    textAlign: "center",
    color: AppColors.black,
  },
});
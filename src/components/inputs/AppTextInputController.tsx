import React from "react";
import { View, TextInput, Text, StyleSheet, KeyboardTypeOptions } from "react-native";
import { Controller, Control } from "react-hook-form";
import AppText from "../texts/AppText";

interface AppTextInputControllerProps {
  name: string;
  control: Control<any>;
  placeholder?: string;
  secureTextEntry?: boolean;
  keyboardType?: KeyboardTypeOptions;
  rules?: object;
  fixedLength?: number;
}

const AppTextInputController = ({
  name,
  control,
  placeholder,
  secureTextEntry = false,
  keyboardType = "default",
  rules,
  fixedLength,
}: AppTextInputControllerProps) => {
  return (
    <View style={styles.container}>
      <Controller
        control={control}
        name={name}
        rules={rules}
        render={({ field: { onChange, value }, fieldState: { error } }) => (
          <>
            <TextInput
              style={[
                styles.input,
                error && styles.inputError
              ]}
              placeholder={placeholder}
              value={value}
              onChangeText={(text) => {
                if (fixedLength) {
                  onChange(text.slice(0, fixedLength));
                } else {
                  onChange(text);
                }
              }}
              secureTextEntry={secureTextEntry}
              keyboardType={keyboardType}
              maxLength={fixedLength}
            />

            {error && <AppText varient="medium" style={styles.error}>{error.message}</AppText>}
          </>
        )}
      />
    </View>
  );
};

export default AppTextInputController;

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
     width: "100%",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    borderRadius: 8,
  },
  inputError: {
    borderColor: "red",
  },
  error: {
    color: "red",
    marginTop: 4,
    fontSize: 12,
  },
});
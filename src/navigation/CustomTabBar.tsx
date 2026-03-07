import React from "react";
import {
  View,
  TouchableOpacity,
  StyleSheet,
  Text,
} from "react-native";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import Ionicons from "@expo/vector-icons/Ionicons";
import { AppColors } from "../styles/colors";
import { s, vs } from "react-native-size-matters";

const CustomTabBar = ({
  state,
  descriptors,
  navigation,
}: BottomTabBarProps) => {
  return (
    <View style={styles.container}>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const isFocused = state.index === index;

        // 🔥 Center Button (index 2 example)
        if (route.name === "Add") {
          return (
            <TouchableOpacity
              key={route.key}
              onPress={() => navigation.navigate(route.name)}
              style={[
          styles.centerButton,
          isFocused && styles.centerButtonActive,
        ]}
            >
              <Ionicons name="add" size={s(28)} color="#fff" />
            </TouchableOpacity>
          );
        }

        let iconName: any;

        if (route.name === "Home") iconName = "home-outline";
        if (route.name === "Cart") iconName = "cart-outline";
        if (route.name === "Profile") iconName = "person-outline";
        if (route.name === "Settings") iconName = "settings-outline";

        return (
          <TouchableOpacity
            key={route.key}
            onPress={() => navigation.navigate(route.name)}
            style={[
              styles.tabItem,
              isFocused && styles.activeTab,
            ]}
          >
            <Ionicons
              name={iconName}
              size={s(20)}
              color={isFocused ? "#fff" : AppColors.primary}
            />
            <Text
              style={{
                color: isFocused ? "#fff" : AppColors.primary,
                fontSize: s(10),
                marginTop: vs(3),
              }}
            >
              {route.name}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    height: vs(70),
    backgroundColor: "#fff",
    elevation: 10,
    alignItems: "center",
    justifyContent: "space-around",
  },

  tabItem: {
    flex:1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: vs(8),
    paddingHorizontal: s(12),
    borderRadius: s(20),
  },

  // 🔥 Water-drop rectangular style
  activeTab: {
    backgroundColor: AppColors.primary,
    borderRadius: s(25),
    paddingHorizontal: s(12),
  },

  // 🔥 Floating Middle Button
  centerButton: {
    // position: "absolute",
    alignSelf: "center",
    backgroundColor: 'grey',
    width: s(50),
    height: s(50),
    borderRadius: s(30),
    justifyContent: "center",
    alignItems: "center",
    bottom: vs(25),
    elevation: 8,
  },
  centerButtonActive: {
    // position: "absolute",
    alignSelf: "center",
    backgroundColor: AppColors.primary,
    width: s(50),
    height: s(50),
    borderRadius: s(30),
    justifyContent: "center",
    alignItems: "center",
    bottom: vs(25),
    elevation: 8,
  },
});
export default CustomTabBar 
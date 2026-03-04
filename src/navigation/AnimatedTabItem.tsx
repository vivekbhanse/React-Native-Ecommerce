import { Animated, TouchableOpacity } from "react-native";
import { useEffect, useRef } from "react";
const AnimatedTabItem = ({
  isFocused,
  children,
  onPress,
  style,
}: any) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.spring(scaleAnim, {
      toValue: isFocused ? 1.15 : 1,
      useNativeDriver: true,
      friction: 5,
    }).start();
  }, [isFocused]);

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
      <Animated.View
        style={[
          style,
          {
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        {children}
      </Animated.View>
    </TouchableOpacity>
  );
};


export default AnimatedTabItem
import { useEffect } from "react";
import { View, Image, Dimensions } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
  Easing,
} from "react-native-reanimated";

import tw from "twrnc";
import { router } from "expo-router";

const { width } = Dimensions.get("window");

export default function Index() {
  const progress = useSharedValue(0);
  const scale = useSharedValue(0.7);
  const opacity = useSharedValue(0);

  useEffect(() => {
    
    scale.value = withSpring(1);
    opacity.value = withTiming(1, {
      duration: 1500,
    });

  
    progress.value = withTiming(width * 0.7, {
      duration: 4000,
      easing: Easing.inOut(Easing.ease),
    });

    
    const timer = setTimeout(() => {
      router.replace("/screans/LoginScreen");
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const progressStyle = useAnimatedStyle(() => {
    return {
      width: progress.value,
    };
  });

  const logoStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
      opacity: opacity.value,
    };
  });

  return (
    <View style={tw`flex-1 bg-white items-center justify-center px-6`}>
      <Animated.View style={logoStyle}>
        <Image
          source={require("../assets/NBSLogo.png")}
          style={tw`w-64 h-64 mb-4`}
          resizeMode="contain"
        />
      </Animated.View>

      <View
        style={tw`w-[70%] h-2 bg-gray-200 rounded-full overflow-hidden`}
      >
        <Animated.View
          style={[
            progressStyle,
            tw`h-full bg-red-500 rounded-full`,
          ]}
        />
      </View>
    </View>
  );
}
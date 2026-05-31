import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  ActivityIndicator,
} from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  withSequence,
  withSpring,
  Easing,
  FadeInDown,
  FadeInUp,
} from "react-native-reanimated";
import tw from "twrnc";
import { router } from "expo-router";
import {LockKeyhole, UserLock,Eye,EyeOff} from "lucide-react-native"

export default function LoginScreen() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [usernameFocused, setUsernameFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  const [isLoading, setIsLoading] = useState(false);


  const buttonScale = useSharedValue(1);

  const handleLogin = () => {
    buttonScale.value = withSequence(
      withTiming(0.95, { duration: 100 }),
      withSpring(1, { damping: 6 })
    );

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      router.replace("/screans/HomeScreen");

    }, 2000)
    
  };

  const buttonAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: buttonScale.value }],
  }));

  return (
    <KeyboardAvoidingView
      style={tw`flex-1`}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <StatusBar barStyle="light-content" backgroundColor="#f52f50" />
      <ScrollView
        contentContainerStyle={tw`flex-grow`}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        
        <View style={tw`bg-red-700 items-center pt-16 pb-10 px-6`}>
          
          <View
            style={[
              tw`w-28 h-28 rounded-full items-center justify-center mb-4`,
              { backgroundColor: "rgba(255,255,255,0.15)" },
            ]}
          >
            <View
              style={[
                tw`w-24 h-24 rounded-full bg-white items-center justify-center`,
                {
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 4 },
                  shadowOpacity: 0.2,
                  shadowRadius: 8,
                  elevation: 8,
                },
              ]}
            >
              <Image
                source={require("../../../assets/NBS.png")}
                style={tw`w-16 h-16`}
                resizeMode="contain"
              />
            </View>
          </View>

          
          <Animated.View entering={FadeInDown.delay(200).duration(600)}>
            <Text
              style={[
                tw`text-white text-3xl font-bold tracking-widest`,
                { fontVariant: ["small-caps"] },
              ]}
            >
              NBS BANK
            </Text>
          </Animated.View>

          
          <Animated.View entering={FadeInDown.delay(350).duration(600)}>
            <Text style={tw`text-red-200 text-sm tracking-wider mt-1`}>
              Your Caring Bank
            </Text>
          </Animated.View>
        </View>

      
        <View
          style={[
            tw`flex-1 bg-white px-6 pt-8 pb-8`,
            {
              borderTopLeftRadius: 28,
              borderTopRightRadius: 28,
              marginTop: -20,
              shadowColor: "#000",
              shadowOffset: { width: 0, height: -4 },
              shadowOpacity: 0.08,
              shadowRadius: 12,
              elevation: 10,
            },
          ]}
        >
        
          <Animated.View entering={FadeInDown.delay(400).duration(600)}>
          
            <Text style={tw`text-gray-400 text-sm mb-8`}>
              Sign in to your account to continue
            </Text>
          </Animated.View>

          
          <Animated.View
            entering={FadeInDown.delay(500).duration(600)}
            style={tw`mb-4`}
          >
            <Text style={tw`text-gray-600 text-xs font-semibold mb-2 ml-1`}>
              USERNAME
            </Text>
            <View
              style={[
                tw`flex-row items-center rounded-2xl px-4 py-3`,
                {
                  backgroundColor: usernameFocused ? "#FFF5F5" : "#F7F8FA",
                  borderWidth: 1.5,
                  borderColor: usernameFocused ? "#f12c4d" : "#EFEFEF",
                },
              ]}
            >
              <Text style={tw`text-gray-400 text-base mr-3`}><UserLock  color="#5330f1"/></Text>
              <TextInput
                style={tw`flex-1 text-gray-800 text-base`}
                placeholder="Enter your username"
                placeholderTextColor="#BDBDBD"
                value={username}
                onChangeText={setUsername}
                onFocus={() => setUsernameFocused(true)}
                onBlur={() => setUsernameFocused(false)}
                autoCapitalize="none"
              />
            </View>
          </Animated.View>

      
          <Animated.View
            entering={FadeInDown.delay(600).duration(600)}
            style={tw`mb-2`}
          >
            <Text style={tw`text-gray-600 text-xs font-semibold mb-2 ml-1`}>
              PASSWORD
            </Text>
            <View
              style={[
                tw`flex-row items-center rounded-2xl px-4 py-3`,
                {
                  backgroundColor: passwordFocused ? "#FFF5F5" : "#F7F8FA",
                  borderWidth: 1.5,
                  borderColor: passwordFocused ? "#C8102E" : "#EFEFEF",
                },
              ]}
            >
              <Text style={tw`text-gray-400 text-base mr-3`}><LockKeyhole color="#ec1b1b" /></Text>
              <TextInput
                style={tw`flex-1 text-gray-800 text-base`}
                placeholder="Enter your password"
                placeholderTextColor="#BDBDBD"
                value={password}
                onChangeText={setPassword}
                onFocus={() => setPasswordFocused(true)}
                onBlur={() => setPasswordFocused(false)}
                secureTextEntry={!showPassword}
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                <Text style={tw`text-gray-400 text-sm`}>
                  {showPassword ? (<Eye color="#5330f1" />) : (<EyeOff color="#5330f1" />)}
                </Text>
              </TouchableOpacity>
            </View>
          </Animated.View>

        
          <Animated.View
            entering={FadeInDown.delay(650).duration(600)}
            style={tw`items-end mb-8`}
          >
            <TouchableOpacity>
              <Text style={tw`text-red-600 text-sm font-semibold`}>
                Forgot Password?
              </Text>
            </TouchableOpacity>
          </Animated.View>

      
          <Animated.View
            entering={FadeInDown.delay(700).duration(600)}
            style={buttonAnimatedStyle}
          >
            <TouchableOpacity
              onPress={handleLogin}
              style={[
                tw`rounded-2xl py-4 items-center`,
                {
                  backgroundColor: "#C8102E",
                  shadowColor: "#C8102E",
                  shadowOffset: { width: 0, height: 6 },
                  shadowOpacity: 0.35,
                  shadowRadius: 12,
                  elevation: 8,
                },
              ]}
            >

                {isLoading ? (
    <ActivityIndicator color="#fff" size="small" />
  ) : (
    <Text style={tw`text-white text-base font-bold tracking-wider`}>
      LOGIN
    </Text>
  )}
             
            </TouchableOpacity>
          </Animated.View>

        
          <Animated.View
            entering={FadeInDown.delay(750).duration(600)}
            style={tw`flex-row items-center my-6`}
          >
            <View style={tw`flex-1 h-px bg-gray-200`} />
            <Text style={tw`text-gray-400 text-xs mx-3`}>OR</Text>
            <View style={tw`flex-1 h-px bg-gray-200`} />
          </Animated.View>

        
          <Animated.View entering={FadeInDown.delay(800).duration(600)}>
            <TouchableOpacity
              style={[
                tw`rounded-2xl py-4 items-center`,
                {
                  borderWidth: 1.5,
                  borderColor: "#003087",
                },
              ]}
            >
              <Text
                style={[tw`text-base font-bold`, { color: "#003087" }]}
              >
                CREATE ACCOUNT
              </Text>
            </TouchableOpacity>
          </Animated.View>

          
          <Animated.View
            entering={FadeInUp.delay(900).duration(600)}
            style={tw`items-center mt-8`}
          >
            <Text style={tw`text-gray-400 text-xs text-center leading-5`}>
              By continuing, you agree to NBS Bank's{"\n"}
              <Text style={tw`text-red-600 font-semibold`}>
                Terms & Conditions
              </Text>
              {"  "}and{"  "}
              <Text style={tw`text-red-600 font-semibold`}>
                Privacy Policy
              </Text>
            </Text>
          </Animated.View>

          
          <Animated.View
            entering={FadeInUp.delay(950).duration(600)}
            style={tw`items-center mt-4`}
          >
            <Text style={tw`text-gray-300 text-xs`}>
              © 2026 NBS Bank · Malawi
            </Text>
          </Animated.View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
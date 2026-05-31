import { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  TextInput,
  Modal,
  Dimensions,
  ActivityIndicator,
} from "react-native";
import Animated, {
  FadeInDown,
  FadeIn,
  useSharedValue,
  useAnimatedStyle,
  withSequence,
  withTiming,
  withSpring,
} from "react-native-reanimated";
import { router } from "expo-router";
import tw from "twrnc";
import {
  ArrowLeft,
  Smartphone,
  Phone,
  CreditCard,
  ShieldCheck,
  Clock,
  Copy,
  CheckCircle2,
  AlertCircle,
  Banknote,
  X,
} from "lucide-react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const { width,  height } = Dimensions.get("window");

// ── Helpers ───────────────────────────────────────────────────────────────────
function generateOTP(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

function getExpiryTime(): { time: string; remaining: number } {
  const now = new Date();
  const expiry = new Date(now.getTime() + 3 * 60 * 60 * 1000); 
  const hours = expiry.getHours();
  const minutes = expiry.getMinutes();
  const ampm = hours >= 12 ? "PM" : "AM";
  const displayHour = hours % 12 || 12;
  const displayMin = minutes.toString().padStart(2, "0");
  return {
    time: `${displayHour}:${displayMin} ${ampm}`,
    remaining: 3 * 60 * 60, 
  };
}

function formatCountdown(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return `${h}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
}

// ── OTP Modal ─────────────────────────────────────────────────────────────────





function OTPModal({
  visible,
  otp,
  amount,
  phone,
  expiryTime,
  onClose,
}: {
  visible: boolean;
  otp: string;
  amount: string;
  phone: string;
  expiryTime: string;
  onClose: () => void;
}) {
  const [countdown, setCountdown] = useState(3 * 60 * 60);
  const [copied, setCopied] = useState(false);
  const insets = useSafeAreaInsets(); 

  useEffect(() => {
    if (!visible) return;
    setCountdown(3 * 60 * 60);
    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [visible]);

  const isExpired = countdown === 0;

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View
        style={[
          tw`flex-1 items-center justify-center`,
          { backgroundColor: "rgba(0,0,0,0.6)" },
        ]}
      >
        <Animated.View
          entering={FadeInDown.duration(400)}
          style={[
            tw`bg-white rounded-3xl`,
            {
              width: width - 40,
              
              maxHeight: height - insets.top - insets.bottom - 40,
            },
          ]}
        >
    
          <ScrollView
            contentContainerStyle={tw`p-6`}
            showsVerticalScrollIndicator={false}
            bounces={false}
          >
            {/* Header */}
            <View style={tw`flex-row justify-between items-center mb-4`}>
              <View style={tw`flex-row items-center`}>
                <View
                  style={[
                    tw`w-10 h-10 rounded-2xl items-center justify-center mr-3`,
                    { backgroundColor: "#EEF3FF" },
                  ]}
                >
                  <ShieldCheck color="#003087" size={20} />
                </View>
                <Text style={tw`text-gray-800 text-lg font-bold`}>
                  Your OTP Code
                </Text>
              </View>
              <TouchableOpacity onPress={onClose} style={tw`p-1`}>
                <X color="#9CA3AF" size={22} />
              </TouchableOpacity>
            </View>

            
            <View
              style={[
                tw`rounded-2xl p-3 mb-4`,
                { backgroundColor: "#F0F9FF" },
              ]}
            >
              <Text style={tw`text-blue-900 text-xs text-center leading-5`}>
                Show this code at any{" "}
                <Text style={tw`font-bold`}>NBS ATM</Text> to withdraw cash
                without your card
              </Text>
            </View>

            {/* OTP Box */}
            <View
              style={[
                tw`rounded-3xl p-4 mb-4 items-center`,
                {
                  backgroundColor: isExpired ? "#F9FAFB" : "#FFF0F0",
                  borderWidth: 2,
                  borderColor: isExpired ? "#E5E7EB" : "#C8102E",
                  borderStyle: "dashed",
                },
              ]}
            >
              <Text style={tw`text-gray-400 text-xs mb-2`}>
                One Time Password
              </Text>

              {/* OTP Digits — responsive sizing */}
              <View style={tw`flex-row justify-center mb-3`}>
                {otp.split("").map((digit, i) => (
                  <View
                    key={i}
                    style={[
                      tw`items-center justify-center mx-1 rounded-xl`,
                      {
                        
                        width: (width - 40 - 48 - 12 * 6) / 6,
                        height: ((width - 40 - 48 - 12 * 6) / 6) * 1.3,
                        backgroundColor: isExpired ? "#F3F4F6" : "#fff",
                        borderWidth: 1.5,
                        borderColor: isExpired ? "#D1D5DB" : "#C8102E",
                        elevation: isExpired ? 0 : 2,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        tw`font-bold`,
                        {
                          fontSize: (width - 40 - 48 - 12 * 6) / 6 * 0.45,
                          color: isExpired ? "#9CA3AF" : "#C8102E",
                        },
                      ]}
                    >
                      {isExpired ? "•" : digit}
                    </Text>
                  </View>
                ))}
              </View>

              
              {!isExpired && (
                <TouchableOpacity
                  onPress={handleCopy}
                  style={[
                    tw`flex-row items-center px-4 py-2 rounded-full`,
                    { backgroundColor: "#FFF0F0" },
                  ]}
                >
                  <View style={tw`mr-2`}>
                    {copied ? (
                      <CheckCircle2 color="#059669" size={14} />
                    ) : (
                      <Copy color="#C8102E" size={14} />
                    )}
                  </View>
                  <Text
                    style={[
                      tw`text-xs font-semibold`,
                      { color: copied ? "#059669" : "#C8102E" },
                    ]}
                  >
                    {copied ? "Copied!" : "Copy Code"}
                  </Text>
                </TouchableOpacity>
              )}

            
              {isExpired && (
                <View style={tw`flex-row items-center`}>
                  <View style={tw`mr-1`}>
                    <AlertCircle color="#EF4444" size={14} />
                  </View>
                  <Text style={tw`text-red-500 text-xs font-semibold`}>
                    Code Expired
                  </Text>
                </View>
              )}
            </View>

            {/* Transaction details */}
            <View
              style={[
                tw`rounded-2xl p-4 mb-4`,
                { backgroundColor: "#F7F8FA" },
              ]}
            >
              <View style={tw`flex-row justify-between mb-2`}>
                <Text style={tw`text-gray-400 text-xs`}>Phone Number</Text>
                <Text style={tw`text-gray-800 text-xs font-semibold`}>
                  {phone}
                </Text>
              </View>
              <View style={tw`flex-row justify-between mb-2`}>
                <Text style={tw`text-gray-400 text-xs`}>Amount</Text>
                <Text style={tw`text-red-600 text-xs font-bold`}>
                  MWK {amount}
                </Text>
              </View>
              <View
                style={[tw`h-px mb-2`, { backgroundColor: "#E5E7EB" }]}
              />
              <View style={tw`flex-row justify-between items-center`}>
                <View style={tw`flex-row items-center`}>
                  <View style={tw`mr-1`}>
                    <Clock
                      color={isExpired ? "#EF4444" : "#D97706"}
                      size={13}
                    />
                  </View>
                  <Text
                    style={[
                      tw`text-xs`,
                      { color: isExpired ? "#EF4444" : "#D97706" },
                    ]}
                  >
                    {isExpired ? "Expired" : "Expires in"}
                  </Text>
                </View>
                <Text
                  style={[
                    tw`text-xs font-bold`,
                    { color: isExpired ? "#EF4444" : "#D97706" },
                  ]}
                >
                  {isExpired
                    ? `Expired at ${expiryTime}`
                    : `${formatCountdown(countdown)} (${expiryTime})`}
                </Text>
              </View>
            </View>

            {/* Warning */}
            <View
              style={[
                tw`flex-row rounded-2xl p-3 mb-4`,
                { backgroundColor: "#FFFBEB" },
              ]}
            >
              <View style={tw`mr-2 mt-0.5`}>
                <AlertCircle color="#D97706" size={14} />
              </View>
              <Text style={tw`text-yellow-700 text-xs flex-1 leading-4`}>
                Never share this code with anyone. NBS Bank staff will never
                ask for your OTP.
              </Text>
            </View>

            {/* Done button */}
            <TouchableOpacity
              onPress={onClose}
              style={[
                tw`w-full rounded-2xl py-4 items-center`,
                { backgroundColor: "#C8102E" },
              ]}
            >
              <Text style={tw`text-white font-bold`}>Done</Text>
            </TouchableOpacity>
          </ScrollView>
        </Animated.View>
      </View>
    </Modal>
  );
}

// ── Main Screen ───────────────────────────────────────────────────────────────
export default function CardlessWithdraw() {
  const [phone, setPhone] = useState("");
  const [amount, setAmount] = useState("");
  const [phoneFocused, setPhoneFocused] = useState(false);
  const [amountFocused, setAmountFocused] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showOTP, setShowOTP] = useState(false);
  const [otp, setOtp] = useState("");
  const [expiryTime, setExpiryTime] = useState("");

  const buttonScale = useSharedValue(1);

  const buttonAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: buttonScale.value }],
  }));

  const isValid = phone.length >= 9 && amount.length > 0;

  const handleWithdraw = () => {
    if (!isValid) return;

    buttonScale.value = withSequence(
      withTiming(0.95, { duration: 100 }),
      withSpring(1, { damping: 6 })
    );

    setIsLoading(true);

    setTimeout(() => {
      const generatedOTP = generateOTP();
      const expiry = getExpiryTime();
      setOtp(generatedOTP);
      setExpiryTime(expiry.time);
      setIsLoading(false);
      setShowOTP(true);
    }, 2500);
  };

  const QUICK_AMOUNTS = ["5,000", "10,000", "20,000", "50,000"];

  return (
    <View style={tw`flex-1 bg-gray-50`}>
      <StatusBar barStyle="light-content" backgroundColor="#C8102E" />

      
      <Animated.View
        entering={FadeIn.duration(400)}
        style={[tw`px-5 pt-14 pb-10`, { backgroundColor: "#C8102E" }]}
      >
        <View style={tw`flex-row items-center mb-4`}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={[
              tw`w-10 h-10 rounded-full items-center justify-center mr-3`,
              { backgroundColor: "rgba(255,255,255,0.2)" },
            ]}
          >
            <ArrowLeft color="#fff" size={20} />
          </TouchableOpacity>
          <View>
            <Text style={tw`text-white text-xl font-bold`}>
              Cardless Withdraw
            </Text>
            <Text style={tw`text-red-200 text-xs mt-0.5`}>
              Withdraw cash without your card
            </Text>
          </View>
        </View>

        
        <View
          style={[
            tw`flex-row items-center rounded-2xl p-4`,
            { backgroundColor: "rgba(255,255,255,0.15)" },
          ]}
        >
          <View style={tw`mr-3`}>
            <Smartphone color="#fff" size={22} />
          </View>
          <Text style={tw`text-white text-xs flex-1 leading-5`}>
            Enter your phone number and amount. You'll receive a one-time
            password to use at any NBS ATM.
          </Text>
        </View>
      </Animated.View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
    
        <Animated.View
          entering={FadeInDown.delay(100).duration(500)}
          style={[
            tw`mx-4 rounded-3xl bg-white p-5`,
            {
              marginTop: -20,
              elevation: 8,
              shadowColor: "#000",
              shadowOpacity: 0.06,
              shadowRadius: 12,
            },
          ]}
        >
    
          <Text style={tw`text-gray-600 text-xs font-semibold mb-2 ml-1`}>
            PHONE NUMBER
          </Text>
          <View
            style={[
              tw`flex-row items-center rounded-2xl px-4 py-3 mb-5`,
              {
                backgroundColor: phoneFocused ? "#FFF5F5" : "#F7F8FA",
                borderWidth: 1.5,
                borderColor: phoneFocused ? "#C8102E" : "#EFEFEF",
              },
            ]}
          >
            
            <View
              style={[
                tw`px-2 py-1 rounded-lg mr-3`,
                { backgroundColor: "#F0F0F0" },
              ]}
            >
              <Text style={tw`text-gray-600 text-xs font-bold`}>🇲🇼 +265</Text>
            </View>
            <TextInput
              style={tw`flex-1 text-gray-800 text-base`}
              placeholder="0991 234 567"
              placeholderTextColor="#BDBDBD"
              value={phone}
              onChangeText={setPhone}
              onFocus={() => setPhoneFocused(true)}
              onBlur={() => setPhoneFocused(false)}
              keyboardType="phone-pad"
              maxLength={12}
            />
            {phone.length >= 9 && (
              <View>
                <CheckCircle2 color="#059669" size={18} />
              </View>
            )}
          </View>

        
          <Text style={tw`text-gray-600 text-xs font-semibold mb-2 ml-1`}>
            AMOUNT (MWK)
          </Text>
          <View
            style={[
              tw`flex-row items-center rounded-2xl px-4 py-3 mb-4`,
              {
                backgroundColor: amountFocused ? "#FFF5F5" : "#F7F8FA",
                borderWidth: 1.5,
                borderColor: amountFocused ? "#C8102E" : "#EFEFEF",
              },
            ]}
          >
            <View style={tw`mr-3`}>
              <Banknote color={amountFocused ? "#C8102E" : "#9CA3AF"} size={18} />
            </View>
            <Text style={tw`text-gray-400 text-base mr-1`}>MWK</Text>
            <TextInput
              style={tw`flex-1 text-gray-800 text-base font-semibold`}
              placeholder="0.00"
              placeholderTextColor="#BDBDBD"
              value={amount}
              onChangeText={setAmount}
              onFocus={() => setAmountFocused(true)}
              onBlur={() => setAmountFocused(false)}
              keyboardType="numeric"
            />
          </View>

          {/* Quick Amount Selector */}
          <Text style={tw`text-gray-400 text-xs mb-3 ml-1`}>
            Quick select amount
          </Text>
          <View style={tw`flex-row justify-between mb-2`}>
            {QUICK_AMOUNTS.map((q) => (
              <TouchableOpacity
                key={q}
                onPress={() => setAmount(q.replace(",", ""))}
                style={[
                  tw`py-2 rounded-xl items-center`,
                  {
                    width: (width - 80) / 4,
                    backgroundColor:
                      amount === q.replace(",", "") ? "#C8102E" : "#F7F8FA",
                    borderWidth: 1,
                    borderColor:
                      amount === q.replace(",", "") ? "#C8102E" : "#EFEFEF",
                  },
                ]}
              >
                <Text
                  style={[
                    tw`text-xs font-semibold`,
                    {
                      color:
                        amount === q.replace(",", "") ? "#fff" : "#6B7280",
                    },
                  ]}
                >
                  {q}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </Animated.View>

        
        <Animated.View
          entering={FadeInDown.delay(200).duration(500)}
          style={[
            tw`mx-4 mt-4 rounded-3xl bg-white p-5`,
            { elevation: 4, shadowColor: "#000", shadowOpacity: 0.04 },
          ]}
        >
          <Text style={tw`text-gray-800 text-sm font-bold mb-3`}>
            Withdrawal Limits
          </Text>
          {[
            { label: "Minimum amount", value: "MWK 1,000" },
            { label: "Maximum per transaction", value: "MWK 100,000" },
            { label: "Daily limit", value: "MWK 300,000" },
            { label: "OTP valid for", value: "3 hours" },
          ].map((item, i) => (
            <View
              key={i}
              style={[
                tw`flex-row justify-between py-2`,
                i < 3 && {
                  borderBottomWidth: 1,
                  borderBottomColor: "#F3F4F6",
                },
              ]}
            >
              <Text style={tw`text-gray-400 text-xs`}>{item.label}</Text>
              <Text style={tw`text-gray-700 text-xs font-semibold`}>
                {item.value}
              </Text>
            </View>
          ))}
        </Animated.View>

    
        <Animated.View
          entering={FadeInDown.delay(300).duration(500)}
          style={[tw`mx-4 mt-4 mb-10`, buttonAnimatedStyle]}
        >
          <TouchableOpacity
            onPress={handleWithdraw}
            disabled={!isValid || isLoading}
            style={[
              tw`rounded-2xl py-4 items-center`,
              {
                backgroundColor: !isValid ? "#F3F4F6" : "#C8102E",
                elevation: !isValid ? 0 : 8,
                shadowColor: "#C8102E",
                shadowOffset: { width: 0, height: 6 },
                shadowOpacity: 0.35,
                shadowRadius: 12,
              },
            ]}
          >
            {isLoading ? (
              <ActivityIndicator color="#fff" size="small" />
            ) : (
              <View style={tw`flex-row items-center`}>
                <View style={tw`mr-2`}>
                  <Banknote
                    color={!isValid ? "#9CA3AF" : "#fff"}
                    size={18}
                  />
                </View>
                <Text
                  style={[
                    tw`font-bold text-base`,
                    { color: !isValid ? "#9CA3AF" : "#fff" },
                  ]}
                >
                  Generate OTP
                </Text>
              </View>
            )}
          </TouchableOpacity>

          {!isValid && (
            <Text style={tw`text-gray-400 text-xs text-center mt-3`}>
              Enter a valid phone number and amount to continue
            </Text>
          )}
        </Animated.View>
      </ScrollView>

      
      <OTPModal
        visible={showOTP}
        otp={otp}
        amount={amount}
        phone={phone}
        expiryTime={expiryTime}
        onClose={() => {
          setShowOTP(false);
          setPhone("");
          setAmount("");
        }}
      />
    </View>
  );
}
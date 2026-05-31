import { useState } from "react";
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
  Zap,
  Droplets,
  Tv,
  GraduationCap,
  Building2,
  ChevronRight,
  CheckCircle2,
  X,
  Phone,
  CreditCard,
  Search,
  Cross,
} from "lucide-react-native";

const { width } = Dimensions.get("window");

// ── Types ─────────────────────────────────────────────────────────────────────
type Category = {
  id: string;
  label: string;
  icon: any;
  color: string;
  bg: string;
  options: string[];
};

// ── Static Data ───────────────────────────────────────────────────────────────
const PAYMENT_CATEGORIES: Category[] = [
  {
    id: "medical",
    label: "Medical",
    icon: Cross,
    color: "#C8102E",
    bg: "#FFF0F0",
    options: ["Airtel Money", "TNM Mpamba"],
  },
  {
    id: "electricity",
    label: "Electricity",
    icon: Zap,
    color: "#D97706",
    bg: "#FFFBEB",
    options: ["ESCOM", "Lilongwe Water"],
  },
  {
    id: "tv",
    label: "TV & Internet",
    icon: Tv,
    color: "#7C3AED",
    bg: "#F5F3FF",
    options: ["DSTV", "Startimes", "Airtel Internet"],
  },
  {
    id: "water",
    label: "Water Bills",
    icon: Droplets,
    color: "#0EA5E9",
    bg: "#F0F9FF",
    options: ["Blantyre Water", "Lilongwe Water"],
  },
  {
    id: "school",
    label: "School Payments",
    icon: GraduationCap,
    color: "#059669",
    bg: "#ECFDF5",
    options: ["NCHE Paymenets",  "MANEB Payments"],
  },
  {
    id: "collections",
    label: "Collections",
    icon: Building2,
    color: "#003087",
    bg: "#EEF3FF",
    options: ["NBS Account", "Other Banks"],
  },
];

const RECENT_PAYMENTS = [
  {
    id: 1,
    name: "Airtel Money",
    number: "0991 234 567",
    amount: "MWK 5,000",
    icon: Smartphone,
    color: "#C8102E",
    bg: "#FFF0F0",
    date: "Today",
  },
  {
    id: 2,
    name: "ESCOM",
    number: "Meter: 1234 5678",
    amount: "MWK 10,000",
    icon: Zap,
    color: "#D97706",
    bg: "#FFFBEB",
    date: "Yesterday",
  },
  {
    id: 3,
    name: "DSTV",
    number: "Smart: 9876543",
    amount: "MWK 25,000",
    icon: Tv,
    color: "#7C3AED",
    bg: "#F5F3FF",
    date: "Mon, 26 May",
  },
];

// ── Success Modal ─────────────────────────────────────────────────────────────
function SuccessModal({
  visible,
  onClose,
  amount,
  recipient,
}: {
  visible: boolean;
  onClose: () => void;
  amount: string;
  recipient: string;
}) {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View
        style={[
          tw`flex-1 items-center justify-center`,
          { backgroundColor: "rgba(0,0,0,0.5)" },
        ]}
      >
        <Animated.View
          entering={FadeInDown.duration(400)}
          style={[
            tw`bg-white mx-6 rounded-3xl p-8 items-center`,
            { width: width - 48 },
          ]}
        >
          <View
            style={[
              tw`w-20 h-20 rounded-full items-center justify-center mb-4`,
              { backgroundColor: "#ECFDF5" },
            ]}
          >
            <CheckCircle2 color="#059669" size={44} />
          </View>

          <Text style={tw`text-gray-800 text-xl font-bold mb-1`}>
            Payment Sent!
          </Text>
          <Text style={tw`text-gray-400 text-sm text-center mb-6`}>
            Your payment has been{"\n"}processed successfully
          </Text>

          <View
            style={[
              tw`w-full rounded-2xl p-4 mb-6`,
              { backgroundColor: "#F7F8FA" },
            ]}
          >
            <View style={tw`flex-row justify-between mb-2`}>
              <Text style={tw`text-gray-400 text-xs`}>Recipient</Text>
              <Text style={tw`text-gray-800 text-xs font-semibold`}>
                {recipient}
              </Text>
            </View>
            <View style={tw`flex-row justify-between mb-2`}>
              <Text style={tw`text-gray-400 text-xs`}>Amount</Text>
              <Text style={tw`text-red-600 text-xs font-bold`}>{amount}</Text>
            </View>
            <View style={tw`flex-row justify-between`}>
              <Text style={tw`text-gray-400 text-xs`}>Status</Text>
              <Text style={tw`text-green-600 text-xs font-semibold`}>
                ✓ Successful
              </Text>
            </View>
          </View>

          <TouchableOpacity
            onPress={onClose}
            style={[
              tw`w-full rounded-2xl py-4 items-center`,
              { backgroundColor: "#C8102E" },
            ]}
          >
            <Text style={tw`text-white font-bold`}>Done</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </Modal>
  );
}

// ── Payment Form Modal ────────────────────────────────────────────────────────
function PaymentFormModal({
  visible,
  category,
  onClose,
  onSuccess,
}: {
  visible: boolean;
  category: Category | null;
  onClose: () => void;
  onSuccess: (amount: string, recipient: string) => void;
}) {
  const [recipient, setRecipient] = useState("");
  const [amount, setAmount] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const buttonScale = useSharedValue(1);

  const buttonStyle = useAnimatedStyle(() => ({
    transform: [{ scale: buttonScale.value }],
  }));

  const handlePay = () => {
    if (!recipient || !amount) return;
    buttonScale.value = withSequence(
      withTiming(0.95, { duration: 100 }),
      withSpring(1, { damping: 6 })
    );
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onSuccess(`MWK ${amount}`, recipient);
      setRecipient("");
      setAmount("");
    }, 2000);
  };

  if (!category) return null;
  const IconComp = category.icon;

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View
        style={[
          tw`flex-1 justify-end`,
          { backgroundColor: "rgba(0,0,0,0.5)" },
        ]}
      >
        <Animated.View
          entering={FadeInDown.duration(400)}
          style={tw`bg-white rounded-t-3xl p-6`}
        >
          {/* Header */}
          <View style={tw`flex-row justify-between items-center mb-6`}>
            <View style={tw`flex-row items-center`}>
              <View
                style={[
                  tw`w-10 h-10 rounded-2xl items-center justify-center mr-3`,
                  { backgroundColor: category.bg },
                ]}
              >
                <IconComp color={category.color} size={20} />
              </View>
              <Text style={tw`text-gray-800 text-lg font-bold`}>
                {category.label}
              </Text>
            </View>
            <TouchableOpacity onPress={onClose}>
              <X color="#9CA3AF" size={22} />
            </TouchableOpacity>
          </View>

          {/* Recipient */}
          <Text style={tw`text-gray-600 text-xs font-semibold mb-2 ml-1`}>
            RECIPIENT / NUMBER
          </Text>
          <View
            style={[
              tw`flex-row items-center rounded-2xl px-4 py-3 mb-4`,
              { backgroundColor: "#F7F8FA", borderWidth: 1.5, borderColor: "#EFEFEF" },
            ]}
          >
            <View style={tw`mr-3`}>
              <Phone color="#9CA3AF" size={18} />
            </View>
            <TextInput
              style={tw`flex-1 text-gray-800 text-base`}
              placeholder="Enter number or account"
              placeholderTextColor="#BDBDBD"
              value={recipient}
              onChangeText={setRecipient}
              keyboardType="phone-pad"
            />
          </View>

          {/* Amount */}
          <Text style={tw`text-gray-600 text-xs font-semibold mb-2 ml-1`}>
            AMOUNT (MWK)
          </Text>
          <View
            style={[
              tw`flex-row items-center rounded-2xl px-4 py-3 mb-6`,
              { backgroundColor: "#F7F8FA", borderWidth: 1.5, borderColor: "#EFEFEF" },
            ]}
          >
            <View style={tw`mr-3`}>
              <CreditCard color="#9CA3AF" size={18} />
            </View>
            <TextInput
              style={tw`flex-1 text-gray-800 text-base`}
              placeholder="0.00"
              placeholderTextColor="#BDBDBD"
              value={amount}
              onChangeText={setAmount}
              keyboardType="numeric"
            />
          </View>

          {/* Button */}
          <Animated.View style={buttonStyle}>
            <TouchableOpacity
              onPress={handlePay}
              disabled={!recipient || !amount || isLoading}
              style={[
                tw`rounded-2xl py-4 items-center`,
                {
                  backgroundColor: !recipient || !amount ? "#F3F4F6" : "#C8102E",
                  elevation: !recipient || !amount ? 0 : 6,
                  shadowColor: "#C8102E",
                  shadowOffset: { width: 0, height: 4 },
                  shadowOpacity: 0.3,
                  shadowRadius: 8,
                },
              ]}
            >
              {isLoading ? (
                <ActivityIndicator color="#fff" size="small" />
              ) : (
                <Text
                  style={[
                    tw`font-bold text-base`,
                    { color: !recipient || !amount ? "#9CA3AF" : "#fff" },
                  ]}
                >
                  Pay Now
                </Text>
              )}
            </TouchableOpacity>
          </Animated.View>

          <View style={tw`h-4`} />
        </Animated.View>
      </View>
    </Modal>
  );
}

// ── Main PaymentsScreen ───────────────────────────────────────────────────────
export default function PaymentsScreen() {
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [successAmount, setSuccessAmount] = useState("");
  const [successRecipient, setSuccessRecipient] = useState("");
  const [search, setSearch] = useState("");

  const filtered = PAYMENT_CATEGORIES.filter((c) =>
    c.label.toLowerCase().includes(search.toLowerCase())
  );

  const handleSuccess = (amount: string, recipient: string) => {
    setShowForm(false);
    setSuccessAmount(amount);
    setSuccessRecipient(recipient);
    setTimeout(() => setShowSuccess(true), 300);
  };

  return (
    <View style={tw`flex-1 bg-gray-50`}>
      <StatusBar barStyle="light-content" backgroundColor="#C8102E" />

      {/* Header */}
      <Animated.View
        entering={FadeIn.duration(400)}
        style={[tw`px-5 pt-14 pb-10`, { backgroundColor: "#C8102E" }]}
      >
        <View style={tw`flex-row items-center mb-6`}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={[
              tw`w-10 h-10 rounded-full items-center justify-center mr-3`,
              { backgroundColor: "rgba(255,255,255,0.2)" },
            ]}
          >
            <ArrowLeft color="#fff" size={20} />
          </TouchableOpacity>
          <Text style={tw`text-white text-xl font-bold`}>Payments</Text>
        </View>

        
        <View
          style={[
            tw`flex-row items-center rounded-2xl px-4 py-3`,
            { backgroundColor: "rgba(255,255,255,0.2)" },
          ]}
        >
          <Search color="rgba(255,255,255,0.7)" size={18} />
          <TextInput
            style={[tw`flex-1 ml-3 text-base`, { color: "#fff" }]}
            placeholder="Search payments..."
            placeholderTextColor="rgba(255,255,255,0.6)"
            value={search}
            onChangeText={setSearch}
          />
        </View>
      </Animated.View>

      <ScrollView showsVerticalScrollIndicator={false}>

        <Animated.View
          entering={FadeInDown.delay(100).duration(500)}
          style={[
            tw`mx-4 rounded-3xl bg-white p-5`,
            { marginTop: -20, elevation: 8, shadowColor: "#000", shadowOpacity: 0.06 },
          ]}
        >
          <Text style={tw`text-gray-800 text-base font-bold mb-4`}>
            Pay For
          </Text>
          <View style={tw`flex-row flex-wrap justify-between`}>
            {filtered.map((item, index) => {
              const IconComp = item.icon;
              return (
                <Animated.View
                  key={item.id}
                  entering={FadeInDown.delay(150 + index * 60).duration(400)}
                  style={[tw`mb-4 items-center`, { width: (width - 80) / 3 }]}
                >
                  <TouchableOpacity
                    style={tw`items-center`}
                    onPress={() => {
                      setSelectedCategory(item);
                      setShowForm(true);
                    }}
                  >
                    <View
                      style={[
                        tw`w-14 h-14 rounded-2xl items-center justify-center mb-2`,
                        { backgroundColor: item.bg, elevation: 2 },
                      ]}
                    >
                      <IconComp color={item.color} size={22} />
                    </View>
                    <Text style={tw`text-gray-600 text-xs font-medium text-center`}>
                      {item.label}
                    </Text>
                  </TouchableOpacity>
                </Animated.View>
              );
            })}
          </View>
        </Animated.View>

    
        <Animated.View
          entering={FadeInDown.delay(400).duration(500)}
          style={[
            tw`mx-4 mt-4 mb-8 rounded-3xl bg-white p-5`,
            { elevation: 4, shadowColor: "#000", shadowOpacity: 0.04 },
          ]}
        >
          <View style={tw`flex-row justify-between items-center mb-4`}>
            <Text style={tw`text-gray-800 text-base font-bold`}>
              Recent Payments
            </Text>
            <TouchableOpacity>
              <Text style={tw`text-red-600 text-xs font-semibold`}>See All</Text>
            </TouchableOpacity>
          </View>

          {RECENT_PAYMENTS.map((tx, i) => {
            const IconComp = tx.icon;
            return (
              <TouchableOpacity
                key={tx.id}
                onPress={() => {
                  setSelectedCategory(PAYMENT_CATEGORIES[0]);
                  setShowForm(true);
                }}
                style={[
                  tw`flex-row items-center py-3`,
                  i < RECENT_PAYMENTS.length - 1 && {
                    borderBottomWidth: 1,
                    borderBottomColor: "#F3F4F6",
                  },
                ]}
              >
                <View
                  style={[
                    tw`w-11 h-11 rounded-2xl items-center justify-center mr-3`,
                    { backgroundColor: tx.bg },
                  ]}
                >
                  <IconComp color={tx.color} size={18} />
                </View>
                <View style={tw`flex-1`}>
                  <Text style={tw`text-gray-800 text-sm font-semibold`}>
                    {tx.name}
                  </Text>
                  <Text style={tw`text-gray-400 text-xs mt-0.5`}>
                    {tx.number}
                  </Text>
                </View>
                <View style={tw`items-end mr-2`}>
                  <Text style={tw`text-red-600 text-sm font-bold`}>
                    {tx.amount}
                  </Text>
                  <Text style={tw`text-gray-400 text-xs mt-0.5`}>
                    {tx.date}
                  </Text>
                </View>
                <View>
                  <ChevronRight color="#D1D5DB" size={16} />
                </View>
              </TouchableOpacity>
            );
          })}
        </Animated.View>
      </ScrollView>

      
      <PaymentFormModal
        visible={showForm}
        category={selectedCategory}
        onClose={() => setShowForm(false)}
        onSuccess={handleSuccess}
      />

      <SuccessModal
        visible={showSuccess}
        amount={successAmount}
        recipient={successRecipient}
        onClose={() => setShowSuccess(false)}
      />
    </View>
  );
}
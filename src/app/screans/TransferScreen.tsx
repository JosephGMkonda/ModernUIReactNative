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
  SlideInRight,
} from "react-native-reanimated";
import { router } from "expo-router";
import tw from "twrnc";
import {
  ArrowLeft,
  Building2,
  Smartphone,
  User,
  Users,
  ChevronRight,
  CheckCircle2,
  X,
  CreditCard,
  ArrowRight,
  Banknote,
  Search,
  AlertCircle,
} from "lucide-react-native";

const { width } = Dimensions.get("window");

// ── Types ─────────────────────────────────────────────────────────────────────
type TransferType = "own" | "nbs" | "other" | "wallet" | null;

type Account = {
  id: string;
  name: string;
  number: string;
  bank?: string;
  balance?: string;
  logo?: string;
};

// ── Static Data ───────────────────────────────────────────────────────────────
const TRANSFER_TYPES = [
  {
    id: "own" as TransferType,
    label: "Own Account",
    subtitle: "Transfer between your accounts",
    icon: User,
    color: "#003087",
    bg: "#EEF3FF",
  },
  {
    id: "nbs" as TransferType,
    label: "NBS Account",
    subtitle: "Send to another NBS customer",
    icon: Building2,
    color: "#C8102E",
    bg: "#FFF0F0",
  },
  {
    id: "other" as TransferType,
    label: "Other Banks",
    subtitle: "Send to any bank in Malawi",
    icon: Users,
    color: "#7C3AED",
    bg: "#F5F3FF",
  },
  {
    id: "wallet" as TransferType,
    label: "Mobile Wallet",
    subtitle: "Airtel Money & TNM Mpamba",
    icon: Smartphone,
    color: "#059669",
    bg: "#ECFDF5",
  },
];

const OWN_ACCOUNTS: Account[] = [
  {
    id: "own1",
    name: "Main Account",
    number: "**** 4521",
    balance: "MWK 1,250,000",
  },
  {
    id: "own2",
    name: "Savings Account",
    number: "**** 8834",
    balance: "MWK 450,000",
  },
];

const NBS_RECENT: Account[] = [
  { id: "nbs1", name: "Grace Phiri", number: "1000 2345 6789" },
  { id: "nbs2", name: "Chisomo Banda", number: "1000 9876 5432" },
  { id: "nbs3", name: "Tadala Mwale", number: "1000 1111 2222" },
];

const OTHER_BANKS: Account[] = [
  { id: "oth1", name: "Standard Bank", number: "", bank: "Standard Bank" },
  { id: "oth2", name: "FDH Bank", number: "", bank: "FDH Bank" },
  { id: "oth3", name: "First Capital Bank", number: "", bank: "First Capital" },
  { id: "oth4", name: "Opportunity Bank", number: "", bank: "Opportunity" },
  { id: "oth5", name: "MyBucks Bank", number: "", bank: "MyBucks" },
];

const WALLETS: Account[] = [
  { id: "wal1", name: "Airtel Money", number: "", bank: "Airtel" },
  { id: "wal2", name: "TNM Mpamba", number: "", bank: "TNM" },
];

const QUICK_AMOUNTS = ["5,000", "10,000", "20,000", "50,000", "100,000"];

// ── Success Modal ─────────────────────────────────────────────────────────────
function SuccessModal({
  visible,
  onClose,
  amount,
  recipient,
  reference,
}: {
  visible: boolean;
  onClose: () => void;
  amount: string;
  recipient: string;
  reference: string;
}) {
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
          style={[tw`bg-white rounded-3xl p-7 items-center`, { width: width - 48 }]}
        >
          {/* Animated success ring */}
          <View
            style={[
              tw`w-24 h-24 rounded-full items-center justify-center mb-5`,
              { backgroundColor: "#ECFDF5" },
            ]}
          >
            <View
              style={[
                tw`w-16 h-16 rounded-full items-center justify-center`,
                { backgroundColor: "#D1FAE5" },
              ]}
            >
              <CheckCircle2 color="#059669" size={36} />
            </View>
          </View>

          <Text style={tw`text-gray-800 text-2xl font-bold mb-1`}>
            Transfer Sent!
          </Text>
          <Text style={tw`text-gray-400 text-sm text-center mb-6`}>
            Your transfer has been{"\n"}processed successfully
          </Text>

          {/* Receipt */}
          <View
            style={[tw`w-full rounded-2xl p-4 mb-5`, { backgroundColor: "#F7F8FA" }]}
          >
            {[
              { label: "To", value: recipient },
              { label: "Amount", value: `MWK ${amount}`, red: true },
              { label: "Reference", value: reference },
              { label: "Status", value: "✓ Successful", green: true },
            ].map((row, i) => (
              <View
                key={i}
                style={[
                  tw`flex-row justify-between py-2`,
                  i < 3 && { borderBottomWidth: 1, borderBottomColor: "#EFEFEF" },
                ]}
              >
                <Text style={tw`text-gray-400 text-xs`}>{row.label}</Text>
                <Text
                  style={[
                    tw`text-xs font-semibold`,
                    {
                      color: row.red
                        ? "#C8102E"
                        : row.green
                        ? "#059669"
                        : "#1F2937",
                    },
                  ]}
                >
                  {row.value}
                </Text>
              </View>
            ))}
          </View>

          <TouchableOpacity
            onPress={onClose}
            style={[
              tw`w-full rounded-2xl py-4 items-center`,
              { backgroundColor: "#C8102E" },
            ]}
          >
            <Text style={tw`text-white font-bold text-base`}>Done</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </Modal>
  );
}

// ── Transfer Form ─────────────────────────────────────────────────────────────
function TransferForm({
  type,
  onBack,
  onSuccess,
}: {
  type: TransferType;
  onBack: () => void;
  onSuccess: (amount: string, recipient: string, ref: string) => void;
}) {
  const [step, setStep] = useState<"select" | "amount">("select");
  const [selectedAccount, setSelectedAccount] = useState<Account | null>(null);
  const [accountNumber, setAccountNumber] = useState("");
  const [accountName, setAccountName] = useState("");
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [fromAccount, setFromAccount] = useState(OWN_ACCOUNTS[0]);

  const buttonScale = useSharedValue(1);
  const buttonStyle = useAnimatedStyle(() => ({
    transform: [{ scale: buttonScale.value }],
  }));

  const config = TRANSFER_TYPES.find((t) => t.id === type)!;
  const IconComp = config.icon;

  const getAccounts = () => {
    if (type === "own") return OWN_ACCOUNTS.filter((a) => a.id !== fromAccount.id);
    if (type === "nbs") return NBS_RECENT;
    if (type === "other") return OTHER_BANKS;
    if (type === "wallet") return WALLETS;
    return [];
  };

  const filtered = getAccounts().filter(
    (a) =>
      a.name.toLowerCase().includes(search.toLowerCase()) ||
      a.number?.includes(search)
  );

  const handleNext = () => {
    if (!selectedAccount && !accountNumber) return;
    setStep("amount");
  };

  const handleTransfer = () => {
    if (!amount) return;

    buttonScale.value = withSequence(
      withTiming(0.95, { duration: 100 }),
      withSpring(1, { damping: 6 })
    );

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      const ref = "NBS" + Date.now().toString().slice(-8);
      const recipient =
        selectedAccount?.name || accountName || accountNumber;
      onSuccess(amount, recipient, ref);
    }, 2500);
  };

  // ── Step 1: Select Recipient ──────────────────────────────────────────────
  if (step === "select") {
    return (
      <Animated.View entering={SlideInRight.duration(300)}>
        {/* From Account (all except own-to-own) */}
        {type !== "own" && (
          <View
            style={[
              tw`mx-4 rounded-3xl bg-white p-5 mb-4`,
              { elevation: 4, shadowColor: "#000", shadowOpacity: 0.05 },
            ]}
          >
            <Text style={tw`text-gray-600 text-xs font-semibold mb-3`}>
              FROM ACCOUNT
            </Text>
            {OWN_ACCOUNTS.map((acc) => (
              <TouchableOpacity
                key={acc.id}
                onPress={() => setFromAccount(acc)}
                style={[
                  tw`flex-row items-center p-3 rounded-2xl mb-2`,
                  {
                    backgroundColor:
                      fromAccount.id === acc.id ? "#FFF0F0" : "#F7F8FA",
                    borderWidth: 1.5,
                    borderColor:
                      fromAccount.id === acc.id ? "#C8102E" : "transparent",
                  },
                ]}
              >
                <View
                  style={[
                    tw`w-10 h-10 rounded-xl items-center justify-center mr-3`,
                    { backgroundColor: "#EEF3FF" },
                  ]}
                >
                  <CreditCard color="#003087" size={18} />
                </View>
                <View style={tw`flex-1`}>
                  <Text style={tw`text-gray-800 text-sm font-semibold`}>
                    {acc.name}
                  </Text>
                  <Text style={tw`text-gray-400 text-xs`}>{acc.number}</Text>
                </View>
                <Text style={tw`text-gray-600 text-xs font-bold`}>
                  {acc.balance}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Own account — select destination */}
        {type === "own" && (
          <View
            style={[
              tw`mx-4 rounded-3xl bg-white p-5 mb-4`,
              { elevation: 4, shadowColor: "#000", shadowOpacity: 0.05 },
            ]}
          >
            <Text style={tw`text-gray-600 text-xs font-semibold mb-3`}>
              SELECT DESTINATION ACCOUNT
            </Text>
            {OWN_ACCOUNTS.map((acc) => (
              <TouchableOpacity
                key={acc.id}
                onPress={() => setSelectedAccount(acc)}
                style={[
                  tw`flex-row items-center p-3 rounded-2xl mb-2`,
                  {
                    backgroundColor:
                      selectedAccount?.id === acc.id ? "#FFF0F0" : "#F7F8FA",
                    borderWidth: 1.5,
                    borderColor:
                      selectedAccount?.id === acc.id ? "#C8102E" : "transparent",
                  },
                ]}
              >
                <View
                  style={[
                    tw`w-10 h-10 rounded-xl items-center justify-center mr-3`,
                    { backgroundColor: "#EEF3FF" },
                  ]}
                >
                  <CreditCard color="#003087" size={18} />
                </View>
                <View style={tw`flex-1`}>
                  <Text style={tw`text-gray-800 text-sm font-semibold`}>
                    {acc.name}
                  </Text>
                  <Text style={tw`text-gray-400 text-xs`}>{acc.number}</Text>
                </View>
                <View style={tw`flex-row items-center`}>
                  <Text style={tw`text-gray-600 text-xs font-bold mr-2`}>
                    {acc.balance}
                  </Text>
                  {selectedAccount?.id === acc.id && (
                    <CheckCircle2 color="#C8102E" size={16} />
                  )}
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* NBS / Other Banks / Wallet recipient */}
        {type !== "own" && (
          <View
            style={[
              tw`mx-4 rounded-3xl bg-white p-5 mb-4`,
              { elevation: 4, shadowColor: "#000", shadowOpacity: 0.05 },
            ]}
          >
            <Text style={tw`text-gray-600 text-xs font-semibold mb-3`}>
              {type === "nbs"
                ? "SEND TO NBS ACCOUNT"
                : type === "other"
                ? "SELECT BANK"
                : "SELECT WALLET"}
            </Text>

            {/* Manual input for NBS */}
            {type === "nbs" && (
              <>
                <TextInput
                  style={[
                    tw`rounded-2xl px-4 py-3 mb-3 text-gray-800 text-sm`,
                    { backgroundColor: "#F7F8FA", borderWidth: 1.5, borderColor: "#EFEFEF" },
                  ]}
                  placeholder="Account number e.g. 1000 1234 5678"
                  placeholderTextColor="#BDBDBD"
                  value={accountNumber}
                  onChangeText={setAccountNumber}
                  keyboardType="numeric"
                />
                <TextInput
                  style={[
                    tw`rounded-2xl px-4 py-3 mb-4 text-gray-800 text-sm`,
                    { backgroundColor: "#F7F8FA", borderWidth: 1.5, borderColor: "#EFEFEF" },
                  ]}
                  placeholder="Account holder name"
                  placeholderTextColor="#BDBDBD"
                  value={accountName}
                  onChangeText={setAccountName}
                />
              </>
            )}

            {/* Wallet phone number */}
            {type === "wallet" && (
              <TextInput
                style={[
                  tw`rounded-2xl px-4 py-3 mb-4 text-gray-800 text-sm`,
                  { backgroundColor: "#F7F8FA", borderWidth: 1.5, borderColor: "#EFEFEF" },
                ]}
                placeholder="Enter mobile number e.g. 0991 234 567"
                placeholderTextColor="#BDBDBD"
                value={accountNumber}
                onChangeText={setAccountNumber}
                keyboardType="phone-pad"
              />
            )}

            {/* Search for other banks / wallets */}
            {(type === "other" || type === "wallet" || type === "nbs") && (
              <>
                <View
                  style={[
                    tw`flex-row items-center rounded-2xl px-4 py-2 mb-3`,
                    { backgroundColor: "#F7F8FA", borderWidth: 1, borderColor: "#EFEFEF" },
                  ]}
                >
                  <View style={tw`mr-2`}>
                    <Search color="#9CA3AF" size={16} />
                  </View>
                  <TextInput
                    style={tw`flex-1 text-gray-800 text-sm`}
                    placeholder={
                      type === "nbs"
                        ? "Search recent recipients..."
                        : "Search..."
                    }
                    placeholderTextColor="#BDBDBD"
                    value={search}
                    onChangeText={setSearch}
                  />
                </View>

                {filtered.map((acc) => (
                  <TouchableOpacity
                    key={acc.id}
                    onPress={() => setSelectedAccount(acc)}
                    style={[
                      tw`flex-row items-center p-3 rounded-2xl mb-2`,
                      {
                        backgroundColor:
                          selectedAccount?.id === acc.id
                            ? "#FFF0F0"
                            : "#F7F8FA",
                        borderWidth: 1.5,
                        borderColor:
                          selectedAccount?.id === acc.id
                            ? "#C8102E"
                            : "transparent",
                      },
                    ]}
                  >
                    <View
                      style={[
                        tw`w-10 h-10 rounded-xl items-center justify-center mr-3`,
                        { backgroundColor: config.bg },
                      ]}
                    >
                      <IconComp color={config.color} size={18} />
                    </View>
                    <View style={tw`flex-1`}>
                      <Text style={tw`text-gray-800 text-sm font-semibold`}>
                        {acc.name}
                      </Text>
                      {acc.number ? (
                        <Text style={tw`text-gray-400 text-xs`}>
                          {acc.number}
                        </Text>
                      ) : (
                        <Text style={tw`text-gray-400 text-xs`}>
                          {acc.bank}
                        </Text>
                      )}
                    </View>
                    {selectedAccount?.id === acc.id && (
                      <CheckCircle2 color="#C8102E" size={16} />
                    )}
                  </TouchableOpacity>
                ))}
              </>
            )}
          </View>
        )}

        {/* Next Button */}
        <View style={tw`mx-4 mb-10`}>
          <TouchableOpacity
            onPress={handleNext}
            disabled={
              type === "own"
                ? !selectedAccount
                : type === "nbs"
                ? !accountNumber
                : type === "wallet"
                ? !accountNumber
                : !selectedAccount
            }
            style={[
              tw`rounded-2xl py-4 items-center flex-row justify-center`,
              {
                backgroundColor:
                  (type === "own" && !selectedAccount) ||
                  (type === "nbs" && !accountNumber) ||
                  (type === "wallet" && !accountNumber) ||
                  (type === "other" && !selectedAccount)
                    ? "#F3F4F6"
                    : "#C8102E",
                elevation: 6,
                shadowColor: "#C8102E",
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.3,
                shadowRadius: 8,
              },
            ]}
          >
            <Text
              style={[
                tw`font-bold text-base mr-2`,
                {
                  color:
                    (type === "own" && !selectedAccount) ||
                    (type === "nbs" && !accountNumber) ||
                    (type === "wallet" && !accountNumber) ||
                    (type === "other" && !selectedAccount)
                      ? "#9CA3AF"
                      : "#fff",
                },
              ]}
            >
              Continue
            </Text>
            <View>
              <ArrowRight
                color={
                  (type === "own" && !selectedAccount) ||
                  (type === "nbs" && !accountNumber) ||
                  (type === "wallet" && !accountNumber) ||
                  (type === "other" && !selectedAccount)
                    ? "#9CA3AF"
                    : "#fff"
                }
                size={18}
              />
            </View>
          </TouchableOpacity>
        </View>
      </Animated.View>
    );
  }

  // ── Step 2: Enter Amount ──────────────────────────────────────────────────
  return (
    <Animated.View entering={SlideInRight.duration(300)}>
      {/* Summary Card */}
      <View
        style={[
          tw`mx-4 rounded-3xl bg-white p-5 mb-4`,
          { elevation: 6, shadowColor: "#000", shadowOpacity: 0.06 },
        ]}
      >
        {/* Transfer arrow graphic */}
        <View style={tw`flex-row items-center justify-between mb-5`}>
          <View style={tw`items-center flex-1`}>
            <View
              style={[
                tw`w-12 h-12 rounded-2xl items-center justify-center mb-1`,
                { backgroundColor: "#EEF3FF" },
              ]}
            >
              <CreditCard color="#003087" size={20} />
            </View>
            <Text style={tw`text-gray-600 text-xs font-semibold`}>
              {fromAccount.name}
            </Text>
            <Text style={tw`text-gray-400 text-xs`}>{fromAccount.number}</Text>
          </View>

          <View
            style={[
              tw`w-10 h-10 rounded-full items-center justify-center`,
              { backgroundColor: "#FFF0F0" },
            ]}
          >
            <ArrowRight color="#C8102E" size={18} />
          </View>

          <View style={tw`items-center flex-1`}>
            <View
              style={[
                tw`w-12 h-12 rounded-2xl items-center justify-center mb-1`,
                { backgroundColor: config.bg },
              ]}
            >
              <IconComp color={config.color} size={20} />
            </View>
            <Text style={tw`text-gray-600 text-xs font-semibold text-center`}>
              {selectedAccount?.name || accountName || accountNumber}
            </Text>
            <Text style={tw`text-gray-400 text-xs`}>
              {selectedAccount?.number || selectedAccount?.bank || ""}
            </Text>
          </View>
        </View>

        <View style={tw`h-px bg-gray-100 mb-5`} />

        {/* Amount Input */}
        <Text style={tw`text-gray-400 text-xs text-center mb-2`}>
          ENTER AMOUNT
        </Text>
        <View style={tw`flex-row items-center justify-center mb-4`}>
          <Text style={tw`text-gray-400 text-xl font-semibold mr-2`}>MWK</Text>
          <TextInput
            style={tw`text-gray-800 text-4xl font-bold`}
            placeholder="0"
            placeholderTextColor="#D1D5DB"
            value={amount}
            onChangeText={setAmount}
            keyboardType="numeric"
            textAlign="center"
            autoFocus
          />
        </View>

        {/* Quick amounts */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={tw`mb-4`}
        >
          {QUICK_AMOUNTS.map((q) => (
            <TouchableOpacity
              key={q}
              onPress={() => setAmount(q.replace(",", ""))}
              style={[
                tw`px-4 py-2 rounded-full mr-2`,
                {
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
        </ScrollView>

        {/* Note */}
        <TextInput
          style={[
            tw`rounded-2xl px-4 py-3 text-gray-800 text-sm`,
            { backgroundColor: "#F7F8FA", borderWidth: 1.5, borderColor: "#EFEFEF" },
          ]}
          placeholder="Add a note (optional)"
          placeholderTextColor="#BDBDBD"
          value={note}
          onChangeText={setNote}
        />
      </View>

      {/* Warning */}
      <View
        style={[
          tw`mx-4 flex-row rounded-2xl p-3 mb-4`,
          { backgroundColor: "#FFFBEB" },
        ]}
      >
        <View style={tw`mr-2 mt-0.5`}>
          <AlertCircle color="#D97706" size={14} />
        </View>
        <Text style={tw`text-yellow-700 text-xs flex-1 leading-4`}>
          Please verify recipient details carefully. Transfers cannot be
          reversed once processed.
        </Text>
      </View>

      {/* Buttons */}
      <View style={tw`mx-4 mb-10`}>
        <Animated.View style={buttonStyle}>
          <TouchableOpacity
            onPress={handleTransfer}
            disabled={!amount || isLoading}
            style={[
              tw`rounded-2xl py-4 items-center mb-3`,
              {
                backgroundColor: !amount ? "#F3F4F6" : "#C8102E",
                elevation: !amount ? 0 : 8,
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
                  <Banknote color={!amount ? "#9CA3AF" : "#fff"} size={18} />
                </View>
                <Text
                  style={[
                    tw`font-bold text-base`,
                    { color: !amount ? "#9CA3AF" : "#fff" },
                  ]}
                >
                  Send Money
                </Text>
              </View>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setStep("select")}
            style={[
              tw`rounded-2xl py-3 items-center`,
              { borderWidth: 1.5, borderColor: "#E5E7EB" },
            ]}
          >
            <Text style={tw`text-gray-500 font-semibold text-sm`}>
              Back
            </Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </Animated.View>
  );
}

// ── Main TransferScreen ───────────────────────────────────────────────────────
export default function TransferScreen() {
  const [selectedType, setSelectedType] = useState<TransferType>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [successAmount, setSuccessAmount] = useState("");
  const [successRecipient, setSuccessRecipient] = useState("");
  const [successRef, setSuccessRef] = useState("");

  const handleSuccess = (amount: string, recipient: string, ref: string) => {
    setSuccessAmount(amount);
    setSuccessRecipient(recipient);
    setSuccessRef(ref);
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
        <View style={tw`flex-row items-center`}>
          <TouchableOpacity
            onPress={() => {
              if (selectedType) {
                setSelectedType(null);
              } else {
                router.back();
              }
            }}
            style={[
              tw`w-10 h-10 rounded-full items-center justify-center mr-3`,
              { backgroundColor: "rgba(255,255,255,0.2)" },
            ]}
          >
            <ArrowLeft color="#fff" size={20} />
          </TouchableOpacity>
          <View>
            <Text style={tw`text-white text-xl font-bold`}>
              {selectedType
                ? TRANSFER_TYPES.find((t) => t.id === selectedType)?.label
                : "Transfer Money"}
            </Text>
            <Text style={tw`text-red-200 text-xs mt-0.5`}>
              {selectedType
                ? "Fill in the details below"
                : "Choose transfer type"}
            </Text>
          </View>
        </View>
      </Animated.View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Transfer Type Selection */}
        {!selectedType ? (
          <Animated.View
            entering={FadeInDown.delay(100).duration(500)}
            style={[
              tw`mx-4 rounded-3xl bg-white p-5`,
              { marginTop: -20, elevation: 8, shadowColor: "#000", shadowOpacity: 0.06 },
            ]}
          >
            <Text style={tw`text-gray-800 text-base font-bold mb-4`}>
              Where would you like to send?
            </Text>

            {TRANSFER_TYPES.map((type, index) => {
              const IconComp = type.icon;
              return (
                <Animated.View
                  key={type.id}
                  entering={FadeInDown.delay(150 + index * 80).duration(400)}
                >
                  <TouchableOpacity
                    onPress={() => setSelectedType(type.id)}
                    style={[
                      tw`flex-row items-center p-4 rounded-2xl mb-3`,
                      {
                        backgroundColor: "#F7F8FA",
                        borderWidth: 1,
                        borderColor: "#F0F0F0",
                      },
                    ]}
                  >
                    <View
                      style={[
                        tw`w-12 h-12 rounded-2xl items-center justify-center mr-4`,
                        { backgroundColor: type.bg },
                      ]}
                    >
                      <IconComp color={type.color} size={22} />
                    </View>
                    <View style={tw`flex-1`}>
                      <Text style={tw`text-gray-800 text-sm font-bold`}>
                        {type.label}
                      </Text>
                      <Text style={tw`text-gray-400 text-xs mt-0.5`}>
                        {type.subtitle}
                      </Text>
                    </View>
                    <View>
                      <ChevronRight color="#D1D5DB" size={18} />
                    </View>
                  </TouchableOpacity>
                </Animated.View>
              );
            })}
          </Animated.View>
        ) : (
          <View style={tw`mt-4`}>
            {/* Step indicator */}
            <View style={tw`mx-4 mb-4`}>
              <View style={tw`flex-row items-center`}>
                {["Recipient", "Amount & Send"].map((label, i) => (
                  <View key={i} style={tw`flex-row items-center flex-1`}>
                    <View
                      style={[
                        tw`w-6 h-6 rounded-full items-center justify-center`,
                        {
                          backgroundColor: i === 0 ? "#C8102E" : "#E5E7EB",
                        },
                      ]}
                    >
                      <Text
                        style={[
                          tw`text-xs font-bold`,
                          { color: i === 0 ? "#fff" : "#9CA3AF" },
                        ]}
                      >
                        {i + 1}
                      </Text>
                    </View>
                    <Text
                      style={[
                        tw`text-xs ml-1`,
                        {
                          color: i === 0 ? "#C8102E" : "#9CA3AF",
                          fontWeight: i === 0 ? "700" : "400",
                        },
                      ]}
                    >
                      {label}
                    </Text>
                    {i === 0 && (
                      <View
                        style={[
                          tw`flex-1 h-px mx-2`,
                          { backgroundColor: "#E5E7EB" },
                        ]}
                      />
                    )}
                  </View>
                ))}
              </View>
            </View>

            <TransferForm
              type={selectedType}
              onBack={() => setSelectedType(null)}
              onSuccess={handleSuccess}
            />
          </View>
        )}
      </ScrollView>

      <SuccessModal
        visible={showSuccess}
        amount={successAmount}
        recipient={successRecipient}
        reference={successRef}
        onClose={() => {
          setShowSuccess(false);
          setSelectedType(null);
        }}
      />
    </View>
  );
}
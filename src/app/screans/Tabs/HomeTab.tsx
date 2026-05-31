
import { useState, useEffect, useCallback } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Image,
  RefreshControl,
  Dimensions,
  Modal, TextInput,
} from "react-native";
import Animated, {
  FadeInDown,
  FadeIn,
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  interpolate,
} from "react-native-reanimated";
import { router } from "expo-router";
import tw from "twrnc";
import {
  Bell,
  CreditCard,
  Smartphone,
  Eye,
  EyeOff,
  Send,
  Download,
  Wallet,
  History,
  Receipt,
  Settings,
  ChevronRight,
  Home,
  BarChart2,
  User,
  Plus,
  MapPin,
    LockKeyhole,
  X,
  AlertCircle,
   
  ArrowLeftRight,
  Landmark,         
  Zap,              
  HandCoins,        
  ClockArrowUp,    
  FileText,         

} from "lucide-react-native";

const { width } = Dimensions.get("window");

// ─── Skeleton Component ───────────────────────────────────────────────────────
function SkeletonBox({
  width: w,
  height: h,
  rounded = 8,
  style = {},
}: {
  width: number | string;
  height: number;
  rounded?: number;
  style?: any;
}) {
  const shimmer = useSharedValue(0);

  useEffect(() => {
    shimmer.value = withRepeat(
      withTiming(1, { duration: 1000 }),
      -1,
      true
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: interpolate(shimmer.value, [0, 1], [0.4, 0.9]),
  }));

  return (
    <Animated.View
      style={[
        {
          width: w,
          height: h,
          borderRadius: rounded,
          backgroundColor: "#E0E0E0",
        },
        animatedStyle,
        style,
      ]}
    />
  );
}

// ─── Skeleton Screen ──────────────────────────────────────────────────────────
function HomeSkeleton() {
  return (
    <View style={tw`flex-1 bg-gray-50`}>
      
      <View style={[tw`px-5 pt-14 pb-6`, { backgroundColor: "#C8102E" }]}>
        <View style={tw`flex-row justify-between items-center`}>
          <View style={tw`flex-row items-center`}>
            <SkeletonBox width={40} height={40} rounded={20} />
            <View style={tw`ml-3`}>
              <SkeletonBox width={60} height={14} rounded={6} />
              <SkeletonBox width={90} height={10} rounded={6} style={{ marginTop: 6 }} />
            </View>
          </View>
          <SkeletonBox width={40} height={40} rounded={20} />
        </View>
      </View>

    
      <View style={[tw`mx-4 p-4 rounded-3xl`, { backgroundColor: "#fff", marginTop: -20 }]}>
        <View style={tw`flex-row justify-between`}>
          {[1, 2, 3].map((i) => (
            <View key={i} style={tw`items-center`}>
              <SkeletonBox width={52} height={52} rounded={16} />
              <SkeletonBox width={60} height={10} rounded={6} style={{ marginTop: 8 }} />
            </View>
          ))}
        </View>
      </View>

      
      <View style={tw`mx-4 mt-4`}>
        <SkeletonBox width={120} height={14} rounded={6} style={{ marginBottom: 12 }} />
        <View style={tw`flex-row flex-wrap justify-between`}>
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <View key={i} style={[tw`items-center mb-4`, { width: (width - 64) / 3 }]}>
              <SkeletonBox width={56} height={56} rounded={18} />
              <SkeletonBox width={50} height={10} rounded={6} style={{ marginTop: 8 }} />
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}

// ─── Static cached data (simulates cached API response) ──────────────────────
const CACHED_USER = {
  name: "Joseph Mkonda",
  accountNumber: "**** **** 4521",
  balance: "MWK 1,250,000.00",
  notifications: 3,
};

const OVERVIEW_MENUS = [
  { id: "payments",  label: "Payments",  icon: CreditCard,      color: "#C8102E", bg: "#FFF0F0" },
  { id: "cardless",  label: "Cardless",  icon: Smartphone,      color: "#003087", bg: "#EEF3FF" },
  { id: "transfer",  label: "Transfer",  icon: ArrowLeftRight,  color: "#059669", bg: "#ECFDF5" },
];

const QUICK_MENUS = [
  { id: "accounts",    label: "Accounts",     icon: Landmark,      color: "#003087", bg: "#EEF3FF" },
  { id: "AirtimeTopUp",label: "Airtime Top-Up",icon: Zap,          color: "#7C3AED", bg: "#F5F3FF" },
  { id: "loans",       label: "Loans",        icon: HandCoins,     color: "#059669", bg: "#ECFDF5" },
  { id: "history",     label: "History",      icon: ClockArrowUp,  color: "#D97706", bg: "#FFFBEB" },
  { id: "bills",       label: "Pay Bills",    icon: FileText,      color: "#059669", bg: "#ECFDF5" },
  { id: "ATMLocator",  label: "ATM Locator",  icon: MapPin,        color: "#6B7280", bg: "#F9FAFB" },
];



// ─── Main HomeTab ──────────────────────────────────────────────────────────
const HomeTab = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [balanceVisible, setBalanceVisible] = useState(false);
  const [activeNav, setActiveNav] = useState("home");
  const [showBalanceModal, setShowBalanceModal] = useState(false); 
  const [modalPassword, setModalPassword] = useState("");        
  const [passwordError, setPasswordError] = useState("");         
  const [modalPasswordFocused, setModalPasswordFocused] = useState(false); 

  const PROTOTYPE_PASSWORD = "1234";
  const handleVerifyPassword = () => {
  if (modalPassword === PROTOTYPE_PASSWORD) {
    setBalanceVisible(true);
    setShowBalanceModal(false);
    setModalPassword("");
    setPasswordError("");
  } else {
    setPasswordError("Incorrect password. Please try again.");
    setModalPassword("");
  }
};

const handleHideBalance = () => {
  setBalanceVisible(false);
  setPasswordError("");
  setModalPassword("");
};

const handleOpenModal = () => {
  setPasswordError("");
  setModalPassword("");
  setShowBalanceModal(true);
};

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500);
  }, []);

  if (isLoading) return <HomeSkeleton />;

  return (
    <View style={tw`flex-1 bg-gray-50`}>
      <StatusBar barStyle="light-content" backgroundColor="#C8102E" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#C8102E"
            colors={["#C8102E"]}
          />
        }
      >
        {/* ── Header Banner ─────────────────────────────────────────────── */}
        <Animated.View
          entering={FadeIn.duration(400)}
          style={[
            tw`px-5 pt-14 pb-10`,
            { backgroundColor: "#C8102E" },
          ]}
        >
          <View style={tw`flex-row justify-between items-center`}>
            
            <View style={tw`flex-row items-center`}>
              <View
                style={[
                  tw`w-11 h-11 rounded-full bg-white items-center justify-center`,
                  { elevation: 4 },
                ]}
              >
                <Image
                  source={require("../../../../assets/NBS.png")}
                  style={tw`w-8 h-8`}
                  resizeMode="contain"
                />
              </View>
              <View style={tw`ml-3`}>
                <Text style={tw`text-white text-lg font-bold tracking-widest`}>
                  NBS Bank
                </Text>
                <Text style={tw`text-red-200 text-xs tracking-wide`}>
                  Your Caring Bank
                </Text>
              </View>
            </View>

        
            <TouchableOpacity
              style={[
                tw`w-11 h-11 rounded-full items-center justify-center`,
                { backgroundColor: "rgba(255,255,255,0.2)" },
              ]}
            >
              <Bell color="#fff" size={20} />
              {CACHED_USER.notifications > 0 && (
                <View
                  style={[
                    tw`absolute top-0 right-0 w-5 h-5 rounded-full bg-blue-600 items-center justify-center`,
                    { borderWidth: 2, borderColor: "#C8102E" },
                  ]}
                >
                  <Text style={tw`text-white text-xs font-bold`}>
                    {CACHED_USER.notifications}
                  </Text>
                </View>
              )}
            </TouchableOpacity>
          </View>

          
          <View style={tw`mt-5`}>
            <Text style={tw`text-red-200 text-sm`}>Good Morning!!!</Text>
            <Text style={tw`text-white text-xl font-bold mt-1`}>
              {CACHED_USER.name}
            </Text>
          </View>
        </Animated.View>

        {/* ── Overview Card ──────────────────────────────────────────────── */}
        <Animated.View
          entering={FadeInDown.delay(100).duration(500)}
          style={[
            tw`mx-4 rounded-3xl bg-white p-5`,
            {
              marginTop: -20,
              elevation: 8,
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.08,
              shadowRadius: 12,
            },
          ]}
        >
          
          <View style={tw`flex-row justify-between items-center mb-5`}>
            <View>
              <Text style={tw`text-gray-400 text-xs mb-1`}>
                Total Balance
              </Text>
              <Text style={tw`text-gray-800 text-xl font-bold`}>
                {balanceVisible ? CACHED_USER.balance : "MWK ••••••••"}
              </Text>
              <Text style={tw`text-gray-400 text-xs mt-1`}>
                {CACHED_USER.accountNumber}
              </Text>
            </View>
           <TouchableOpacity
  onPress={balanceVisible ? handleHideBalance : handleOpenModal}
  style={[
    tw`w-10 h-10 rounded-full items-center justify-center`,
    { backgroundColor: "#F7F8FA" },
  ]}
>
  {balanceVisible
    ? <Eye color="#C8102E" size={18} />
    : <EyeOff color="#6B7280" size={18} />
  }
</TouchableOpacity>
          </View>

          
          <View style={tw`h-px bg-gray-100 mb-5`} />

        
          <View style={tw`flex-row justify-between`}>
            {OVERVIEW_MENUS.map((item, index) => {
              const IconComp = item.icon;
              return (
                <Animated.View
                  key={item.id}
                  entering={FadeInDown.delay(200 + index * 80).duration(400)}
                >
                  <TouchableOpacity 
                  style={tw`items-center`}
                    onPress={() => {
                  if (item.id === "payments") router.push("/screans/PaymentsScreen");
                  
                  if (item.id === "cardless") router.push("/screans/CardlessWithdraw");

                
                  if (item.id === "transfer") router.push("/screans/TransferScreen");
                }}>
                    <View
                      style={[
                        tw`w-14 h-14 rounded-2xl items-center justify-center mb-2`,
                        { backgroundColor: item.bg },
                      ]}
                    >
                      <IconComp color={item.color} size={22} />
                    </View>
                    <Text style={tw`text-gray-700 text-xs font-semibold`}>
                      {item.label}
                    </Text>
                  </TouchableOpacity>
                </Animated.View>
              );
            })}
          </View>
        </Animated.View>

        {/* ── Quick Services Grid ────────────────────────────────────────── */}
        <Animated.View
          entering={FadeInDown.delay(300).duration(500)}
          style={tw`mx-4 mt-5`}
        >
          <View style={tw`flex-row justify-between items-center mb-4`}>
            <Text style={tw`text-gray-800 text-base font-bold`}>
              Quick Services
            </Text>
            <TouchableOpacity style={tw`flex-row items-center`}>
              <Text style={tw`text-red-600 text-xs font-semibold mr-1`}>
                See All
              </Text>
              <ChevronRight color="#C8102E" size={14} />
            </TouchableOpacity>
          </View>

          
          <View style={tw`flex-row flex-wrap justify-between`}>
            {QUICK_MENUS.map((item, index) => {
              const IconComp = item.icon;
              return (
                <Animated.View
                  key={item.id}
                  entering={FadeInDown.delay(350 + index * 60).duration(400)}
                  style={[tw`mb-4 items-center`, { width: (width - 64) / 3 }]}
                >
                  <TouchableOpacity style={tw`items-center`}>
                    <View
                      style={[
                        tw`w-14 h-14 rounded-2xl items-center justify-center mb-2`,
                        {
                          backgroundColor: item.bg,
                          elevation: 2,
                          shadowColor: "#000",
                          shadowOffset: { width: 0, height: 2 },
                          shadowOpacity: 0.06,
                          shadowRadius: 6,
                        },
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

    
      </ScrollView>

   


      {/* ── Balance Password Modal ─────────────────────────────────── */}
<Modal
  visible={showBalanceModal}
  transparent
  animationType="fade"
  onRequestClose={() => {
    setShowBalanceModal(false);
    setModalPassword("");
    setPasswordError("");
  }}
>
  
  <TouchableOpacity
    activeOpacity={1}
    onPress={() => {
      setShowBalanceModal(false);
      setModalPassword("");
      setPasswordError("");
    }}
    style={[
      tw`flex-1 items-center justify-center`,
      { backgroundColor: "rgba(0,0,0,0.5)" },
    ]}
  >
    
    <TouchableOpacity
      activeOpacity={1}
      style={[
        tw`bg-white mx-6 rounded-3xl p-6`,
        { width: width - 48, elevation: 20 },
      ]}
    >
      
      <TouchableOpacity
        onPress={() => {
          setShowBalanceModal(false);
          setModalPassword("");
          setPasswordError("");
        }}
        style={tw`absolute top-4 right-4 w-8 h-8 items-center justify-center`}
      >
        <X color="#9CA3AF" size={20} />
      </TouchableOpacity>

    
      <View style={tw`items-center mb-4`}>
        <View
          style={[
            tw`w-16 h-16 rounded-full items-center justify-center mb-3`,
            { backgroundColor: "#FFF0F0" },
          ]}
        >
          <LockKeyhole color="#C8102E" size={28} />
        </View>
        <Text style={tw`text-gray-800 text-lg font-bold`}>
          Verify Identity
        </Text>
        <Text style={tw`text-gray-400 text-sm text-center mt-1`}>
          Enter your password to{"\n"}view your balance
        </Text>
      </View>

      
      <View
        style={[
          tw`flex-row items-center rounded-2xl px-4 py-3 mb-2`,
          {
            backgroundColor: modalPasswordFocused ? "#FFF5F5" : "#F7F8FA",
            borderWidth: 1.5,
            borderColor: passwordError
              ? "#EF4444"
              : modalPasswordFocused
              ? "#C8102E"
              : "#EFEFEF",
          },
        ]}
      >
        <LockKeyhole
          color={passwordError ? "#EF4444" : "#9CA3AF"}
          size={18}
          style={tw`mr-3`}
        />
        <TextInput
          style={tw`flex-1 text-gray-800 text-base`}
          placeholder="Enter password"
          placeholderTextColor="#BDBDBD"
          value={modalPassword}
          onChangeText={(text) => {
            setModalPassword(text);
            setPasswordError("");
          }}
          onFocus={() => setModalPasswordFocused(true)}
          onBlur={() => setModalPasswordFocused(false)}
          secureTextEntry
          autoFocus
          onSubmitEditing={handleVerifyPassword}
        />
      </View>

    
      {passwordError ? (
        <Animated.View
          entering={FadeInDown.duration(300)}
          style={tw`flex-row items-center mb-3 px-1`}
        >
          <AlertCircle color="#EF4444" size={14} />
          <Text style={tw`text-red-500 text-xs ml-1`}>
            {passwordError}
          </Text>
        </Animated.View>
      ) : (
        <View style={tw`mb-3`} />
      )}

      
      <TouchableOpacity
        onPress={handleVerifyPassword}
        style={[
          tw`rounded-2xl py-4 items-center mb-3`,
          {
            backgroundColor: "#C8102E",
            elevation: 4,
            shadowColor: "#C8102E",
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 8,
          },
        ]}
      >
        <Text style={tw`text-white font-bold text-base`}>
          View Balance
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => {
          setShowBalanceModal(false);
          setModalPassword("");
          setPasswordError("");
        }}
        style={tw`rounded-2xl py-3 items-center`}
      >
        <Text style={tw`text-gray-400 text-sm`}>Cancel</Text>
      </TouchableOpacity>

      
      <View style={tw`items-center mt-2`}>
        <Text style={tw`text-gray-300 text-xs`}>
          Prototype hint: password is 1234
        </Text>
      </View>
    </TouchableOpacity>
  </TouchableOpacity>
</Modal>


    </View>




  );
};

export default HomeTab;
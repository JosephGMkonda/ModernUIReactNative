import { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Linking,
  Modal,
  Dimensions,
} from "react-native";
import Animated, { FadeInDown, FadeIn } from "react-native-reanimated";
import tw from "twrnc";
import {
  Globe,
  FileText,
  TrendingUp,
  Home,
  Car,
  Shield,
  Smartphone,
  Wifi,
  DollarSign,
  GraduationCap,
  Building2,
  Wheat,
  ChevronRight,
  X,
  ExternalLink,
  Phone,
  Mail,
  Search,
} from "lucide-react-native";

const { width } = Dimensions.get("window");

// ── Real NBS Bank Services from nbs.mw ───────────────────────────────────────
const SERVICE_CATEGORIES = [
  {
    id: "digital",
    title: "Digital Banking",
    subtitle: "Eazy Banking Services",
    color: "#003087",
    bg: "#EEF3FF",
    icon: Smartphone,
    services: [
      {
        id: "internet",
        name: "Internet Banking",
        description: "Access your account online 24/7 from any browser",
        icon: Wifi,
        color: "#003087",
        bg: "#EEF3FF",
        action: "link",
        url: "https://nbs.mw/digital-banking/",
      },
      {
        id: "ekyc",
        name: "E-KYC / Open Account",
        description: "Open an NBS Bank account online without visiting a branch",
        icon: FileText,
        color: "#C8102E",
        bg: "#FFF0F0",
        action: "link",
        url: "https://nbs.mw",
      },
      {
        id: "mobile",
        name: "Mobile Banking",
        description: "Bank on the go with our mobile banking platform",
        icon: Smartphone,
        color: "#7C3AED",
        bg: "#F5F3FF",
        action: "info",
      },
    ],
  },
  {
    id: "loans",
    title: "Credit Products",
    subtitle: "Loans & Financing",
    color: "#C8102E",
    bg: "#FFF0F0",
    icon: DollarSign,
    services: [
      {
        id: "mortgage",
        name: "Mortgage",
        description: "Finance your dream home with flexible repayment terms",
        icon: Home,
        color: "#059669",
        bg: "#ECFDF5",
        action: "info",
      },
      {
        id: "assetfinance",
        name: "Asset Finance Loans",
        description: "Equipment and asset financing for businesses",
        icon: TrendingUp,
        color: "#D97706",
        bg: "#FFFBEB",
        action: "info",
      },
      {
        id: "motorvehicle",
        name: "Motor Vehicle Loan",
        description: "Staff motor vehicle loan scheme with competitive rates",
        icon: Car,
        color: "#003087",
        bg: "#EEF3FF",
        action: "info",
      },
      {
        id: "overdraft",
        name: "Corporate Overdraft",
        description: "Flexible overdraft facility for business cash flow needs",
        icon: Building2,
        color: "#7C3AED",
        bg: "#F5F3FF",
        action: "info",
      },
      {
        id: "insurance",
        name: "Insurance Premium Finance",
        description: "Finance your insurance premiums with easy instalments",
        icon: Shield,
        color: "#C8102E",
        bg: "#FFF0F0",
        action: "info",
      },
    ],
  },
  {
    id: "rates",
    title: "Rates & Tariffs",
    subtitle: "Current market rates",
    color: "#059669",
    bg: "#ECFDF5",
    icon: TrendingUp,
    services: [
      {
        id: "forex",
        name: "Foreign Exchange Rates",
        description: "Live forex rates for USD, GBP, EUR, ZAR and more",
        icon: DollarSign,
        color: "#059669",
        bg: "#ECFDF5",
        action: "link",
        url: "https://nbs.mw/download/2-january-2025/",
      },
      {
        id: "tariffs",
        name: "Tariffs",
        description: "View all banking fees and service charges",
        icon: FileText,
        color: "#D97706",
        bg: "#FFFBEB",
        action: "link",
        url: "https://nbs.mw",
      },
      {
        id: "reference",
        name: "Reference Rate",
        description: "NBS Bank reference lending rate updates",
        icon: TrendingUp,
        color: "#003087",
        bg: "#EEF3FF",
        action: "info",
      },
    ],
  },
  {
    id: "collections",
    title: "Collection Services",
    subtitle: "Payments & Collections",
    color: "#7C3AED",
    bg: "#F5F3FF",
    icon: GraduationCap,
    services: [
      {
        id: "schoolfees",
        name: "School Fees Collection",
        description: "Pay school fees for any institution at any NBS branch",
        icon: GraduationCap,
        color: "#7C3AED",
        bg: "#F5F3FF",
        action: "info",
      },
      {
        id: "government",
        name: "Government Collections",
        description: "Pay government fees through NBS Bank channels",
        icon: Building2,
        color: "#003087",
        bg: "#EEF3FF",
        action: "info",
      },
    ],
  },
  {
    id: "agri",
    title: "Food & Agribusiness",
    subtitle: "Agricultural financing",
    color: "#059669",
    bg: "#ECFDF5",
    icon: Wheat,
    services: [
      {
        id: "agrifinance",
        name: "Agribusiness Finance",
        description: "Tailored solutions for farmers, traders and processors",
        icon: Wheat,
        color: "#059669",
        bg: "#ECFDF5",
        action: "link",
        url: "https://nbs.mw/services/food-and-agribusiness/",
      },
    ],
  },
  {
    id: "forms",
    title: "Forms & Applications",
    subtitle: "Download & apply",
    color: "#D97706",
    bg: "#FFFBEB",
    icon: FileText,
    services: [
      {
        id: "appforms",
        name: "Application Forms",
        description: "Download account opening and loan application forms",
        icon: FileText,
        color: "#D97706",
        bg: "#FFFBEB",
        action: "link",
        url: "https://nbs.mw",
      },
      {
        id: "openaccount",
        name: "Open an Account",
        description: "Start your NBS Bank journey today",
        icon: Globe,
        color: "#C8102E",
        bg: "#FFF0F0",
        action: "link",
        url: "https://nbs.mw",
      },
    ],
  },
];

// ── Service Detail Modal ──────────────────────────────────────────────────────
function ServiceModal({
  visible,
  service,
  onClose,
}: {
  visible: boolean;
  service: any;
  onClose: () => void;
}) {
  if (!service) return null;
  const IconComp = service.icon;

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
          {/* Handle bar */}
          <View style={tw`w-10 h-1 bg-gray-200 rounded-full self-center mb-5`} />

          {/* Header */}
          <View style={tw`flex-row justify-between items-start mb-5`}>
            <View style={tw`flex-row items-center flex-1`}>
              <View
                style={[
                  tw`w-14 h-14 rounded-2xl items-center justify-center mr-4`,
                  { backgroundColor: service.bg },
                ]}
              >
                <IconComp color={service.color} size={26} />
              </View>
              <View style={tw`flex-1`}>
                <Text style={tw`text-gray-800 text-lg font-bold`}>
                  {service.name}
                </Text>
                <Text style={tw`text-gray-400 text-sm mt-1 leading-5`}>
                  {service.description}
                </Text>
              </View>
            </View>
            <TouchableOpacity onPress={onClose} style={tw`ml-2`}>
              <X color="#9CA3AF" size={22} />
            </TouchableOpacity>
          </View>

          {/* Info box */}
          <View
            style={[
              tw`rounded-2xl p-4 mb-5`,
              { backgroundColor: "#F7F8FA" },
            ]}
          >
            <Text style={tw`text-gray-600 text-sm leading-6`}>
              NBS Bank offers this service to all customers across its branch
              network in Malawi. For more information, visit any NBS Bank
              Service Centre or contact our customer care team.
            </Text>
          </View>

          {/* Contact options */}
          <Text style={tw`text-gray-500 text-xs font-semibold mb-3`}>
            GET IN TOUCH
          </Text>
          <View style={tw`flex-row justify-between mb-5`}>
            {[
              { label: "Call Us", icon: Phone, color: "#003087", bg: "#EEF3FF", action: () => Linking.openURL("tel:322") },
              { label: "Email", icon: Mail, color: "#C8102E", bg: "#FFF0F0", action: () => Linking.openURL("mailto:info@nbs.mw") },
              { label: "Website", icon: Globe, color: "#059669", bg: "#ECFDF5", action: () => Linking.openURL("https://nbs.mw") },
            ].map((btn, i) => {
              const BtnIcon = btn.icon;
              return (
                <TouchableOpacity
                  key={i}
                  onPress={btn.action}
                  style={tw`items-center flex-1`}
                >
                  <View
                    style={[
                      tw`w-14 h-14 rounded-2xl items-center justify-center mb-2`,
                      { backgroundColor: btn.bg },
                    ]}
                  >
                    <BtnIcon color={btn.color} size={20} />
                  </View>
                  <Text style={tw`text-gray-600 text-xs font-medium`}>
                    {btn.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* CTA */}
          {service.url && (
            <TouchableOpacity
              onPress={() => Linking.openURL(service.url)}
              style={[
                tw`rounded-2xl py-4 flex-row items-center justify-center`,
                { backgroundColor: "#C8102E" },
              ]}
            >
              <View style={tw`mr-2`}>
                <ExternalLink color="#fff" size={18} />
              </View>
              <Text style={tw`text-white font-bold text-base`}>
                Learn More on NBS Website
              </Text>
            </TouchableOpacity>
          )}

          {!service.url && (
            <TouchableOpacity
              onPress={onClose}
              style={[
                tw`rounded-2xl py-4 items-center`,
                { backgroundColor: "#C8102E" },
              ]}
            >
              <Text style={tw`text-white font-bold text-base`}>Got It</Text>
            </TouchableOpacity>
          )}

          <View style={tw`h-4`} />
        </Animated.View>
      </View>
    </Modal>
  );
}

// ── Main ServicesTab ──────────────────────────────────────────────────────────
export default function ServicesTab() {
  const [selectedService, setSelectedService] = useState<any>(null);
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState("");
  const [expandedCategory, setExpandedCategory] = useState<string | null>("digital");

  const handleServicePress = (service: any) => {
    if (service.action === "link" && service.url) {
      setSelectedService(service);
      setShowModal(true);
    } else {
      setSelectedService(service);
      setShowModal(true);
    }
  };

  const filteredCategories = SERVICE_CATEGORIES.map((cat) => ({
    ...cat,
    services: cat.services.filter(
      (s) =>
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.description.toLowerCase().includes(search.toLowerCase())
    ),
  })).filter((cat) => cat.services.length > 0);

  return (
    <View style={tw`flex-1 bg-gray-50`}>
      {/* Header */}
      <Animated.View
        entering={FadeIn.duration(400)}
        style={[tw`px-5 pt-14 pb-10`, { backgroundColor: "#C8102E" }]}
      >
        <Text style={tw`text-white text-2xl font-bold`}>Services</Text>
        <Text style={tw`text-red-200 text-sm mt-1 mb-4`}>
          Everything NBS Bank offers
        </Text>

        {/* Search */}
        <View
          style={[
            tw`flex-row items-center rounded-2xl px-4 py-3`,
            { backgroundColor: "rgba(255,255,255,0.2)" },
          ]}
        >
          <View style={tw`mr-3`}>
            <Search color="rgba(255,255,255,0.8)" size={18} />
          </View>
          <Text
            style={tw`flex-1 text-white text-base`}
            onPress={() => {}}
          />
        </View>
      </Animated.View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
      

        {/* Quick Access Chips */}
        <Animated.View entering={FadeInDown.delay(100).duration(400)}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={tw`px-4 py-4`}
          >
            {SERVICE_CATEGORIES.map((cat) => {
              const IconComp = cat.icon;
              const isActive = expandedCategory === cat.id;
              return (
                <TouchableOpacity
                  key={cat.id}
                  onPress={() =>
                    setExpandedCategory(isActive ? null : cat.id)
                  }
                  style={[
                    tw`flex-row items-center px-4 py-2 rounded-full mr-3`,
                    {
                      backgroundColor: isActive ? cat.color : "#fff",
                      borderWidth: 1.5,
                      borderColor: isActive ? cat.color : "#E5E7EB",
                      elevation: isActive ? 4 : 1,
                    },
                  ]}
                >
                  <View style={tw`mr-2`}>
                    <IconComp
                      color={isActive ? "#fff" : cat.color}
                      size={14}
                    />
                  </View>
                  <Text
                    style={[
                      tw`text-xs font-semibold`,
                      { color: isActive ? "#fff" : "#6B7280" },
                    ]}
                  >
                    {cat.title}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </Animated.View>

        {/* Service Categories */}
        {filteredCategories.map((category, catIndex) => {
          const CatIcon = category.icon;
          const isExpanded = expandedCategory === category.id;

          return (
            <Animated.View
              key={category.id}
              entering={FadeInDown.delay(150 + catIndex * 60).duration(400)}
              style={[
                tw`mx-4 mb-4 rounded-3xl bg-white overflow-hidden`,
                { elevation: 4, shadowColor: "#000", shadowOpacity: 0.05 },
              ]}
            >
              {/* Category Header */}
              <TouchableOpacity
                onPress={() =>
                  setExpandedCategory(isExpanded ? null : category.id)
                }
                style={[
                  tw`flex-row items-center p-4`,
                  { borderBottomWidth: isExpanded ? 1 : 0, borderBottomColor: "#F3F4F6" },
                ]}
              >
                <View
                  style={[
                    tw`w-10 h-10 rounded-2xl items-center justify-center mr-3`,
                    { backgroundColor: category.bg },
                  ]}
                >
                  <CatIcon color={category.color} size={18} />
                </View>
                <View style={tw`flex-1`}>
                  <Text style={tw`text-gray-800 text-sm font-bold`}>
                    {category.title}
                  </Text>
                  <Text style={tw`text-gray-400 text-xs mt-0.5`}>
                    {category.subtitle} · {category.services.length} services
                  </Text>
                </View>
                <View
                  style={[
                    tw`w-6 h-6 rounded-full items-center justify-center`,
                    { backgroundColor: isExpanded ? category.bg : "#F7F8FA" },
                  ]}
                >
                  <Text
                    style={[
                      tw`text-xs font-bold`,
                      { color: isExpanded ? category.color : "#9CA3AF" },
                    ]}
                  >
                    {isExpanded ? "−" : "+"}
                  </Text>
                </View>
              </TouchableOpacity>

              {/* Services List */}
              {isExpanded &&
                category.services.map((service, sIndex) => {
                  const SvcIcon = service.icon;
                  return (
                    <Animated.View
                      key={service.id}
                      entering={FadeInDown.delay(sIndex * 50).duration(300)}
                    >
                      <TouchableOpacity
                        onPress={() => handleServicePress(service)}
                        style={[
                          tw`flex-row items-center px-4 py-3`,
                          sIndex < category.services.length - 1 && {
                            borderBottomWidth: 1,
                            borderBottomColor: "#F9FAFB",
                          },
                        ]}
                      >
                        <View
                          style={[
                            tw`w-10 h-10 rounded-xl items-center justify-center mr-3`,
                            { backgroundColor: service.bg },
                          ]}
                        >
                          <SvcIcon color={service.color} size={18} />
                        </View>
                        <View style={tw`flex-1`}>
                          <Text style={tw`text-gray-800 text-sm font-semibold`}>
                            {service.name}
                          </Text>
                          <Text
                            style={tw`text-gray-400 text-xs mt-0.5 leading-4`}
                            numberOfLines={1}
                          >
                            {service.description}
                          </Text>
                        </View>
                        <View style={tw`flex-row items-center`}>
                          {service.action === "link" && (
                            <View style={tw`mr-2`}>
                              <ExternalLink color="#9CA3AF" size={12} />
                            </View>
                          )}
                          <ChevronRight color="#D1D5DB" size={16} />
                        </View>
                      </TouchableOpacity>
                    </Animated.View>
                  );
                })}
            </Animated.View>
          );
        })}

        {/* Contact Card */}
        <Animated.View
          entering={FadeInDown.delay(500).duration(400)}
          style={[
            tw`mx-4 mb-8 rounded-3xl p-5`,
            { backgroundColor: "#003087", elevation: 4 },
          ]}
        >
          <Text style={tw`text-white text-base font-bold mb-1`}>
            Need Help?
          </Text>
          <Text style={tw`text-blue-200 text-xs mb-4`}>
            Our customer care team is ready to assist you
          </Text>
          <View style={tw`flex-row justify-between`}>
            <TouchableOpacity
              onPress={() => Linking.openURL("tel:322")}
              style={[
                tw`flex-row items-center px-4 py-2 rounded-2xl`,
                { backgroundColor: "rgba(255,255,255,0.15)" },
              ]}
            >
              <View style={tw`mr-2`}>
                <Phone color="#fff" size={16} />
              </View>
              <Text style={tw`text-white text-sm font-semibold`}>Call 322</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => Linking.openURL("https://nbs.mw")}
              style={[
                tw`flex-row items-center px-4 py-2 rounded-2xl`,
                { backgroundColor: "#C8102E" },
              ]}
            >
              <View style={tw`mr-2`}>
                <Globe color="#fff" size={16} />
              </View>
              <Text style={tw`text-white text-sm font-semibold`}>
                Visit nbs.mw
              </Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
      </ScrollView>

      {/* Service Detail Modal */}
      <ServiceModal
        visible={showModal}
        service={selectedService}
        onClose={() => {
          setShowModal(false);
          setSelectedService(null);
        }}
      />
    </View>
  );
}
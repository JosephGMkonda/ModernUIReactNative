import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import tw from "twrnc";
import { router } from "expo-router";
import {
  User, Shield, Bell, HelpCircle,
  ChevronRight, LogOut, Phone, Mail, MapPin,
} from "lucide-react-native";

const MENU_SECTIONS = [
  {
    title: "Account",
    items: [
      { label: "Personal Information", icon: User, color: "#003087", bg: "#EEF3FF" },
      { label: "Security & Privacy", icon: Shield, color: "#C8102E", bg: "#FFF0F0" },
      { label: "Notifications", icon: Bell, color: "#D97706", bg: "#FFFBEB" },
    ],
  },
  {
    title: "Support",
    items: [
      { label: "Help Center", icon: HelpCircle, color: "#7C3AED", bg: "#F5F3FF" },
      { label: "Call Us", icon: Phone, color: "#059669", bg: "#ECFDF5" },
      { label: "Email Support", icon: Mail, color: "#0EA5E9", bg: "#F0F9FF" },
    ],
  },
];

export default function ProfileTab() {
  return (
    <ScrollView style={tw`flex-1 bg-gray-50`} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={[tw`px-5 pt-14 pb-16`, { backgroundColor: "#C8102E" }]}>
        <Text style={tw`text-white text-2xl font-bold`}>Profile</Text>
        <Text style={tw`text-red-200 text-sm mt-1`}>Manage your account</Text>
      </View>


      <Animated.View
        entering={FadeInDown.delay(100).duration(500)}
        style={[tw`mx-4 rounded-3xl bg-white p-5 items-center`, { marginTop: -30, elevation: 8, shadowColor: "#000", shadowOpacity: 0.08 }]}
      >
        <View style={[tw`w-20 h-20 rounded-full items-center justify-center mb-3`, { backgroundColor: "#FFF0F0" }]}>
          <Text style={tw`text-red-600 text-3xl font-bold`}>JM</Text>
        </View>
        <Text style={tw`text-gray-800 text-lg font-bold`}>Joseph Mkonda</Text>
        <Text style={tw`text-gray-400 text-sm mt-1`}>NBS Premium Customer</Text>

        <View style={[tw`flex-row mt-4 w-full rounded-2xl p-3`, { backgroundColor: "#F7F8FA" }]}>
          {[
            { label: "Account", value: "**** 4521" },
            { label: "Branch", value: "Lilongwe" },
            { label: "Since", value: "2019" },
          ].map((item, i) => (
            <View key={i} style={[tw`flex-1 items-center`, i !== 2 && { borderRightWidth: 1, borderRightColor: "#E5E7EB" }]}>
              <Text style={tw`text-gray-800 text-sm font-bold`}>{item.value}</Text>
              <Text style={tw`text-gray-400 text-xs`}>{item.label}</Text>
            </View>
          ))}
        </View>
      </Animated.View>

      
      <Animated.View
        entering={FadeInDown.delay(200).duration(500)}
        style={[tw`mx-4 mt-4 rounded-3xl bg-white p-5`, { elevation: 4, shadowColor: "#000", shadowOpacity: 0.05 }]}
      >
        {[
          { icon: Phone, label: "+265 992786170", color: "#059669" },
          { icon: Mail, label: "josephmkonda1@gmail.com", color: "#003087" },
          { icon: MapPin, label: "Lilongwe, Malawi", color: "#C8102E" },
        ].map((item, i, arr) => {
          const IconComp = item.icon;
          return (
            <View key={i} style={[tw`flex-row items-center py-3`, i < arr.length - 1 && { borderBottomWidth: 1, borderBottomColor: "#F3F4F6" }]}>
              <View style={[tw`w-9 h-9 rounded-xl items-center justify-center mr-3`, { backgroundColor: "#F7F8FA" }]}>
                <IconComp color={item.color} size={16} />
              </View>
              <Text style={tw`text-gray-700 text-sm`}>{item.label}</Text>
            </View>
          );
        })}
      </Animated.View>

      {/* Menu Sections */}
      {MENU_SECTIONS.map((section, si) => (
        <Animated.View
          key={si}
          entering={FadeInDown.delay(300 + si * 100).duration(500)}
          style={[tw`mx-4 mt-4 rounded-3xl bg-white p-5`, { elevation: 4, shadowColor: "#000", shadowOpacity: 0.05 }]}
        >
          <Text style={tw`text-gray-500 text-xs font-semibold mb-3`}>{section.title.toUpperCase()}</Text>
          {section.items.map((item, i) => {
            const IconComp = item.icon;
            return (
              <TouchableOpacity
                key={i}
                style={[tw`flex-row items-center py-3`, i < section.items.length - 1 && { borderBottomWidth: 1, borderBottomColor: "#F3F4F6" }]}
              >
                <View style={[tw`w-9 h-9 rounded-xl items-center justify-center mr-3`, { backgroundColor: item.bg }]}>
                  <IconComp color={item.color} size={16} />
                </View>
                <Text style={tw`flex-1 text-gray-800 text-sm font-medium`}>{item.label}</Text>
                <ChevronRight color="#D1D5DB" size={16} />
              </TouchableOpacity>
            );
          })}
        </Animated.View>
      ))}

      {/* Logout */}
      <Animated.View
        entering={FadeInDown.delay(500).duration(500)}
        style={tw`mx-4 mt-4 mb-8`}
      >
        <TouchableOpacity
          onPress={() => router.replace("/screans/LoginScreen")}
          style={[tw`rounded-2xl py-4 items-center flex-row justify-center`, { backgroundColor: "#FFF0F0", borderWidth: 1.5, borderColor: "#FECACA" }]}
        >
          <View style={tw`mr-2`}>
            <LogOut color="#C8102E" size={18} />
          </View>
          <Text style={tw`text-red-600 font-bold text-base`}>Logout</Text>
        </TouchableOpacity>
        <Text style={tw`text-gray-300 text-xs text-center mt-4`}>
          © 2026 NBS Bank · Malawi · v1.0.0
        </Text>
      </Animated.View>
    </ScrollView>
  );
}
import { useState } from "react";
import { View, Text, TouchableOpacity, StatusBar } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context"; // 👈 add this
import tw from "twrnc";
import { Home, Globe, User } from "lucide-react-native";

import HomeTab from "./Tabs/HomeTab";
import ServicesTab from "./Tabs/ServicesTab";
import ProfileTab from "./Tabs/ProfileTab";

const NAV_ITEMS = [
  { id: "home", label: "Home", icon: Home, component: HomeTab },
  { id: "Service", label: "Service", icon: Globe, component: ServicesTab },
  { id: "profile", label: "Profile", icon: User, component: ProfileTab },
];

export default function HomeScreen() {
  const [activeNav, setActiveNav] = useState("home");
  const insets = useSafeAreaInsets(); 

  const ActiveComponent = NAV_ITEMS.find((n) => n.id === activeNav)?.component;

  return (
    <View style={tw`flex-1 bg-gray-50`}>
      <StatusBar barStyle="light-content" backgroundColor="#C8102E" />

      <View style={tw`flex-1`}>
        {ActiveComponent && <ActiveComponent />}
      </View>

      <View
        style={[
          tw`flex-row justify-between items-center px-4 pt-3 bg-white`,
          {
            paddingBottom: insets.bottom + 8, 
            borderTopWidth: 1,
            borderTopColor: "#F3F4F6",
            elevation: 20,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: -4 },
            shadowOpacity: 0.08,
            shadowRadius: 12,
          },
        ]}
      >
        {NAV_ITEMS.map((item) => {
          const IconComp = item.icon;
          const isActive = activeNav === item.id;

          if (item.special) {
            return (
              <TouchableOpacity
                key={item.id}
                style={[
                  tw`w-14 h-14 rounded-full items-center justify-center`,
                  {
                    backgroundColor: "#C8102E",
                    elevation: 8,
                    shadowColor: "#C8102E",
                    shadowOffset: { width: 0, height: 4 },
                    shadowOpacity: 0.4,
                    shadowRadius: 8,
                    marginTop: -24,
                  },
                ]}
              >
                <IconComp color="#fff" size={24} />
              </TouchableOpacity>
            );
          }

          return (
            <TouchableOpacity
              key={item.id}
              onPress={() => setActiveNav(item.id)}
              style={tw`items-center flex-1`}
            >
              <IconComp color={isActive ? "#C8102E" : "#9CA3AF"} size={22} />
              <Text
                style={[
                  tw`text-xs mt-1`,
                  { color: isActive ? "#C8102E" : "#9CA3AF", fontWeight: isActive ? "700" : "400" },
                ]}
              >
                {item.label}
              </Text>
              {isActive && <View style={tw`w-1 h-1 rounded-full bg-red-600 mt-0.5`} />}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}
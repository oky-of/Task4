import React from "react";
import { Ionicons } from "@expo/vector-icons";
import {
  createDrawerNavigator,
  DrawerContentScrollView,
  DrawerItemList,
} from "@react-navigation/drawer";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import TabsNavigator from "./TabsNavigator";

const Drawer = createDrawerNavigator();

function DrawerHeaderButton({ navigation }) {
  return (
    <TouchableOpacity
      style={styles.headerButton}
      onPress={() => navigation.openDrawer()}
      activeOpacity={0.8}
    >
      <Ionicons name="menu" size={26} color="#0F172A" />
    </TouchableOpacity>
  );
}

function SettingsScreen() {
  return (
    <View style={styles.screenContainer}>
      <Text style={styles.screenTitle}>Settings</Text>
      <Text style={styles.screenSubtitle}>
        Configure your Pokédex preferences and API options.
      </Text>
    </View>
  );
}

function HelpScreen() {
  return (
    <View style={styles.screenContainer}>
      <Text style={styles.screenTitle}>Help and Support</Text>
      <Text style={styles.screenSubtitle}>
        Access Pokédex documentation and API guides.
      </Text>
    </View>
  );
}

function LogoutScreen({ navigation }) {
  return (
    <View style={styles.screenContainer}>
      <Text style={styles.screenTitle}>Logged Out</Text>
      <Text style={styles.screenSubtitle}>
        You have logged out of your session.
      </Text>
      <TouchableOpacity
        style={styles.loginButton}
        onPress={() => navigation.navigate("MainTabs")}
        activeOpacity={0.8}
      >
        <Text style={styles.loginButtonText}>Back to Home</Text>
      </TouchableOpacity>
    </View>
  );
}

function CustomDrawerContent(props) {
  return (
    <View style={styles.drawerWrapper}>
      <DrawerContentScrollView
        {...props}
        contentContainerStyle={styles.drawerScrollView}
      >
        {/* Simple Header */}
        <View style={styles.drawerHeader}>
          <Text style={styles.drawerHeaderTitle}>Pokédex</Text>
          <Text style={styles.drawerHeaderSubtitle}>PokéAPI App</Text>
        </View>

        {/* Menu Items */}
        <View style={styles.menuItemsContainer}>
          <DrawerItemList {...props} />
        </View>
      </DrawerContentScrollView>

      {/* Simple Bottom Logout */}
      <View style={styles.bottomSection}>
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={() => {
            props.navigation.closeDrawer();
            props.navigation.navigate("Logout");
          }}
          activeOpacity={0.8}
        >
          <Ionicons name="log-out-outline" size={20} color="#EF4444" />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default function DrawerNavigator() {
  return (
    <Drawer.Navigator
      initialRouteName="MainTabs"
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={({ navigation }) => ({
        headerShown: true,
        headerTintColor: "#0F172A",
        headerStyle: { backgroundColor: "#FFFFFF" },
        headerLeft: () => <DrawerHeaderButton navigation={navigation} />,
        drawerActiveTintColor: "#0F172A",
        drawerActiveBackgroundColor: "#F1F5F9",
        drawerInactiveTintColor: "#64748B",
        drawerLabelStyle: { fontSize: 14, fontWeight: "600", marginLeft: -8 },
        drawerStyle: { backgroundColor: "#FFFFFF", width: 270 },
      })}
    >
      <Drawer.Screen
        name="MainTabs"
        component={TabsNavigator}
        options={{
          title: "Home",
          headerShown: false,
          drawerIcon: ({ color, size }) => (
            <Ionicons name="home-outline" size={20} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          title: "Settings",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="settings-outline" size={20} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="Help and Support"
        component={HelpScreen}
        options={{
          title: "Help & Support",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="help-circle-outline" size={20} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="Logout"
        component={LogoutScreen}
        options={{
          title: "Logout",
          drawerItemStyle: { display: "none" },
        }}
      />
    </Drawer.Navigator>
  );
}

const styles = StyleSheet.create({
  headerButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  drawerWrapper: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  drawerScrollView: {
    paddingTop: 0,
  },
  drawerHeader: {
    paddingTop: 44,
    paddingBottom: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
    marginBottom: 8,
  },
  drawerHeaderTitle: {
    color: "#0F172A",
    fontSize: 20,
    fontWeight: "800",
  },
  drawerHeaderSubtitle: {
    color: "#64748B",
    fontSize: 12,
    marginTop: 2,
  },
  menuItemsContainer: {
    paddingHorizontal: 6,
  },
  bottomSection: {
    borderTopWidth: 1,
    borderTopColor: "#F1F5F9",
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 6,
  },
  logoutText: {
    marginLeft: 10,
    fontSize: 15,
    fontWeight: "600",
    color: "#EF4444",
  },
  screenContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
    backgroundColor: "#FFFFFF",
  },
  screenTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: "#0F172A",
    marginBottom: 8,
  },
  screenSubtitle: {
    fontSize: 14,
    color: "#64748B",
    textAlign: "center",
    lineHeight: 20,
  },
  loginButton: {
    marginTop: 18,
    backgroundColor: "#0F172A",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  loginButtonText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 14,
  },
});

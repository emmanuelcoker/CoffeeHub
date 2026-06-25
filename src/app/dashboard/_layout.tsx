import { MaterialCommunityIcons } from '@expo/vector-icons'
import { View } from 'react-native'
import { Tabs } from 'expo-router'
import { s, vs } from 'react-native-size-matters'
import { AppColors } from '@/src/styles/colors'

const TabSelectorIndicator = () => {
  return (
    <View
      style={{
        width: s(10),
        height: vs(4),
        backgroundColor: AppColors.primary,
        marginTop: vs(4),
        borderRadius: s(2)
      }}
    />
  )
}

export default function DashboardTabsLayout () {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarActiveTintColor: AppColors.primary,
        tabBarInactiveTintColor: 'gray',
        tabBarItemStyle: {
          paddingVertical: vs(10)
        }
      }}
    >
      <Tabs.Screen
        name='index'
        options={{
          tabBarIcon: ({ focused, color, size }) => (
            <View style={{ alignItems: 'center' }}>
              <MaterialCommunityIcons name='home' size={size} color={color} />

              {/* UNDERLINE INDICATOR */}
              {focused && <TabSelectorIndicator />}
            </View>
          )
        }}
      />

      <Tabs.Screen
        name='favorites'
        options={{
          tabBarIcon: ({ focused, color, size }) => (
            <View style={{ alignItems: 'center' }}>
              <MaterialCommunityIcons name='heart' size={size} color={color} />

              {focused && <TabSelectorIndicator />}
            </View>
          )
        }}
      />

      <Tabs.Screen
        name='orders'
        options={{
          tabBarIcon: ({ focused, color, size }) => (
            <View style={{ alignItems: 'center' }}>
              <MaterialCommunityIcons name='cart' size={size} color={color} />

              {focused && <TabSelectorIndicator />}
            </View>
          )
        }}
      />

      <Tabs.Screen
        name='notification'
        options={{
          tabBarIcon: ({ focused, color, size }) => (
            <View style={{ alignItems: 'center' }}>
              <MaterialCommunityIcons name='bell' size={size} color={color} />

              {focused && <TabSelectorIndicator />}
            </View>
          )
        }}
      />

      <Tabs.Screen
        name='product_detail'
        options={{
          href: null ,
          tabBarStyle: { display: 'none' }
        }}
      />

       <Tabs.Screen
        name='product_order'
        options={{
          href: null ,
          tabBarStyle: { display: 'none' }
        }}
      />
    </Tabs>
  )
}

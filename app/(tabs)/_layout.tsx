import { Tabs, useRouter } from 'expo-router'
import { Button, useTheme } from 'tamagui'
import { Home, Users, Trophy, LogOut } from '@tamagui/lucide-icons'
import { useAuth } from '../../contexts/AuthContext'

export default function TabLayout() {
  const theme = useTheme()
  const { signOut } = useAuth()
  const router = useRouter()

  const handleSignOut = async () => {
    await signOut()
    router.replace('/(auth)/login')
  }

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: theme.blue.val,
        tabBarInactiveTintColor: theme.overlay1.val,
        tabBarStyle: {
          backgroundColor: theme.background.val,
          borderTopColor: theme.surface1.val,
        },
        headerStyle: {
          backgroundColor: theme.background.val,
          borderBottomColor: theme.surface1.val,
        },
        headerTintColor: theme.color.val,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <Home color={color as any} size={24} />,
          headerRight: () => (
            <Button
              mr="$4"
              size="$3"
              bg="$red"
              color="$crust"
              icon={LogOut}
              onPress={handleSignOut}
            >
              Sign Out
            </Button>
          ),
        }}
      />
      <Tabs.Screen
        name="groups"
        options={{
          title: 'Groups',
          tabBarIcon: ({ color }) => <Users color={color as any} size={24} />,
        }}
      />
      <Tabs.Screen
        name="results"
        options={{
          title: 'Results',
          tabBarIcon: ({ color }) => <Trophy color={color as any} size={24} />,
        }}
      />
    </Tabs>
  )
}

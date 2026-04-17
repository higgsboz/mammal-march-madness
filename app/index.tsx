import { useEffect } from 'react'
import { useRouter, useSegments } from 'expo-router'
import { Spinner, YStack } from 'tamagui'
import { useAuth } from '../contexts/AuthContext'

export default function Index() {
  const { session, loading } = useAuth()
  const router = useRouter()
  const segments = useSegments()

  useEffect(() => {
    if (loading) return

    const inAuthGroup = segments[0] === '(auth)'

    if (!session && !inAuthGroup) {
      // Redirect to login if not authenticated
      router.replace('/(auth)/login')
    } else if (session && inAuthGroup) {
      // Redirect to main app if authenticated
      router.replace('/(tabs)')
    }
  }, [session, loading, segments])

  return (
    <YStack flex={1} items="center" justify="center" bg="$background">
      <Spinner size="large" color="$blue" />
    </YStack>
  )
}


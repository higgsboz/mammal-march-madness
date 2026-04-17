import { useState } from 'react'
import { useRouter } from 'expo-router'
import { Button, H2, Input, Paragraph, Spinner, YStack, XStack } from 'tamagui'
import { useAuth } from '../../contexts/AuthContext'
import { useToastController } from '@tamagui/toast'

export default function LoginScreen() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const { signIn } = useAuth()
  const router = useRouter()
  const toast = useToastController()

  const handleLogin = async () => {
    if (!email || !password) {
      toast.show('Error', {
        message: 'Please fill in all fields',
      })
      return
    }

    setLoading(true)
    const { error } = await signIn(email, password)
    setLoading(false)

    if (error) {
      toast.show('Login Failed', {
        message: error.message || 'Invalid credentials',
      })
    } else {
      toast.show('Success', {
        message: 'Welcome back!',
      })
      router.replace('/(tabs)')
    }
  }

  return (
    <YStack flex={1} items="center" justify="center" padding="$4" bg="$background" gap="$4">
      <YStack gap="$2" items="center" mb="$4">
        <H2 color="$mauve">March Mammal Madness</H2>
        <Paragraph color="$subtext1">Sign in to your account</Paragraph>
      </YStack>

      <YStack width="100%" maxWidth={400} gap="$3">
        <Input
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
          size="$4"
          bg="$surface0"
          borderColor="$surface1"
          color="$text"
          placeholderTextColor="$overlay0"
        />

        <Input
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          size="$4"
          bg="$surface0"
          borderColor="$surface1"
          color="$text"
          placeholderTextColor="$overlay0"
        />

        <Button
          size="$4"
          bg="$blue"
          color="$crust"
          onPress={handleLogin}
          disabled={loading}
          mt="$2"
        >
          {loading ? <Spinner color="$crust" /> : 'Sign In'}
        </Button>

        <XStack justify="center" gap="$2" mt="$2">
          <Paragraph color="$subtext1">Don't have an account?</Paragraph>
          <Paragraph
            color="$blue"
            onPress={() => router.push('/(auth)/signup')}
            cursor="pointer"
            textDecorationLine="underline"
          >
            Sign Up
          </Paragraph>
        </XStack>
      </YStack>
    </YStack>
  )
}


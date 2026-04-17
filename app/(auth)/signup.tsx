import { useState } from 'react'
import { useRouter } from 'expo-router'
import { Button, H2, Input, Paragraph, Spinner, YStack, XStack } from 'tamagui'
import { useAuth } from '../../contexts/AuthContext'
import { useToastController } from '@tamagui/toast'

export default function SignUpScreen() {
  const [email, setEmail] = useState('')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const { signUp } = useAuth()
  const router = useRouter()
  const toast = useToastController()

  const handleSignUp = async () => {
    if (!email || !username || !password || !confirmPassword) {
      toast.show('Error', {
        message: 'Please fill in all fields',
      })
      return
    }

    if (password !== confirmPassword) {
      toast.show('Error', {
        message: 'Passwords do not match',
      })
      return
    }

    if (password.length < 6) {
      toast.show('Error', {
        message: 'Password must be at least 6 characters',
      })
      return
    }

    setLoading(true)
    const { error } = await signUp(email, password, username)
    setLoading(false)

    if (error) {
      toast.show('Sign Up Failed', {
        message: error.message || 'Could not create account',
      })
    } else {
      toast.show('Success', {
        message: 'Account created! Please check your email to verify.',
      })
      router.replace('/(auth)/login')
    }
  }

  return (
    <YStack flex={1} items="center" justify="center" padding="$4" bg="$background" gap="$4">
      <YStack gap="$2" items="center" mb="$4">
        <H2 color="$mauve">Create Account</H2>
        <Paragraph color="$subtext1">Join the tournament!</Paragraph>
      </YStack>

      <YStack width="100%" maxWidth={400} gap="$3">
        <Input
          placeholder="Username"
          value={username}
          onChangeText={setUsername}
          autoCapitalize="none"
          size="$4"
          bg="$surface0"
          borderColor="$surface1"
          color="$text"
          placeholderTextColor="$overlay0"
        />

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

        <Input
          placeholder="Confirm Password"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry
          size="$4"
          bg="$surface0"
          borderColor="$surface1"
          color="$text"
          placeholderTextColor="$overlay0"
        />

        <Button
          size="$4"
          bg="$green"
          color="$crust"
          onPress={handleSignUp}
          disabled={loading}
          mt="$2"
        >
          {loading ? <Spinner color="$crust" /> : 'Create Account'}
        </Button>

        <XStack justify="center" gap="$2" mt="$2">
          <Paragraph color="$subtext1">Already have an account?</Paragraph>
          <Paragraph
            color="$blue"
            onPress={() => router.push('/(auth)/login')}
            cursor="pointer"
            textDecorationLine="underline"
          >
            Sign In
          </Paragraph>
        </XStack>
      </YStack>
    </YStack>
  )
}


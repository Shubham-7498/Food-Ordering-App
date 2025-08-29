import { View, Text, TextInput, Pressable, Alert } from 'react-native'
import { router } from 'expo-router'
import { useState } from 'react'
import { useAuth } from '@/context/AuthContext'

const SignIn = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const { signIn, isLoading } = useAuth()

  const handleSignIn = async () => {
    // Validate inputs
    if (!email.trim()) {
      Alert.alert('Error', 'Please enter your email')
      return
    }
    
    if (!password.trim()) {
      Alert.alert('Error', 'Please enter your password')
      return
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      Alert.alert('Error', 'Please enter a valid email address')
      return
    }
    
    try {
      await signIn(email, password)
      Alert.alert('Success', 'Successfully signed in!')
      router.replace('/(tabs)')
    } catch (error: any) {
      console.error('Sign in error:', error)
      const errorMessage = error.message || 'Failed to sign in. Please check your credentials and try again.'
      Alert.alert('Error', errorMessage)
    }
  }

  return (
    <View className="flex-1 p-6 justify-center bg-white">
      <Text className="text-3xl font-bold text-center mb-8 text-gray-800">
        Sign In
      </Text>
      
      <View className="mb-4">
        <Text className="text-gray-600 mb-2">Email</Text>
        <TextInput
          className="border border-gray-300 rounded-lg p-4 text-gray-800"
          placeholder="Enter your email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
        />
      </View>

      <View className="mb-6">
        <Text className="text-gray-600 mb-2">Password</Text>
        <TextInput
          className="border border-gray-300 rounded-lg p-4 text-gray-800"
          placeholder="Enter your password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          autoCapitalize="none"
        />
      </View>

      <Pressable
        className={`rounded-lg p-4 mb-4 ${isLoading ? 'bg-gray-400' : 'bg-blue-600'}`}
        onPress={handleSignIn}
        disabled={isLoading}
      >
        <Text className="text-white text-center font-semibold">
          {isLoading ? 'Signing In...' : 'Sign In'}
        </Text>
      </Pressable>

      <Pressable onPress={() => router.push("/sign-up")}>
        <Text className="text-blue-600 text-center">
          Don't have an account? Sign Up
        </Text>
      </Pressable>
    </View>
  )
}

export default SignIn
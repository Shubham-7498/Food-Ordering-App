import { View, Text, TextInput, Pressable, Alert } from 'react-native'
import { router } from 'expo-router'
import { useState } from 'react'
import { useAuth } from '@/context/AuthContext'

const SignUp = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const { signUp, isLoading } = useAuth()

  const handleSignUp = async () => {
    // Validate inputs
    if (!name.trim()) {
      Alert.alert('Error', 'Please enter your name')
      return
    }
    
    if (!email.trim()) {
      Alert.alert('Error', 'Please enter your email')
      return
    }
    
    if (!password.trim()) {
      Alert.alert('Error', 'Please enter your password')
      return
    }

    if (!confirmPassword.trim()) {
      Alert.alert('Error', 'Please confirm your password')
      return
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      Alert.alert('Error', 'Please enter a valid email address')
      return
    }

    // Password validation
    if (password.length < 8) {
      Alert.alert('Error', 'Password must be at least 8 characters long')
      return
    }

    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match')
      return
    }
    
    try {
      await signUp(email, password, name)
      Alert.alert('Success', 'Account created successfully!')
      router.replace('/(tabs)')
    } catch (error: any) {
      console.error('Sign up error:', error)
      const errorMessage = error.message || 'Failed to create account. Please try again.'
      Alert.alert('Error', errorMessage)
    }
  }

  return (
    <View className="flex-1 p-6 justify-center bg-white">
      <Text className="text-3xl font-bold text-center mb-8 text-gray-800">
        Sign Up
      </Text>
      
      <View className="mb-4">
        <Text className="text-gray-600 mb-2">Name</Text>
        <TextInput
          className="border border-gray-300 rounded-lg p-4 text-gray-800"
          placeholder="Enter your full name"
          value={name}
          onChangeText={setName}
          autoCapitalize="words"
        />
      </View>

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

      <View className="mb-4">
        <Text className="text-gray-600 mb-2">Password</Text>
        <TextInput
          className="border border-gray-300 rounded-lg p-4 text-gray-800"
          placeholder="Enter your password (min 8 characters)"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          autoCapitalize="none"
        />
      </View>

      <View className="mb-6">
        <Text className="text-gray-600 mb-2">Confirm Password</Text>
        <TextInput
          className="border border-gray-300 rounded-lg p-4 text-gray-800"
          placeholder="Confirm your password"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry
          autoCapitalize="none"
        />
      </View>

      <Pressable
        className={`rounded-lg p-4 mb-4 ${isLoading ? 'bg-gray-400' : 'bg-blue-600'}`}
        onPress={handleSignUp}
        disabled={isLoading}
      >
        <Text className="text-white text-center font-semibold">
          {isLoading ? 'Creating Account...' : 'Sign Up'}
        </Text>
      </Pressable>

      <Pressable onPress={() => router.push("/sign-in")}>
        <Text className="text-blue-600 text-center">
          Already have an account? Sign In
        </Text>
      </Pressable>
    </View>
  )
}

export default SignUp
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { router } from 'expo-router';

export default function LoginScreen() {

    const [email, setEmail] = useState('');

    const [password, setPassword] = useState('');

    const [showPassword, setShowPassword] = useState(false);

    const [loading, setLoading] = useState(false);

    const handleLogin = () => {

    if (!email || !password) {

        alert('Please fill all fields');

        return;

    }

    setLoading(true);

    setTimeout(() => {

        setLoading(false);

        router.replace('/chats' as any);

    }, 2000);

};

    return (

    <View style={styles.container}>

      <StatusBar
        barStyle="light-content"
      />

      {/* Back Button */}

      <TouchableOpacity style={styles.backButton}>

        <Ionicons
          name="arrow-back"
          size={24}
          color="#fff"
        />

      </TouchableOpacity>

      {/* Heading */}

      <View style={styles.headingContainer}>

        <Text style={styles.heading}>
          Hey,{'\n'}
          Welcome{'\n'}
          Back
        </Text>

      </View>

      {/* Inputs */}

      <View style={styles.inputContainer}>

        {/* Email Input */}

        <View style={styles.inputWrapper}>

          <Ionicons
            name="mail-outline"
            size={20}
            color="#777"
            style={styles.icon}
          />

          <TextInput
            placeholder="Email id"
            placeholderTextColor="#666"
            style={styles.input}

            value={email}

            onChangeText={setEmail}

            keyboardType="email-address"

            autoCapitalize="none"
        />

        </View>

        {/* Password Input */}

        <View style={styles.inputWrapper}>

          <Ionicons
            name="lock-closed-outline"
            size={20}
            color="#777"
            style={styles.icon}
          />

          <TextInput
            placeholder="Password"
            placeholderTextColor="#666"
            secureTextEntry={!showPassword}
            style={styles.input}
            value={password}
            onChangeText={setPassword}
        />

        <TouchableOpacity
            onPress={() =>
                setShowPassword(!showPassword)
            }
            >

            <Ionicons
                name={
                showPassword
                    ? 'eye-outline'
                    : 'eye-off-outline'
                }
                size={20}
                color="#777"
            />

        </TouchableOpacity>

        </View>

      </View>

      {/* Forgot Password */}

      <TouchableOpacity>

        <Text style={styles.forgotText}>
          Forgot password?
        </Text>

      </TouchableOpacity>

      {/* Login Button */}

        <TouchableOpacity
            style={[
                styles.loginButton,
                loading && {
                    opacity: 0.7,
                },
            ]}
            onPress={handleLogin}
            disabled={loading}
        >

            <Text style={styles.loginButtonText}>
                {loading ? 'Logging in...' : 'Login'}
            </Text>

        </TouchableOpacity>

      {/* Divider */}

      <Text style={styles.dividerText}>
        or continue with
      </Text>

      {/* Google Button */}

      <TouchableOpacity style={styles.googleButton}>

        <Ionicons
          name="logo-google"
          size={20}
          color="#fff"
          style={styles.googleIcon}
        />

        <Text style={styles.googleText}>
          Google
        </Text>

      </TouchableOpacity>

      {/* Sign Up */}

      <View style={styles.signupContainer}>

        <Text style={styles.signupText}>
          Don't have an account?
        </Text>

        <TouchableOpacity>

          <Text style={styles.signupHighlight}>
            {' '}Sign up
          </Text>

        </TouchableOpacity>

      </View>

    </View>

  );

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#0b0b16',
    paddingHorizontal: 24,
    paddingTop: 70,
  },

  backButton: {
    marginBottom: 40,
  },

  headingContainer: {
    marginBottom: 50,
  },

  heading: {
    color: '#fff',
    fontSize: 52,
    fontWeight: '800',
    lineHeight: 58,
  },

  inputContainer: {
    gap: 18,
  },

  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#11111d',
    borderWidth: 1,
    borderColor: '#222',
    borderRadius: 8,
    paddingHorizontal: 18,
    height: 64,
  },

  icon: {
    marginRight: 12,
  },

  input: {
    flex: 1,
    color: '#fff',
    fontSize: 16,
  },

  forgotText: {
    color: '#cfcfcf',
    textAlign: 'right',
    marginTop: 18,
    fontSize: 14,
  },

  loginButton: {
    backgroundColor: '#fff',
    height: 62,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 35,
  },

  loginButtonText: {
    color: '#000',
    fontSize: 18,
    fontWeight: '700',
  },

  dividerText: {
    color: '#7a7a7a',
    textAlign: 'center',
    marginVertical: 28,
    fontSize: 15,
  },

  googleButton: {
    height: 62,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#3a3a3a',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },

  googleIcon: {
    marginRight: 12,
  },

  googleText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },

  signupContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 35,
  },

  signupText: {
    color: '#7a7a7a',
    fontSize: 15,
  },

  signupHighlight: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
  },

});
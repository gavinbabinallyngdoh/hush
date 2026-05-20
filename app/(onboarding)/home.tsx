import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React from 'react';
import {
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';


export default function WelcomeScreen() {
  
  return (

    <LinearGradient
      colors={['#000000', '#050505', '#0a0a0a']}
      style={styles.container}
    >
      <StatusBar barStyle="light-content" />

      {/* Luxury Diagonal Streaks */}

      <LinearGradient
        colors={[
          'transparent',
          'rgba(255,255,255,0.06)',
          'transparent',
        ]}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        style={styles.streak1}
      />

      <LinearGradient
        colors={[
          'transparent',
          'rgba(255,255,255,0.05)',
          'transparent',
        ]}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        style={styles.streak2}
      />

      {/* Content */}

      <View style={styles.content}>
        <Text style={styles.title}>
          Your Journey to{'\n'}
          Answers Starts{'\n'}
          Here!
        </Text>

        <Text style={styles.subtitle}>
          Take the step towards innovation. Our AI is always
          there to help you with ideas, plans or solutions
          to any challenge.
        </Text>
      </View>

      {/* Bottom Section */}
      <View style={styles.bottomContainer}>
        
        <TouchableOpacity activeOpacity={0.8} style={styles.button} onPress={() => router.push('/onboarding')}>
          <Text style={styles.buttonText}>Get Started</Text>
        </TouchableOpacity>

        <Text style={styles.loginText}>
          Already have an account?{' '}
          <Text style={styles.loginHighlight}>Login</Text>
        </Text>
        
        </View>
    
    </LinearGradient>

  );

}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'space-between',
    paddingHorizontal: 28,
    paddingBottom: 45,
    paddingTop: 90,
  },

  streak1: {
    position: 'absolute',
    top: 40,
    left: -180,
    width: 700,
    height: 60,
    borderRadius: 100,
    opacity: 1,
    transform: [{ rotate: '28deg' }],
  },

  streak2: {
    position: 'absolute',
    top: 160,
    left: -220,
    width: 700,
    height: 60,
    borderRadius: 100,
    opacity: 1,
    transform: [{ rotate: '28deg' }],
  },

  content: {
    marginTop: 400,
  },

  title: {
    color: '#fff',
    fontSize: 48,
    fontWeight: '700',
    lineHeight: 62,
    letterSpacing: -1,
  },

  subtitle: {
    color: '#8a8a8a',
    fontSize: 18,
    lineHeight: 24,
    marginTop: 28,
    width: '92%',
    fontWeight: '400',
  },

  bottomContainer: {
    width: '100%',
    alignItems: 'center',
  },

  button: {
    width: '100%',
    height: 62,
    backgroundColor: '#fff',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 18,
    shadowColor: '#fff',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    elevation: 4,
  },

  buttonText: {
    color: '#000',
    fontSize: 16,
    fontWeight: '600',
  },

  loginText: {
    color: '#7d7d7d',
    fontSize: 18,
  },

  loginHighlight: {
    color: '#fff',
    fontWeight: '600',
  },
});
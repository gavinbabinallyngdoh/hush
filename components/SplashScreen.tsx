import React, { useEffect } from 'react';

import { router } from 'expo-router';

import {
  StyleSheet,
  Text
} from 'react-native';

import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

const SplashScreen = () => {

  const logoTranslateY = useSharedValue(-300);

  const logoOpacity = useSharedValue(0);

  const logoScale = useSharedValue(0.8);

  const textTranslateY = useSharedValue(100);

  const textOpacity = useSharedValue(0);

  const containerOpacity = useSharedValue(1);

  const containerScale = useSharedValue(1);

  useEffect(() => {

    logoTranslateY.value = withSpring(0, {
      damping: 12,
      stiffness: 100,
    });

    logoOpacity.value = withTiming(1, {
      duration: 800,
    });

    logoScale.value = withSpring(1, {
      damping: 12,
      stiffness: 100,
    });

    textTranslateY.value = withDelay(

      300,

      withSpring(0, {
        damping: 14,
        stiffness: 90,
      })

    );

    textOpacity.value = withDelay(

      300,

      withTiming(1, {
        duration: 800,
      })

    );

    setTimeout(() => {

      containerOpacity.value = withTiming(0, {
        duration: 500,
      });

      containerScale.value = withTiming(0.95, {
        duration: 500,
      });

      setTimeout(() => {

        router.replace('/home');

      }, 500);

    }, 3000);

  }, []);

  const logoAnimatedStyle = useAnimatedStyle(() => {
    return {

      opacity: logoOpacity.value,

      transform: [
        {
          translateY: logoTranslateY.value,
        },

        {
          scale: logoScale.value,
        },
      ],

    };
  });

  const textAnimatedStyle = useAnimatedStyle(() => {
    return {

      opacity: textOpacity.value,

      transform: [
        {
          translateY: textTranslateY.value,
        },
      ],

    };
  });

  const containerAnimatedStyle = useAnimatedStyle(() => {
    return {

      opacity: containerOpacity.value,

      transform: [
        {
          scale: containerScale.value,
        },
      ],

    };
  });

  return (

    <Animated.View
      style={[
        styles.container,
        containerAnimatedStyle,
      ]}
    >

      <Animated.Image
        source={require('../assets/images/hero.png')}
        style={[
          styles.logo,
          logoAnimatedStyle,
        ]}
      />

      <Animated.View
        style={textAnimatedStyle}
      >

        <Text style={styles.splashText}>
          Hush
        </Text>

        <Text style={styles.subText}>
          Private office messaging
        </Text>

      </Animated.View>

    </Animated.View>

  );

};

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#000",
    justifyContent: "center",
    alignItems: "center",
  },

  logo: {
    width: 120,
    height: 180,

    marginBottom: 20,
  },

  splashText: {
    color: "#fff",
    fontSize: 36,
    fontWeight: "800",
    textAlign: "center",
  },

  subText: {
    color: "#888",
    fontSize: 18,
    fontWeight: "600",
    marginTop: 10,
    textAlign: "center",
  }

});

export default SplashScreen;
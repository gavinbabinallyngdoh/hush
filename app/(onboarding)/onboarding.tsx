import React, { useState } from 'react';

import { router } from 'expo-router';

import {
  Dimensions,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const { width } = Dimensions.get('window');

const onboardingData = [
  {
    id: '1',

    title: 'Private Team Messaging',

    description:
      'Communicate securely with your office.\n Messages are end-to-end encrypted.',

      image: require('../../assets/images/1.png'),
  },

  {
    id: '2',

    title: 'Organized Collaboration',

    description: 'Channels and departments simplified.\n Project Management becomes easy.',

    image: require('../../assets/images/screen2.png'),
  },

  {
    id: '3',

    title: 'Fast & Reliable',

    description:
      'Instant communication without distractions.',

    image: require('../../assets/images/1.png'),
  },

];

export default function OnboardingScreen() {

  const [currentIndex, setCurrentIndex] = useState(0);

  const currentItem = onboardingData[currentIndex];

  const handleNext = () => {

    if (currentIndex < onboardingData.length - 1) {

      setCurrentIndex(currentIndex + 1);

    } else {

      router.replace('/login');

    }

  };

  return (

    <View style={styles.container}>

      <View style={styles.page}>

        <View style={styles.imageContainer}>

          <Image
            source={currentItem.image}
            style={styles.image}
            resizeMode="contain"
          />

        </View>

        <View style={styles.textContainer}>

          <Text style={styles.title}>
            {currentItem.title}
          </Text>

          <Text style={styles.description}>
            {currentItem.description}
          </Text>

        </View>

      </View>

      <View style={styles.pagination}>

        {onboardingData.map((_, index) => (

          <View
            key={index}
            style={[
              styles.dot,

              currentIndex === index &&
                styles.activeDot,
            ]}
          />

        ))}

      </View>

      <View style={styles.footer}>

        <TouchableOpacity
          onPress={() => router.replace('/login')}
        >

          <Text style={styles.skipText}>
            Skip
          </Text>

        </TouchableOpacity>

        <TouchableOpacity
          style={styles.nextButton}
          onPress={handleNext}
        >

          <Text style={styles.nextButtonText}>

            {currentIndex === onboardingData.length - 1
              ? 'Get Started'
              : 'Next'}

          </Text>

        </TouchableOpacity>

      </View>

    </View>

  );

}

const styles = StyleSheet.create({

  container: {
    flex: 1,

    backgroundColor: '#191820',
  },

  page: {
    flex: 1,

    alignItems: 'center',

    paddingHorizontal: 30,

    paddingTop: 80,
  },

  imageContainer: {
    flex: 0.55,

    justifyContent: 'center',

    alignItems: 'center',
  },

  textContainer: {
    flex: 0.45,

    width: '100%',

    alignItems: 'center',
  },

  image: {
    width: width * 1.2,

    height: width * 1.2,
  },

  title: {
    color: '#fff',

    fontSize: 38,

    fontWeight: '700',

    lineHeight: 48,

    textAlign: 'center',
  },

  description: {
    color: '#8a8a8a',

    fontSize: 18,

    marginTop: 20,

    lineHeight: 28,

    textAlign: 'center',

    width: '90%',
  },

  pagination: {
    flexDirection: 'row',

    justifyContent: 'center',

    alignItems: 'center',

    marginBottom: 40,
  },

  dot: {
    width: 10,

    height: 10,

    borderRadius: 5,

    backgroundColor: '#333',

    marginHorizontal: 6,
  },

  activeDot: {
    width: 28,

    backgroundColor: '#fff',
  },

  footer: {
    flexDirection: 'row',

    justifyContent: 'space-between',

    alignItems: 'center',

    paddingHorizontal: 30,

    marginBottom: 50,
  },

  skipText: {
    color: '#777',

    fontSize: 18,
  },

  nextButton: {
    backgroundColor: '#fff',

    paddingHorizontal: 32,

    paddingVertical: 16,

    borderRadius: 8,
  },

  nextButtonText: {
    color: '#000',

    fontSize: 16,

    fontWeight: '600',
  },

});
import React, { useEffect, useRef } from 'react';
import { View, Image, StyleSheet, Animated, Text } from 'react-native';
import * as SplashScreen from 'expo-splash-screen';
import { LinearGradient } from 'expo-linear-gradient';

SplashScreen.preventAutoHideAsync();

const SplashScreenComponent = ({ navigation }) => {
  const iconMove = useRef(new Animated.Value(0)).current;
  const iconScale = useRef(new Animated.Value(1.5)).current;
  const textOpacity = useRef(new Animated.Value(0)).current;
  const taglineOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const startAnimations = async () => {
      await new Promise(resolve => setTimeout(resolve, 1500));

      Animated.sequence([
        Animated.parallel([
          Animated.timing(iconMove, {
            toValue: -70,
            duration: 2500,
            useNativeDriver: true,
          }),
          Animated.timing(iconScale, {
            toValue: 1,
            duration: 2500,
            useNativeDriver: true,
          }),
        ]),
        Animated.parallel([
          Animated.timing(textOpacity, {
            toValue: 1,
            duration: 1500,
            useNativeDriver: true,
          }),
          Animated.timing(taglineOpacity, {
            toValue: 1,
            duration: 1500,
            delay: 500,
            useNativeDriver: true,
          }),
        ]),
      ]).start(() => {
        setTimeout(async () => {
          await SplashScreen.hideAsync();
          navigation.replace('MainApp');
        }, 2000);
      });
    };

    startAnimations();
  }, [navigation]);

  return (
    <LinearGradient
      colors={['#1a5fb4', '#92e4ff', '#3584e4']}
      style={styles.container}
    >
      <View style={styles.centeredContainer}>
        <Animated.View
          style={[
            styles.animatedContainer,
            {
              transform: [{ translateX: iconMove }, { scale: iconScale }],
            },
          ]}
        >
          <Image
            source={require('./assets/logoIcon.png')}
            style={styles.icon}
            resizeMode="contain"
          />
          <Animated.View style={[styles.textColumn, { opacity: textOpacity }]}>
            <View style={styles.appNameRow}>
              <Text style={styles.logoText}>Guardian</Text>
              <Text style={styles.logoTextBold}>SOS</Text>
            </View>
            <Animated.Text style={[styles.tagline, { opacity: taglineOpacity }]}>
              Your Safety, One Tap Away.
            </Animated.Text>
          </Animated.View>
        </Animated.View>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  centeredContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  animatedContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    width: 80,
    height: 80,
    marginRight: 10,
  },
  textColumn: {
    justifyContent: 'center',
  },
  appNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoText: {
    fontSize: 28,
    color: '#fff',
    fontWeight: '400',
  },
  logoTextBold: {
    fontSize: 28,
    color: '#fff',
    fontWeight: '700',
    marginLeft: 4,
  },
  tagline: {
    fontSize: 13,
    color: '#fff',
    fontWeight: '500',
    marginTop: 4,
  },
});

export default SplashScreenComponent;

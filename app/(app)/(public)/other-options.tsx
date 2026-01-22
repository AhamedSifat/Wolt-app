import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Colors, Fonts } from '@/constants/theme';
import { router } from 'expo-router';
import Animated, { FadeInDown } from 'react-native-reanimated';
import GoogleAuthButton from '@/components/auth/GoogleAuthButton';
import AppleAuthButton from '@/components/auth/AppleAuthButton';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import useUserStore from '@/hooks/use-userstore';

export default function OtherOptions() {
  const { setIsGuest } = useUserStore();

  const continueAsGuest = () => {
    setIsGuest(true);
  };
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.closeBtn}
        onPress={() => router.dismiss()}
      >
        <Ionicons name='close' size={24} />
      </TouchableOpacity>
      <Text style={styles.title}>Login in or create a wolt account</Text>

      <View style={styles.buttonContainer}>
        <Animated.View entering={FadeInDown.delay(100)}>
          <GoogleAuthButton />
        </Animated.View>
        <Animated.View entering={FadeInDown.delay(200)}>
          <AppleAuthButton />
        </Animated.View>
        <Animated.View entering={FadeInDown.delay(300)}>
          <TouchableOpacity style={styles.facebookButton}>
            <FontAwesome5 name='facebook' size={18} color='#000000' />
            <Text style={styles.facebookButtonText}>
              Continue with Facebook
            </Text>
          </TouchableOpacity>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(400)}>
          <TouchableOpacity
            style={styles.otherButton}
            onPress={continueAsGuest}
          >
            <Text style={styles.otherButtonText}>Continue as guest</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 14,
  },
  closeBtn: {
    borderRadius: 40,
    padding: 8,
    backgroundColor: Colors.light,
    alignSelf: 'flex-end',
  },
  title: {
    fontSize: 30,
    fontFamily: Fonts.brandBlack,
    marginVertical: 22,
  },
  buttonContainer: {
    width: '100%',
    gap: 12,
  },
  otherButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 17,
    borderRadius: 12,
    gap: 4,
  },
  otherButtonText: {
    color: Colors.secondary,
    fontSize: 18,
    fontWeight: '600',
  },
  facebookButton: {
    backgroundColor: Colors.light,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 17,
    borderRadius: 12,
    gap: 4,
  },
  facebookButtonText: {
    color: Colors.dark,
    fontSize: 18,
    fontWeight: '600',
  },
});

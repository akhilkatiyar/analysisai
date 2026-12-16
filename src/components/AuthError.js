import React, {useEffect, useRef} from 'react';
import {Animated, Text, TouchableOpacity, View} from 'react-native';
import {Ionicons} from '@expo/vector-icons';

import styles from './AuthError.styles';

export default function AuthError({error, onDismiss}) {
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    opacity.setValue(0);
    if (error) {
      Animated.timing(opacity, {toValue: 1, duration: 180, useNativeDriver: true}).start();
    }
  }, [error, opacity]);

  if (!error) return null;

  return (
    <Animated.View
      accessible
      accessibilityRole="alert"
      accessibilityLiveRegion="polite"
      style={[styles.container, {opacity}]}>
      <Ionicons name="alert-circle-outline" size={21} color="#DC2626" />
      <View style={styles.copy}>
        <Text style={styles.title}>{error.title}</Text>
        <Text style={styles.message}>{error.message}</Text>
      </View>
      {onDismiss ? (
        <TouchableOpacity accessibilityLabel="Dismiss error" hitSlop={10} onPress={onDismiss} style={styles.dismiss}>
          <Ionicons name="close" size={18} color="#B91C1C" />
        </TouchableOpacity>
      ) : null}
    </Animated.View>
  );
}

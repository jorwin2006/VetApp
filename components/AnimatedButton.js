// components/AnimatedButton.js
import React, { useRef } from 'react';
import { TouchableOpacity, Animated, Text } from 'react-native';

const AnimatedButton = ({ 
  title, 
  onPress, 
  style, 
  textStyle, 
  disabled = false 
}) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 3,
      tension: 40,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
      <TouchableOpacity
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={onPress}
        disabled={disabled}
        style={[
          {
            backgroundColor: disabled ? '#CCCCCC' : '#4CAF50',
            padding: 15,
            borderRadius: 10,
            alignItems: 'center',
            justifyContent: 'center',
            elevation: 3,
          },
          style
        ]}
        activeOpacity={0.8}
      >
        <Text style={[
          {
            color: 'white',
            fontWeight: 'bold',
            fontSize: 16,
          },
          textStyle
        ]}>
          {title}
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
};

export default AnimatedButton;
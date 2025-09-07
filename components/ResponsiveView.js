import React from 'react';
import { View, useWindowDimensions, StyleSheet } from 'react-native';

const ResponsiveView = ({ children, style }) => {
  const { width, height } = useWindowDimensions();

  // Definimos breakpoints para diferentes tamaños de pantalla
  const isSmallScreen = width < 375;  // iPhone SE y similares
  const isMediumScreen = width >= 375 && width < 414; // iPhone standard
  const isLargeScreen = width >= 414; // Pantallas grandes

  const responsiveStyles = StyleSheet.create({
    container: {
      padding: isSmallScreen ? 12 : isMediumScreen ? 16 : 20,
      marginHorizontal: isSmallScreen ? 8 : isMediumScreen ? 12 : 16,
    }
  });

  return (
    <View style={[responsiveStyles.container, style]}>
      {children}
    </View>
  );
};

export default ResponsiveView;
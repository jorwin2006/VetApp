// styles/GlobalStyles.js
import { StyleSheet } from 'react-native';

export const GlobalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginBottom: 16,
  },
  card: {
    elevation: 4,
    borderRadius: 12,
    marginBottom: 16,
  },
  buttonPrimary: {
    backgroundColor: '#4CAF50',
    borderRadius: 8,
    paddingVertical: 10,
  },
  buttonSecondary: {
    backgroundColor: '#2196F3',
    borderRadius: 8,
    paddingVertical: 10,
  },
  emergencyButton: {
    backgroundColor: '#F44336',
    borderRadius: 8,
    paddingVertical: 12,
  }
});

export const Colors = {
  primary: '#4CAF50',
  secondary: '#2196F3',
  accent: '#FF9800',
  emergency: '#F44336',
  text: '#333333',
  background: '#f8f9fa'
};
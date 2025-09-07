import React from 'react';
import { View, ScrollView, TouchableOpacity, Text, Linking, useWindowDimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const HomeScreen = () => {
  const navigation = useNavigation();
  const { width } = useWindowDimensions();

  const menuItems = [
    {
      title: 'Agendar Cita 🗓️',
      description: 'Programa una cita para tu mascota',
      icon: '📅',
      screen: 'Citas',
      color: '#4CAF50'
    },
    {
      title: 'Mis Mascotas 🐶🐱',
      description: 'Gestiona el perfil de tus mascotas',
      icon: '🐾',
      screen: 'MisMascotas',
      color: '#2196F3'
    },
    {
      title: 'Servicios 🏥',
      description: 'Conoce nuestros servicios veterinarios',
      icon: '🏥',
      screen: 'Servicios',
      color: '#FF9800'
    },
    {
      title: 'Emergencia 🚑',
      description: 'Atención de emergencia 24/7',
      icon: '🚑',
      screen: 'Emergencia',
      color: '#F44336'
    },
    {
      title: 'Contacto 📞',
      description: 'Ubicación y información de contacto',
      icon: '📞',
      screen: 'Contacto',
      color: '#9C27B0'
    }
  ];

  const callEmergency = () => {
    Linking.openURL('tel:+1234567890');
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header con logo */}
      <View style={styles.header}>
        <Text style={[
          styles.headerTitle,
          width < 375 ? styles.headerTitleSmall : styles.headerTitleLarge
        ]}>
          VetCare 🐾
        </Text>
        <Text style={styles.headerSubtitle}>
          Cuidando a tus mejores amigos con amor y profesionalismo
        </Text>
      </View>

      {/* Banner de bienvenida */}
      <View style={[
        styles.welcomeCard,
        width < 375 ? styles.welcomeCardSmall : styles.welcomeCardLarge
      ]}>
        <Text style={styles.welcomeTitle}>¡Bienvenido a VetCare!</Text>
        <Text style={styles.welcomeText}>
          Ofrecemos los mejores servicios veterinarios para mantener 
          a tus mascotas saludables y felices. Contamos con equipo 
          de última generación y profesionales certificados.
        </Text>
        <TouchableOpacity 
          style={styles.servicesButton}
          onPress={() => navigation.navigate('Servicios')}
        >
          <Text style={styles.servicesButtonText}>Conocer Servicios</Text>
        </TouchableOpacity>
      </View>

      {/* Menú de navegación */}
      <View style={styles.menuContainer}>
        <Text style={[
          styles.menuTitle,
          width < 375 ? styles.menuTitleSmall : styles.menuTitleLarge
        ]}>
          ¿Qué necesitas hoy?
        </Text>
        
        {menuItems.map((item, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => navigation.navigate(item.screen)}
            style={[
              styles.menuItem,
              { borderLeftColor: item.color }
            ]}
            activeOpacity={0.7}
          >
            <Text style={[styles.menuIcon, { color: item.color }]}>
              {item.icon}
            </Text>
            <View style={styles.menuTextContainer}>
              <Text style={[styles.menuItemTitle, { color: item.color }]}>
                {item.title}
              </Text>
              <Text style={styles.menuItemDescription}>
                {item.description}
              </Text>
            </View>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Información de emergencia */}
      <View style={styles.emergencyContainer}>
        <View style={[
          styles.emergencyCard,
          width < 375 ? styles.emergencyCardSmall : styles.emergencyCardLarge
        ]}>
          <Text style={styles.emergencyTitle}>🚑 Emergencias 24/7</Text>
          <Text style={styles.emergencyText}>
            ¿Tu mascota necesita atención inmediata? Llámanos ahora:
          </Text>
          <Text style={styles.emergencyPhone}>📞 (593) 969780449</Text>
          <TouchableOpacity 
            style={styles.emergencyButton}
            onPress={callEmergency}
          >
            <Text style={styles.emergencyButtonText}>Llamar Emergencia</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

// ESTILOS RESPONSIVE
const styles = {
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    padding: '6%',
    backgroundColor: '#4CAF50',
    alignItems: 'center',
  },
  headerTitle: {
    color: 'white',
    fontWeight: 'bold',
    marginBottom: '2%',
    textAlign: 'center',
  },
  headerTitleSmall: {
    fontSize: 22,
  },
  headerTitleLarge: {
    fontSize: 28,
  },
  headerSubtitle: {
    color: 'white',
    textAlign: 'center',
    fontSize: 14,
    lineHeight: 20,
  },
  welcomeCard: {
    backgroundColor: 'white',
    margin: '4%',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    alignItems: 'center',
  },
  welcomeCardSmall: {
    padding: '5%',
  },
  welcomeCardLarge: {
    padding: '6%',
  },
  welcomeTitle: {
    color: '#4CAF50',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: '3%',
    textAlign: 'center',
  },
  welcomeText: {
    textAlign: 'center',
    marginBottom: '5%',
    color: '#666',
    lineHeight: 20,
    fontSize: 14,
  },
  servicesButton: {
    backgroundColor: '#FF9800',
    padding: '3%',
    borderRadius: 8,
    minWidth: '50%',
    alignItems: 'center',
  },
  servicesButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
  menuContainer: {
    padding: '4%',
  },
  menuTitle: {
    color: '#333',
    fontWeight: 'bold',
    marginBottom: '4%',
    textAlign: 'center',
  },
  menuTitleSmall: {
    fontSize: 18,
  },
  menuTitleLarge: {
    fontSize: 20,
  },
  menuItem: {
    backgroundColor: 'white',
    flexDirection: 'row',
    alignItems: 'center',
    padding: '4%',
    borderRadius: 8,
    marginBottom: '3%',
    borderLeftWidth: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  menuIcon: {
    fontSize: 28,
    marginRight: '4%',
  },
  menuTextContainer: {
    flex: 1,
  },
  menuItemTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: '1%',
  },
  menuItemDescription: {
    color: '#666',
    fontSize: 13,
  },
  menuArrow: {
    fontSize: 24,
    color: '#999',
    fontWeight: 'bold',
  },
  emergencyContainer: {
    padding: '4%',
    paddingBottom: '8%',
  },
  emergencyCard: {
    backgroundColor: '#FFF3E0',
    borderColor: '#FF9800',
    borderWidth: 1,
    borderRadius: 12,
    alignItems: 'center',
  },
  emergencyCardSmall: {
    padding: '5%',
  },
  emergencyCardLarge: {
    padding: '6%',
  },
  emergencyTitle: {
    color: '#E65100',
    fontWeight: 'bold',
    marginBottom: '3%',
    fontSize: 18,
    textAlign: 'center',
  },
  emergencyText: {
    textAlign: 'center',
    marginBottom: '3%',
    color: '#666',
    fontSize: 14,
  },
  emergencyPhone: {
    color: '#E65100',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: '4%',
    textAlign: 'center',
  },
  emergencyButton: {
    backgroundColor: '#F44336',
    padding: '3%',
    borderRadius: 8,
    minWidth: '60%',
    alignItems: 'center',
  },
  emergencyButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  }
};

export default HomeScreen;
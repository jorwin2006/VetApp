import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert, TextInput, useWindowDimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const ServicesScreen = () => {
  const navigation = useNavigation();
  const { width } = useWindowDimensions();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');

  // Lista básica de servicios
  const services = [
    {
      id: 1,
      icon: '🩺',
      title: 'Consulta General',
      description: 'Revisiones de salud completas para tu mascota',
      price: '$25',
      category: 'Consultas',
    },
    {
      id: 2,
      icon: '💉',
      title: 'Vacunación',
      description: 'Esquema completo de vacunas para todas las edades',
      price: '$15-40',
      category: 'Prevención',
    },
    {
      id: 3,
      icon: '✂️',
      title: 'Estética Canina',
      description: 'Baño, corte de pelo y cuidado de uñas',
      price: '$20-50',
      category: 'Belleza',
    },
    {
      id: 4,
      icon: '🚑',
      title: 'Urgencias 24/7',
      description: 'Atención inmediata para emergencias veterinarias',
      price: '$60+',
      category: 'Emergencia',
    }
  ];

  const categories = ['Todos', 'Consultas', 'Prevención', 'Belleza', 'Emergencia'];

  // Filtrar servicios
  const filteredServices = services.filter(service => {
    const matchesSearch = service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          service.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'Todos' || service.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  // Función para agendar servicio
  const handleServicePress = (service) => {
    Alert.alert(
      `Agendar ${service.title}`,
      `¿Deseas agendar una cita para ${service.title}?\n\nPrecio: ${service.price}`,
      [
        {
          text: 'Cancelar',
          style: 'cancel'
        },
        {
          text: 'Agendar',
          onPress: () => navigation.navigate('Citas', { 
            service: service.title,
            price: service.price
          })
        }
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      {/* Título */}
      <Text style={[
        styles.title,
        width < 375 ? styles.titleSmall : styles.titleLarge
      ]}>
        🏥 Nuestros Servicios
      </Text>

      {/* Barra de búsqueda NATIVA */}
      <View style={styles.searchContainer}>
        <TextInput
          placeholder="Buscar servicios..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          style={styles.searchInput}
        />
      </View>

      {/* Categorías */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.categoriesScroll}
      >
        <View style={styles.categoriesContainer}>
          {categories.map((category) => (
            <TouchableOpacity
              key={category}
              onPress={() => setSelectedCategory(category)}
              style={[
                styles.categoryButton,
                selectedCategory === category && styles.categoryButtonSelected
              ]}
            >
              <Text style={[
                styles.categoryText,
                selectedCategory === category && styles.categoryTextSelected
              ]}>
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Contador de resultados */}
      <Text style={styles.resultsText}>
        {filteredServices.length} servicio{filteredServices.length !== 1 ? 's' : ''} encontrado{filteredServices.length !== 1 ? 's' : ''}
      </Text>

      {/* Lista de servicios */}
      {filteredServices.map((service) => (
        <TouchableOpacity 
          key={service.id}
          onPress={() => handleServicePress(service)}
          style={[
            styles.serviceCard,
            width < 375 ? styles.serviceCardSmall : styles.serviceCardLarge
          ]}
        >
          <Text style={styles.serviceIcon}>{service.icon}</Text>
          <Text style={styles.serviceTitle}>{service.title}</Text>
          <Text style={styles.serviceDescription}>{service.description}</Text>
          <Text style={styles.servicePrice}>Precio: {service.price}</Text>
        </TouchableOpacity>
      ))}

      {/* Botón de emergencia */}
      <TouchableOpacity 
        onPress={() => navigation.navigate('Emergencia')}
        style={[
          styles.emergencyCard,
          width < 375 ? styles.emergencyCardSmall : styles.emergencyCardLarge
        ]}
      >
        <Text style={styles.emergencyTitle}>🚑 ¿Emergencia?</Text>
        <Text style={styles.emergencyButton}>Urgencias 24/7 - Click aquí</Text>
      </TouchableOpacity>

      {/* Mensaje si no hay resultados */}
      {filteredServices.length === 0 && (
        <View style={[
          styles.noResultsContainer,
          width < 375 ? styles.noResultsSmall : styles.noResultsLarge
        ]}>
          <Text style={styles.noResultsTitle}>🐾 No se encontraron servicios</Text>
          <TouchableOpacity 
            onPress={() => {
              setSearchQuery('');
              setSelectedCategory('Todos');
            }}
            style={styles.showAllButton}
          >
            <Text style={styles.showAllText}>Mostrar todos los servicios</Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
};

// ESTILOS RESPONSIVE
const styles = {
  container: {
    padding: '4%',
    backgroundColor: '#f8f9fa',
    flex: 1,
  },
  title: {
    color: '#4CAF50',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: '5%',
  },
  titleSmall: {
    fontSize: 20,
  },
  titleLarge: {
    fontSize: 24,
  },
  searchContainer: {
    backgroundColor: 'white',
    borderRadius: 8,
    marginBottom: '4%',
    borderWidth: 1,
    borderColor: '#ddd',
    paddingHorizontal: '3%',
  },
  searchInput: {
    fontSize: 16,
    height: 45,
    width: '100%',
  },
  categoriesScroll: {
    marginBottom: '4%',
  },
  categoriesContainer: {
    flexDirection: 'row',
    gap: '3%',
    paddingVertical: '1%',
  },
  categoryButton: {
    backgroundColor: 'white',
    paddingHorizontal: '4%',
    paddingVertical: '2.5%',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#4CAF50',
    minWidth: '23%',
    alignItems: 'center',
  },
  categoryButtonSelected: {
    backgroundColor: '#4CAF50',
  },
  categoryText: {
    color: '#4CAF50',
    fontWeight: '500',
    fontSize: 13,
  },
  categoryTextSelected: {
    color: 'white',
  },
  resultsText: {
    color: '#666',
    marginBottom: '4%',
    fontSize: 14,
  },
  serviceCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    marginBottom: '3%',
    borderWidth: 1,
    borderColor: '#eee',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  serviceCardSmall: {
    padding: '4%',
  },
  serviceCardLarge: {
    padding: '5%',
  },
  serviceIcon: {
    fontSize: 30,
    marginBottom: '2%',
    textAlign: 'center',
  },
  serviceTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: '2%',
    textAlign: 'center',
  },
  serviceDescription: {
    color: '#666',
    marginBottom: '3%',
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 18,
  },
  servicePrice: {
    color: '#4CAF50',
    fontWeight: 'bold',
    fontSize: 15,
    textAlign: 'center',
  },
  emergencyCard: {
    backgroundColor: '#FFF3E0',
    borderRadius: 12,
    marginTop: '5%',
    borderLeftWidth: 4,
    borderLeftColor: '#FF9800',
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
    fontSize: 16,
    textAlign: 'center',
  },
  emergencyButton: {
    backgroundColor: '#F44336',
    color: 'white',
    padding: '3%',
    borderRadius: 8,
    fontWeight: 'bold',
    fontSize: 14,
    textAlign: 'center',
  },
  noResultsContainer: {
    alignItems: 'center',
  },
  noResultsSmall: {
    padding: '8%',
  },
  noResultsLarge: {
    padding: '10%',
  },
  noResultsTitle: {
    color: '#666',
    fontSize: 16,
    marginBottom: '4%',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  showAllButton: {
    backgroundColor: '#4CAF50',
    padding: '3%',
    borderRadius: 8,
  },
  showAllText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  }
};

export default ServicesScreen;
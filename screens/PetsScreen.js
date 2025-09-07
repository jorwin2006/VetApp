import React, { useState, useEffect } from 'react';
import { View, ScrollView, Alert, Text, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, ActivityIndicator } from 'react-native';
import { supabase } from '../lib/supabase';

const PetsScreen = () => {
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newPet, setNewPet] = useState({
    name: '',
    type: 'Perro',
    breed: '',
    age: '',
    ageUnit: 'años',
    color: ''
  });
  const [editingPet, setEditingPet] = useState(null);

  useEffect(() => {
    fetchPets();
  }, []);

  const fetchPets = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('pets')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        throw error;
      }

      setPets(data || []);
    } catch (error) {
      Alert.alert('Error', 'No se pudieron cargar las mascotas');
      console.error('Error fetching pets:', error);
    } finally {
      setLoading(false);
    }
  };

  const addPet = async () => {
    if (!newPet.name || !newPet.breed || !newPet.age) {
      Alert.alert('Error', 'Por favor completa todos los campos obligatorios');
      return;
    }

    try {
      // Si tienes autenticación, descomenta la línea siguiente
      // const user = await supabase.auth.getUser();
      
      const { data, error } = await supabase
        .from('pets')
        .insert([
          { 
            name: newPet.name,
            type: newPet.type,
            breed: newPet.breed,
            age: newPet.age,
            age_unit: newPet.ageUnit,
            color: newPet.color,
            // user_id: user.data.user.id // Descomenta si usas autenticación
          }
        ])
        .select();

      if (error) {
        throw error;
      }

      if (data && data.length > 0) {
        setPets([data[0], ...pets]);
        setNewPet({ name: '', type: 'Perro', breed: '', age: '', ageUnit: 'años', color: '' });
        Alert.alert('¡Éxito!', 'Mascota agregada correctamente 🐾');
      }
    } catch (error) {
      Alert.alert('Error', 'No se pudo agregar la mascota');
      console.error('Error adding pet:', error);
    }
  };

  const editPet = (pet) => {
    setEditingPet(pet);
    setNewPet({
      name: pet.name,
      type: pet.type,
      breed: pet.breed,
      age: pet.age,
      ageUnit: pet.age_unit || 'años',
      color: pet.color || ''
    });
  };

  const updatePet = async () => {
    if (!newPet.name || !newPet.breed || !newPet.age) {
      Alert.alert('Error', 'Por favor completa todos los campos');
      return;
    }

    try {
      const { error } = await supabase
        .from('pets')
        .update({
          name: newPet.name,
          type: newPet.type,
          breed: newPet.breed,
          age: newPet.age,
          age_unit: newPet.ageUnit,
          color: newPet.color
        })
        .eq('id', editingPet.id);

      if (error) {
        throw error;
      }

      const updatedPets = pets.map(pet => 
        pet.id === editingPet.id ? { 
          ...pet, 
          name: newPet.name,
          type: newPet.type,
          breed: newPet.breed,
          age: newPet.age,
          age_unit: newPet.ageUnit,
          color: newPet.color
        } : pet
      );

      setPets(updatedPets);
      setNewPet({ name: '', type: 'Perro', breed: '', age: '', ageUnit: 'años', color: '' });
      setEditingPet(null);
      Alert.alert('¡Éxito!', 'Mascota actualizada correctamente 🎉');
    } catch (error) {
      Alert.alert('Error', 'No se pudo actualizar la mascota');
      console.error('Error updating pet:', error);
    }
  };

  const deletePet = async (petId) => {
    Alert.alert(
      'Eliminar Mascota',
      '¿Estás seguro de que quieres eliminar esta mascota?',
      [
        {
          text: 'Cancelar',
          style: 'cancel'
        },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: async () => {
            try {
              const { error } = await supabase
                .from('pets')
                .delete()
                .eq('id', petId);

              if (error) {
                throw error;
              }

              const filteredPets = pets.filter(pet => pet.id !== petId);
              setPets(filteredPets);
              Alert.alert('Eliminada', 'Mascota eliminada correctamente');
            } catch (error) {
              Alert.alert('Error', 'No se pudo eliminar la mascota');
              console.error('Error deleting pet:', error);
            }
          }
        }
      ]
    );
  };

  const cancelEdit = () => {
    setNewPet({ name: '', type: 'Perro', breed: '', age: '', ageUnit: 'años', color: '' });
    setEditingPet(null);
  };

  const PetCard = ({ pet, onEdit, onDelete }) => (
    <View style={styles.petCard}>
      <View style={styles.petHeader}>
        <Text style={styles.petName}>{pet.name}</Text>
        <View style={[styles.petTypeBadge, {backgroundColor: pet.type === 'Perro' ? '#E3F2FD' : '#FCE4EC'}]}>
          <Text style={[styles.petTypeText, {color: pet.type === 'Perro' ? '#1976D2' : '#C2185B'}]}>
            {pet.type === 'Perro' ? '🐶 Perro' : '🐱 Gato'}
          </Text>
        </View>
      </View>
      
      <View style={styles.petDetailsContainer}>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Raza:</Text>
          <Text style={styles.detailValue}>{pet.breed}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Edad:</Text>
          <Text style={styles.detailValue}>{pet.age} {pet.age_unit || 'años'}</Text>
        </View>
        {pet.color && (
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Color:</Text>
            <Text style={styles.detailValue}>{pet.color}</Text>
          </View>
        )}
      </View>
      
      <View style={styles.petActions}>
        <TouchableOpacity 
          onPress={onEdit} 
          style={[styles.button, styles.editButton]}
          activeOpacity={0.7}
        >
          <Text style={styles.buttonText}>✏️ Editar</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          onPress={onDelete} 
          style={[styles.button, styles.deleteButton]}
          activeOpacity={0.7}
        >
          <Text style={styles.buttonText}>🗑️ Eliminar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#4CAF50" />
        <Text style={styles.loadingText}>Cargando mascotas...</Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView>
        <Text style={styles.title}>🐾 Mis Mascotas</Text>

        <View style={styles.formCard}>
          <Text style={styles.formTitle}>
            {editingPet ? '✏️ Editar Mascota' : '➕ Agregar Nueva Mascota'}
          </Text>
          
          <TextInput
            placeholder="Nombre de la mascota *"
            value={newPet.name}
            onChangeText={(text) => setNewPet({...newPet, name: text})}
            style={styles.input}
          />

          <View style={styles.row}>
            <TextInput
              placeholder="Raza *"
              value={newPet.breed}
              onChangeText={(text) => setNewPet({...newPet, breed: text})}
              style={[styles.input, styles.halfInput]}
            />
            <View style={[styles.input, styles.halfInput, styles.ageContainer]}>
              <TextInput
                placeholder="Edad *"
                value={newPet.age}
                onChangeText={(text) => setNewPet({...newPet, age: text})}
                keyboardType="numeric"
                style={styles.ageInput}
              />
              <TouchableOpacity 
                onPress={() => setNewPet({...newPet, ageUnit: newPet.ageUnit === 'años' ? 'meses' : 'años'})}
                style={styles.ageUnitButton}
              >
                <Text style={styles.ageUnitText}>{newPet.ageUnit}</Text>
              </TouchableOpacity>
            </View>
          </View>

          <TextInput
            placeholder="Color (opcional)"
            value={newPet.color}
            onChangeText={(text) => setNewPet({...newPet, color: text})}
            style={styles.input}
          />

          <View style={styles.typeSelector}>
            <Text style={styles.typeLabel}>Tipo de mascota:</Text>
            <TouchableOpacity 
              onPress={() => setNewPet({...newPet, type: newPet.type === 'Perro' ? 'Gato' : 'Perro'})}
              style={[styles.typeButton, {backgroundColor: newPet.type === 'Perro' ? '#E3F2FD' : '#FCE4EC'}]}
            >
              <Text style={[styles.typeText, {color: newPet.type === 'Perro' ? '#1976D2' : '#C2185B'}]}>
                {newPet.type === 'Perro' ? '🐶 Perro' : '🐱 Gato'}
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.formButtons}>
            {editingPet ? (
              <>
                <TouchableOpacity 
                  onPress={cancelEdit} 
                  style={[styles.button, styles.cancelButton]}
                  activeOpacity={0.7}
                >
                  <Text style={styles.buttonText}>Cancelar</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  onPress={updatePet} 
                  style={[styles.button, styles.saveButton]}
                  activeOpacity={0.7}
                >
                  <Text style={styles.buttonText}>Actualizar</Text>
                </TouchableOpacity>
              </>
            ) : (
              <TouchableOpacity 
                onPress={addPet} 
                style={[styles.button, styles.addButton]}
                activeOpacity={0.7}
              >
                <Text style={styles.buttonText}>Agregar Mascota</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        {pets.length > 0 ? (
          <>
            <Text style={styles.subtitle}>📋 Tus Mascotas ({pets.length})</Text>
            
            {pets.map((pet) => (
              <PetCard
                key={pet.id}
                pet={pet}
                onEdit={() => editPet(pet)}
                onDelete={() => deletePet(pet.id)}
              />
            ))}
          </>
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>🐾</Text>
            <Text style={styles.emptyTitle}>No tienes mascotas registradas</Text>
            <Text style={styles.emptyText}>
              Agrega tu primera mascota usando el formulario de arriba
            </Text>
          </View>
        )}

        {pets.length > 0 && (
          <View style={styles.infoCard}>
            <Text style={styles.infoTitle}>💡 Consejo</Text>
            <Text style={styles.infoText}>
              Mantén actualizada la información de tus mascotas para brindarles la mejor atención veterinaria
            </Text>
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = {
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa'
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f9fa'
  },
  loadingText: {
    marginTop: 10,
    color: '#666',
    fontSize: 16
  },
  title: {
    color: '#4CAF50',
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 20
  },
  formCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    marginHorizontal: 16,
    marginBottom: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  formTitle: {
    fontSize: 18,
    color: '#4CAF50',
    marginBottom: 15,
    fontWeight: 'bold'
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    fontSize: 16
  },
  halfInput: {
    flex: 1
  },
  row: {
    flexDirection: 'row',
    gap: 10
  },
  ageContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 0,
    paddingRight: 8
  },
  ageInput: {
    flex: 1,
    padding: 12,
    fontSize: 16
  },
  ageUnitButton: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    backgroundColor: '#f0f0f0',
    borderRadius: 4
  },
  ageUnitText: {
    fontSize: 14,
    color: '#666'
  },
  typeSelector: {
    alignItems: 'center',
    marginBottom: 15
  },
  typeLabel: {
    color: '#666',
    marginBottom: 8,
    fontSize: 14
  },
  typeButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20
  },
  typeText: {
    fontWeight: 'bold',
    fontSize: 16
  },
  formButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10
  },
  button: {
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    flex: 1
  },
  addButton: {
    backgroundColor: '#4CAF50'
  },
  saveButton: {
    backgroundColor: '#4CAF50'
  },
  cancelButton: {
    backgroundColor: '#9e9e9e'
  },
  editButton: {
    backgroundColor: '#2196F3'
  },
  deleteButton: {
    backgroundColor: '#F44336'
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold'
  },
  subtitle: {
    color: '#333',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    marginHorizontal: 16
  },
  petCard: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    marginHorizontal: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  petHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12
  },
  petName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  petTypeBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12
  },
  petTypeText: {
    fontWeight: 'bold',
    fontSize: 12
  },
  petDetailsContainer: {
    marginBottom: 12
  },
  detailRow: {
    flexDirection: 'row',
    marginBottom: 6
  },
  detailLabel: {
    fontWeight: 'bold',
    color: '#666',
    width: 60,
    marginRight: 8
  },
  detailValue: {
    color: '#333',
    flex: 1
  },
  petActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10
  },
  emptyState: {
    alignItems: 'center',
    padding: 40,
    backgroundColor: 'white',
    borderRadius: 12,
    marginHorizontal: 16
  },
  emptyIcon: {
    fontSize: 40,
    marginBottom: 10
  },
  emptyTitle: {
    color: '#666',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
    textAlign: 'center'
  },
  emptyText: {
    color: '#999',
    textAlign: 'center'
  },
  infoCard: {
    backgroundColor: '#E8F5E9',
    padding: 20,
    borderRadius: 12,
    margin: 16
  },
  infoTitle: {
    color: '#4CAF50',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 5
  },
  infoText: {
    color: '#666',
    textAlign: 'center'
  }
};

export default PetsScreen;
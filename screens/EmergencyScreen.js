import React, { useState } from 'react';
import { View, ScrollView, Linking, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Card, Title, Paragraph, Button, TextInput } from 'react-native-paper';

const EmergencyScreen = () => {
  const [emergencyInfo, setEmergencyInfo] = useState({
    petName: '',
    symptoms: '',
    emergencyType: ''
  });

  const callEmergency = () => {
    Linking.openURL('tel:+1234567890');
  };

  const sendEmergencyMessage = () => {
    if (!emergencyInfo.petName || !emergencyInfo.symptoms) {
      Alert.alert('Error', 'Por favor completa la información de emergencia');
      return;
    }

    const message = `EMERGENCIA VETERINARIA\n\nMascota: ${emergencyInfo.petName}\nSíntomas: ${emergencyInfo.symptoms}\nTipo: ${emergencyInfo.emergencyType || 'No especificado'}`;
    
    Linking.openURL(`https://wa.me/1234567890?text=${encodeURIComponent(message)}`);
    Alert.alert('Mensaje enviado', 'Nuestro equipo se contactará contigo inmediatamente');
  };

  return (
    <ScrollView style={{ padding: 16 }}>
      <Card style={{ backgroundColor: '#FFEBEE', borderColor: '#F44336', borderWidth: 2 }}>
        <Card.Content style={{ alignItems: 'center' }}>
          <Title style={{ color: '#F44336', fontSize: 24, marginBottom: 10 }}>
            🚑 EMERGENCIA VETERINARIA
          </Title>
          <Paragraph style={{ textAlign: 'center', marginBottom: 15, fontSize: 16 }}>
            Servicio de emergencia 24/7 para tu mascota
          </Paragraph>
          
          <Button 
            mode="contained" 
            onPress={callEmergency}
            style={{ 
              backgroundColor: '#F44336', 
              paddingHorizontal: 30,
              marginBottom: 10
            }}
          >
            📞 LLAMAR AHORA: (593) 969780449
          </Button>
        </Card.Content>
      </Card>

      {/* Formulario de emergencia */}
      <Card style={{ marginTop: 20 }}>
        <Card.Content>
          <Title style={{ color: '#F44336', marginBottom: 15 }}>
            Información de Emergencia
          </Title>

          <TextInput
            label="Nombre de la mascota"
            value={emergencyInfo.petName}
            onChangeText={(text) => setEmergencyInfo({...emergencyInfo, petName: text})}
            style={{ marginBottom: 15 }}
            mode="outlined"
          />

          <TextInput
            label="Síntomas o situación"
            value={emergencyInfo.symptoms}
            onChangeText={(text) => setEmergencyInfo({...emergencyInfo, symptoms: text})}
            multiline
            numberOfLines={3}
            style={{ marginBottom: 15 }}
            mode="outlined"
          />

          <TextInput
            label="Tipo de emergencia"
            value={emergencyInfo.emergencyType}
            onChangeText={(text) => setEmergencyInfo({...emergencyInfo, emergencyType: text})}
            style={{ marginBottom: 20 }}
            mode="outlined"
          />

          <Button 
            mode="contained" 
            onPress={sendEmergencyMessage}
            style={{ backgroundColor: '#F44336' }}
          >
            📱 Enviar Mensaje de Emergencia
          </Button>

          <Paragraph style={{ marginTop: 15, color: '#666', textAlign: 'center' }}>
            Nuestro equipo veterinario se contactará contigo en menos de 5 minutos
          </Paragraph>
        </Card.Content>
      </Card>

      {/* Información importante */}
      <Card style={{ marginTop: 20, backgroundColor: '#FFF3E0' }}>
        <Card.Content>
          <Title style={{ color: '#E65100' }}>⚠️ ¿Qué hacer en emergencias?</Title>
          <Paragraph>• Mantén la calma</Paragraph>
          <Paragraph>• No des medicamentos sin consultar</Paragraph>
          <Paragraph>• Mantén a tu mascota tranquila</Paragraph>
          <Paragraph>• Prepárate para dirigirte a la clínica</Paragraph>
        </Card.Content>
      </Card>
    </ScrollView>
  );
};

export default EmergencyScreen;
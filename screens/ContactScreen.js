import React, { useState } from 'react';
import { View, ScrollView, Linking, Alert } from 'react-native';
import { Card, Title, Paragraph, Button, TextInput, List } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
const ContactScreen = () => {
  const [contactInfo, setContactInfo] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const sendMessage = () => {
    if (!contactInfo.name || !contactInfo.email || !contactInfo.message) {
      Alert.alert('Error', 'Por favor completa todos los campos obligatorios');
      return;
    }

    Alert.alert('Mensaje enviado', 'Te contactaremos dentro de 24 horas');
    setContactInfo({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <ScrollView style={{ padding: 16 }}>
      {/* Información de contacto */}
      <Card style={{ marginBottom: 20 }}>
        <Card.Content>
          <Title style={{ color: '#4CAF50', marginBottom: 15 }}>
            📍 Información de Contacto
          </Title>

          <List.Item
            title="Dirección"
            description="Av. Galapagos #23, Santo Domingo"
            left={props => <List.Icon {...props} icon="map-marker" color="#4CAF50" />}
          />
          <List.Item
            title="Teléfono"
            description="(593) 969 978 0449"
            left={props => <List.Icon {...props} icon="phone" color="#2196F3" />}
            onPress={() => Linking.openURL('tel:+1234567890')}
          />
          <List.Item
            title="Email"
            description="info@vetcare.com"
            left={props => <List.Icon {...props} icon="email" color="#FF9800" />}
            onPress={() => Linking.openURL('mailto:info@vetcare.com')}
          />
          <List.Item
            title="WhatsApp"
            description="+593 096 978 0449"
            left={props => <List.Icon {...props} icon="whatsapp" color="#25D366" />}
            onPress={() => Linking.openURL('https://wa.me/1234567890')}
          />
        </Card.Content>
      </Card>

      {/* Horarios de atención */}
      <Card style={{ marginBottom: 20 }}>
        <Card.Content>
          <Title style={{ color: '#4CAF50', marginBottom: 15 }}>
            🕒 Horarios de Atención
          </Title>
          <Paragraph>Lunes a Viernes: 8:00 AM - 8:00 PM</Paragraph>
          <Paragraph>Sábados: 9:00 AM - 5:00 PM</Paragraph>
          <Paragraph>Domingos: Solo emergencias</Paragraph>
          <Paragraph style={{ color: '#F44336', fontWeight: 'bold' }}>
            Emergencias: 24/7
          </Paragraph>
        </Card.Content>
      </Card>

      {/* Formulario de contacto */}
      <Card>
        <Card.Content>
          <Title style={{ color: '#4CAF50', marginBottom: 15 }}>
            📧 Envíanos un Mensaje
          </Title>

          <TextInput
            label="Nombre completo "
            value={contactInfo.name}
            onChangeText={(text) => setContactInfo({...contactInfo, name: text})}
            style={{ marginBottom: 15 }}
            mode="outlined"
          />

          <TextInput
            label="Email "
            value={contactInfo.email}
            onChangeText={(text) => setContactInfo({...contactInfo, email: text})}
            keyboardType="email-address"
            style={{ marginBottom: 15 }}
            mode="outlined"
          />

          <TextInput
            label="Teléfono"
            value={contactInfo.phone}
            onChangeText={(text) => setContactInfo({...contactInfo, phone: text})}
            keyboardType="phone-pad"
            style={{ marginBottom: 15 }}
            mode="outlined"
          />

          <TextInput
            label="Mensaje "
            value={contactInfo.message}
            onChangeText={(text) => setContactInfo({...contactInfo, message: text})}
            multiline
            numberOfLines={4}
            style={{ marginBottom: 20 }}
            mode="outlined"
          />

          <Button 
            mode="contained" 
            onPress={sendMessage}
            style={{ backgroundColor: '#4CAF50' }}
          >
            Enviar Mensaje
          </Button>
        </Card.Content>
      </Card>

      {/* Mapa y ubicación */}
      <Card style={{ marginTop: 20 }}>
        <Card.Content>
          <Title style={{ color: '#4CAF50', marginBottom: 15 }}>
            🗺️ ¿Cómo llegar?
          </Title>
          <Paragraph style={{ marginBottom: 15 }}>
            Estamos ubicados en el centro de la ciudad, con fácil acceso y amplio estacionamiento.
          </Paragraph>
          <Button 
            mode="outlined" 
            onPress={() => Linking.openURL('https://maps.google.com/?q=Av.+Principal+123,+Ciudad')}
            style={{ borderColor: '#4CAF50' }}
          >
            Abrir en Google Maps
          </Button>
        </Card.Content>
      </Card>
    </ScrollView>
  );
};

export default ContactScreen;
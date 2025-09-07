import React, { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { View, ScrollView, Alert } from 'react-native';
import { Card, Title, TextInput, Button, RadioButton, Paragraph } from 'react-native-paper';

const AppointmentsScreen = () => {
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [petType, setPetType] = useState('dog');
  const [service, setService] = useState('consultation');

  const handleSchedule = () => {
    if (!date || !time) {
      Alert.alert('Error', 'Por favor completa todos los campos');
      return;
    }

    Alert.alert('¡Cita agendada!', `Cita para ${date} a las ${time} para ${petType}`);
  };

  return (
    <ScrollView style={{ padding: 16 }}>
      <Card>
        <Card.Content>
          <Title style={{ color: '#4CAF50', marginBottom: 20 }}>
            🗓️ Agendar Cita
          </Title>

          <TextInput
            label="Fecha de la cita"
            value={date}
            onChangeText={setDate}
            placeholder="DD/MM/AAAA"
            style={{ marginBottom: 16 }}
            mode="outlined"
          />

          <TextInput
            label="Hora"
            value={time}
            onChangeText={setTime}
            placeholder="HH:MM"
            style={{ marginBottom: 16 }}
            mode="outlined"
          />

          <Title style={{ fontSize: 16, marginBottom: 10 }}>Tipo de Mascota:</Title>
          <RadioButton.Group onValueChange={setPetType} value={petType}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-around', marginBottom: 20 }}>
              <RadioButton.Item label="🐶 Perro" value="dog" />
              <RadioButton.Item label="🐱 Gato" value="cat" />
              <RadioButton.Item label="🐦 Otro" value="other" />
            </View>
          </RadioButton.Group>

          <Title style={{ fontSize: 16, marginBottom: 10 }}>Servicio:</Title>
          <RadioButton.Group onValueChange={setService} value={service}>
            <RadioButton.Item label="Consulta general" value="consultation" />
            <RadioButton.Item label="Vacunación" value="vaccination" />
            <RadioButton.Item label="Estética" value="grooming" />
            <RadioButton.Item label="Urgencia" value="emergency" />
          </RadioButton.Group>

          <Button 
            mode="contained" 
            onPress={handleSchedule}
            style={{ backgroundColor: '#4CAF50', marginTop: 20 }}
          >
            Agendar Cita
          </Button>
        </Card.Content>
      </Card>
    </ScrollView>
  );
};

export default AppointmentsScreen;
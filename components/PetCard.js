// components/PetCard.js
import React, { useRef } from 'react';
import { View, Animated } from 'react-native';
import { Card, Title, Paragraph, IconButton } from 'react-native-paper';

const PetCard = ({ pet, onPress, onEdit }) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.97,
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
      <Card 
        style={{ 
          marginBottom: 15, 
          elevation: 3,
          borderLeftWidth: 4,
          borderLeftColor: pet.type === 'Perro' ? '#2196F3' : '#FF9800'
        }}
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
      >
        <Card.Content>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
              <IconButton
                icon={pet.type === 'Perro' ? 'dog' : 'cat'}
                size={30}
                color={pet.type === 'Perro' ? '#2196F3' : '#FF9800'}
                style={{ margin: 0, marginRight: 10 }}
              />
              <View style={{ flex: 1 }}>
                <Title style={{ color: '#333', fontSize: 18 }}>
                  {pet.name}
                </Title>
                <Paragraph style={{ color: '#666' }}>
                  {pet.breed} • {pet.age}
                </Paragraph>
              </View>
            </View>
            
            <IconButton
              icon="pencil"
              size={20}
              color="#4CAF50"
              onPress={onEdit}
            />
          </View>

          {pet.color && (
            <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 5 }}>
              <IconButton
                icon="palette"
                size={16}
                color="#9C27B0"
                style={{ margin: 0, marginRight: 5 }}
              />
              <Paragraph style={{ color: '#666', fontSize: 14 }}>
                Color: {pet.color}
              </Paragraph>
            </View>
          )}
        </Card.Content>
      </Card>
    </Animated.View>
  );
};

export default PetCard;
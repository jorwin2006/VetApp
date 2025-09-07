// components/ServiceCard.js
import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

const ServiceCard = ({ service, onPress }) => {
  return (
    <TouchableOpacity onPress={onPress} style={styles.card}>
      <Text style={styles.icon}>{service.icon}</Text>
      <View style={styles.content}>
        <Text style={styles.title}>{service.title}</Text>
        <Text style={styles.description}>{service.description}</Text>
        <View style={styles.details}>
          <Text style={styles.price}>{service.price}</Text>
          <Text style={styles.duration}>{service.duration}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = {
  card: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 3,
    flexDirection: 'row',
    alignItems: 'center'
  },
  icon: {
    fontSize: 30,
    marginRight: 15
  },
  content: {
    flex: 1
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333'
  },
  description: {
    color: '#666',
    marginVertical: 5
  },
  details: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  price: {
    color: '#4CAF50',
    fontWeight: 'bold'
  },
  duration: {
    color: '#999'
  }
};

export default ServiceCard;
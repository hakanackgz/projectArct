import React from 'react';
import { Text, TouchableOpacity } from 'react-native';
import { buttonStyles } from '../../styles/buttonStyle';

interface Props {
  title?: string;
}

// Uygulama genelinde tekrar kullanılan buton component'i
const Button: React.FC<Props> = ({ title = 'Güncelle' }) => {
  return (
    <TouchableOpacity style={buttonStyles.container}>
      <Text style={buttonStyles.title}> {title} </Text>
    </TouchableOpacity>
  );
};

export default Button;

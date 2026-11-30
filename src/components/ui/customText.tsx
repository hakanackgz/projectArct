import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface Props {
  text: string | number;
}

const CustomText: React.FC<Props> = ({ text }) => (
  <View style={styles.container}>
    <Text style={styles.text}>{text}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: { fontSize: 50, fontWeight: '800' },
});

export default CustomText;

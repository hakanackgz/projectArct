import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface Props {
  data: string | number;
}

const Info: React.FC<Props> = ({ data }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{data}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: { fontSize: 30 },
});

export default Info;

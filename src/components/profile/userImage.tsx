import React, { useState } from 'react';
import { View, StyleSheet, Image } from 'react-native';

const UserImage: React.FC = () => {
  const [userImage] = useState(
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cmFuZG9tJTIwcGVvcGxlfGVufDB8fDB8fHww',
  );
  return (
    <View style={styles.container}>
      <Image style={styles.image} source={{ uri: userImage }} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: 100,
  },
});

export default UserImage;

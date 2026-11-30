import React, { useEffect } from 'react';
import { Text, StyleSheet, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScreenProps } from '../../router/types';

const MessageDetail: React.FC<ScreenProps<'Message Detail'>> = ({ route }) => {
  const item = route.params.item;

  useEffect(() => {
    // Mount: ekran açıldığında
    console.log('Detail mount işlemi gerçekleşti');

    // Unmount: ekrandan çıkılırken return içindeki fonksiyon çalışır
    return () => {
      console.log('detail unmount işlemi gerçekleşti');
      Alert.alert('Sayfadan çıkmak üzeresiniz bunu yapmak istediğinize eminmisiniz ?');
    };
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.text}>{item.message}</Text>
      <Text style={styles.text}>{item.read ? 'Okundu' : 'Okunmadı'}</Text>
      <Text style={styles.text}>{item.id}</Text>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  text: { fontSize: 30 },
});

export default MessageDetail;

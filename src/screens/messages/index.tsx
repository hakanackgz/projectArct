import React, { useEffect, useState } from 'react';
import {
  Text,
  StyleSheet,
  Button,
  FlatList,
  View,
  TextInput,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MessageItem from '../../components/messages/messageItem';
import AppColors from '../../theme/colors';
import { HOME, PROFILE, REFLEXGAME } from '../../utils/routes';
import { Message } from '../../models/message';
import { ScreenProps } from '../../router/types';

const Messages: React.FC<ScreenProps<'Messages'>> = ({ navigation }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState('');
  const [count, setCount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  // Sunucudan mesaj çekiyormuş gibi 1 saniye bekletiyoruz
  const getMessages = () => {
    setIsLoading(true);
    const values: Message[] = [
      { id: 112312, message: 'Mesaj 1', read: false },
      { id: 32234234, message: 'Mesaj 2', read: false },
      { id: 432423423, message: 'Mesaj 3', read: false },
    ];
    setTimeout(() => {
      setMessages(values);
      setIsLoading(false);
    }, 1000);
  };

  // first: Mount -> ekran ilk açıldığında bir kez çalışır
  useEffect(() => {
    getMessages();
    console.log('Mesaj listesi Mount işlemi gerçekleşti');
  }, []);

  // update -> messages her değiştiğinde okunmamış mesaj sayısı yeniden hesaplanır
  useEffect(() => {
    setCount(messages.filter(item => !item.read).length);
  }, [messages]);

  const setReadMessage = (message: Message) => {
    setMessages(prev =>
      prev.map(item => (item.id === message.id ? { ...item, read: true } : item)),
    );
  };

  const addNewMessage = () => {
    if (text) {
      const message: Message = {
        id: Date.now(),
        message: text,
        read: false,
      };
      setMessages(prev => [...prev, message]);
      setText('');
    } else {
      Alert.alert('Mesajınız boş');
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <View style={{ flex: 1 }}>
        <Button title="Reflex Game" onPress={() => navigation.navigate(REFLEXGAME)} />
        <View style={styles.navRow}>
          <View style={{ flex: 1 }}>
            <Button title="Home" onPress={() => navigation.navigate(HOME)} />
          </View>
          <View style={{ flex: 1 }}>
            <Button title="Profile" onPress={() => navigation.navigate(PROFILE)} />
          </View>
        </View>
        {isLoading ? (
          <View style={styles.loading}>
            <ActivityIndicator size={'large'} color={AppColors.BLACK} />
            <Text>Yükleniyor ... </Text>
          </View>
        ) : (
          <FlatList
            ListHeaderComponent={
              <View style={styles.inputRow}>
                <TextInput
                  onChangeText={value => setText(value)}
                  value={text}
                  placeholder="Lütfen mesajınızı ekleyiniz"
                  style={styles.input}
                />
                <Button
                  onPress={() => addNewMessage()}
                  color={AppColors.PRIMARY}
                  title="Ekle"
                />
              </View>
            }
            ListEmptyComponent={<Text>Henüz bir mesajınız yok</Text>}
            data={messages}
            keyExtractor={item => String(item.id)}
            renderItem={({ item }) => (
              <MessageItem message={item} onRead={() => setReadMessage(item)} />
            )}
          />
        )}
        <View style={styles.counter}>
          <Text style={styles.counterText}>Okunmamış Mesaj Sayısı: {count}</Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.WHITE,
  },
  navRow: { flexDirection: 'row', gap: 5, marginTop: 5 },
  loading: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
  },
  inputRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  input: {
    backgroundColor: AppColors.GRAY,
    padding: 10,
    margin: 5,
    borderRadius: 10,
    paddingVertical: 15,
    flex: 1,
  },
  counter: {
    backgroundColor: AppColors.GRAY,
    width: 220,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 0.2,
    borderRadius: 100,
    position: 'absolute',
    bottom: 10,
    right: 10,
  },
  counterText: { fontSize: 14, fontWeight: '500' },
});

export default Messages;

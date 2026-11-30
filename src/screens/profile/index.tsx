import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Button,
  TouchableOpacity,
  TextInput,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import UserImage from '../../components/profile/userImage';
import Info from '../../components/profile/info';

const Profile: React.FC = () => {
  // useState ile farklı tipte state örnekleri: string, number, object, array
  const [name, setName] = useState('');
  const [surname, setSurname] = useState('Üstek');
  const [age, setAge] = useState(24);
  const [color, setColors] = useState('red');
  const [user, setUser] = useState({
    name: 'Mehmet',
    surname: 'Beyaz',
    age: 27,
  });
  const [list, setList] = useState(['Kedi', 'Kopek', 'Koyun']);

  const chageUser = () => {
    // nesne state'inde sadece bir alanı güncellemek için önceki değeri kopyalarız
    setUser(prev => ({
      ...prev,
      name: 'Ahmet',
    }));
  };
  const changeName = () => {
    setName('Mehmet');
  };
  const changeSurname = () => {
    setSurname('Beyaz');
    // state güncellemesi asenkrondur, burada hâlâ eski değer yazdırılır
    console.log(surname);
  };
  const changeColor = () => {
    setColors(color === 'red' ? 'blue' : 'red');
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.content}>
        <UserImage />
        <Info data={name} />
        <Info data={surname} />
        <Info data={age} />
        <TextInput
          onChangeText={text => setName(text)}
          value={name}
          placeholder="İsiminizi girin"
          style={styles.input}
        />
        <Button onPress={() => changeName()} title="İsim Değiştir" />
        <Button onPress={() => changeSurname()} title="Soyisim Değiştir" />
        <Button onPress={() => setAge(30)} title="Yaş Değiştir" />

        <TouchableOpacity
          onPress={() => changeColor()}
          style={[styles.colorButton, { backgroundColor: color }]}
        >
          <Text style={styles.colorButtonText}>Renk Değiştir</Text>
        </TouchableOpacity>
        <Text>
          {user.name} {user.surname} {user.age}
        </Text>
        <Button onPress={() => chageUser()} title="Kullanıcı Değiştir" />
        {list.map((item, index) => (
          <View key={`${item}-${index}`} style={styles.listItem}>
            <Text>{item}</Text>
            {/* sadece tıklanan elemanı siler */}
            <TouchableOpacity
              onPress={() => setList(prev => prev.filter((_, i) => i !== index))}
            >
              <Text style={{ color: 'red' }}>Sil</Text>
            </TouchableOpacity>
          </View>
        ))}
        <Button
          onPress={() => setList(prev => [...prev, 'Balık'])}
          title="Eleman Ekle"
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    alignItems: 'center',
    paddingVertical: 10,
    gap: 4,
  },
  input: {
    width: 300,
    height: 50,
    backgroundColor: '#cccc',
    padding: 5,
    paddingHorizontal: 15,
  },
  colorButton: {
    width: 300,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  colorButtonText: {
    fontSize: 18,
    color: 'white',
    fontWeight: 'bold',
  },
  listItem: {
    width: 300,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 5,
    padding: 5,
    backgroundColor: '#cccc',
  },
});

export default Profile;

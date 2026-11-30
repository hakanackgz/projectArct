import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import AppColors from '../../theme/colors';
import { MESSAGEDETAIL } from '../../utils/routes';
import { Message } from '../../models/message';
import { RootStackParamList } from '../../router/types';

interface Props {
  message: Message;
  onRead: () => void;
}

const MessageItem: React.FC<Props> = ({ message, onRead }) => {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  return (
    <Pressable
      onPress={() => navigation.navigate(MESSAGEDETAIL, { item: message })}
      style={[
        styles.container,
        { backgroundColor: message.read ? AppColors.WHITE : AppColors.GRAY },
      ]}
    >
      <View>
        <Text style={{ fontSize: 20, color: AppColors.BLACK }}>
          {message.message}
        </Text>
        <Text style={{ fontSize: 20, color: AppColors.PRIMARY }}>
          {message.id}
        </Text>
      </View>
      <TouchableOpacity onPress={onRead}>
        <Text style={{ color: AppColors.PRIMARY }}>Okundu</Text>
      </TouchableOpacity>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'space-between',
    margin: 5,
    padding: 10,
    flexDirection: 'row',
    borderWidth: 0.2,
    borderColor: AppColors.BLACK,
    borderRadius: 5,
  },
});

export default MessageItem;

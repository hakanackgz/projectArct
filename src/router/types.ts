import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Message } from '../models/message';

// Her ekranın alacağı parametreler
export type RootStackParamList = {
  Messages: undefined;
  'Reflex Game': undefined;
  'Message Detail': { item: Message };
  Profile: undefined;
  Home: undefined;
};

export type ScreenProps<T extends keyof RootStackParamList> =
  NativeStackScreenProps<RootStackParamList, T>;

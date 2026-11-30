import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Home from '../screens/home';
import Profile from '../screens/profile';
import Messages from '../screens/messages';
import MessageDetail from '../screens/messages/messageDetail';
import ReflexGame from '../screens/reflexGame';
import { PROFILE, HOME, MESSAGES, MESSAGEDETAIL, REFLEXGAME } from '../utils/routes';
import AppColors from '../theme/colors';
import { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

const RootNavigator: React.FC = () => (
  <Stack.Navigator>
    <Stack.Screen name={MESSAGES} component={Messages} />
    <Stack.Screen
      options={{
        headerStyle: {
          backgroundColor: '#0c2b51',
        },
        headerTintColor: AppColors.WHITE,
      }}
      name={REFLEXGAME}
      component={ReflexGame}
    />
    <Stack.Screen name={MESSAGEDETAIL} component={MessageDetail} />
    <Stack.Screen name={PROFILE} component={Profile} />
    <Stack.Screen name={HOME} component={Home} />
  </Stack.Navigator>
);

export default RootNavigator;

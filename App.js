import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import ListScreen from './ListScreen';
import PlayerScreen from './PlayerScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen 
          name="List" 
          component={ListScreen} 
          options={{ title: 'Videos' }}
        />
        <Stack.Screen 
          name="Player" 
          component={PlayerScreen}
          options={{ title: 'Video Player' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
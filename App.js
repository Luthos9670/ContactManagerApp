import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ContactProvider } from './src/utils/ContactContext';

import ContactListScreen from './src/screens/ContactList/ContactListScreen';
import AddContactScreen from './src/screens/AddContact/AddContactScreen';
import ContactDetailsScreen from './src/screens/ContactDetails/ContactDetailsScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <ContactProvider>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen name="ContactList" component={ContactListScreen} options={{ title: 'Contacts' }} />
          <Stack.Screen name="AddContact" component={AddContactScreen} options={{ title: 'Add / Edit' }} />
          <Stack.Screen name="ContactDetails" component={ContactDetailsScreen} options={{ title: 'Details' }} />
        </Stack.Navigator>
      </NavigationContainer>
    </ContactProvider>
  );
}

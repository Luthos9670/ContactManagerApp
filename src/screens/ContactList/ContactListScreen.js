import React, { useMemo, useState } from 'react';
import { View, Text, FlatList, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { GlobalStyles, Spacing, Colors, Fonts } from '../../styles/globalStyles';
import { useContacts } from '../../utils/ContactContext';
import ContactListItem from '../../components/common/ContactListItem';
import { searchContacts } from '../../data/contactsData';

export default function ContactListScreen({ navigation }) {
  const { contacts, loading, toggleFavorite } = useContacts();
  const [query, setQuery] = useState('');

  const data = useMemo(() => searchContacts(contacts, query), [contacts, query]);

  return (
    <View style={GlobalStyles.container}>
      <View style={styles.searchBar}>
        <Icon name="search" size={20} color={Colors.text.secondary} />
        <TextInput
          placeholder="Search contacts"
          value={query}
          onChangeText={setQuery}
          style={styles.searchInput}
          accessibilityLabel="Search contacts"
        />
      </View>

      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        refreshing={loading}
        renderItem={({ item }) => (
          <ContactListItem
            contact={item}
            onPress={() => navigation.navigate('ContactDetails', { id: item.id })}
            onFavoritePress={() => toggleFavorite(item.id)}
            onCallPress={() => {}}
            onMessagePress={() => {}}
          />
        )}
      />

      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('AddContact')}
        accessibilityRole="button"
        accessibilityLabel="Add contact"
      >
        <Icon name="add" size={28} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: Spacing.md,
    paddingHorizontal: Spacing.md,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
    height: 48,
  },
  searchInput: { marginLeft: 8, flex: 1, fontSize: Fonts.medium },
  fab: {
    position: 'absolute',
    right: Spacing.lg,
    bottom: Spacing.lg,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
  },
});

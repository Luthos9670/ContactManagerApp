import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useContacts } from '../../utils/ContactContext';
import { GlobalStyles, Spacing, Fonts, Colors } from '../../styles/globalStyles';

export default function ContactDetailsScreen({ route }) {
  const { id } = route.params;
  const { contacts } = useContacts();
  const c = contacts.find((x) => x.id === id);

  if (!c) return <View style={[GlobalStyles.container, styles.pad]}><Text>Contact not found.</Text></View>;

  return (
    <View style={[GlobalStyles.container, styles.pad]}>
      <Text style={styles.name}>{c.firstName} {c.lastName}</Text>
      <Text style={styles.meta}>{c.company}</Text>
      <Text style={styles.meta}>{c.email}</Text>
      <Text style={styles.meta}>{c.phone}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pad: { padding: Spacing.md },
  name: { fontSize: Fonts.xlarge, color: Colors.text.primary, fontWeight: '700', marginBottom: Spacing.sm },
  meta: { marginTop: 4, color: Colors.text.secondary },
});

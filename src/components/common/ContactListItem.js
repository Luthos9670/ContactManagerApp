import React, { memo } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Colors, Fonts, Spacing } from '../../styles/globalStyles';
import { formatContactName } from '../../data/contactsData';

const { width } = Dimensions.get('window');

const ContactListItem = memo(({ contact, onPress, onFavoritePress, onCallPress, onMessagePress }) => {
  const fullName = formatContactName(contact);
  const initials = `${contact.firstName?.[0] ?? ''}${contact.lastName?.[0] ?? ''}`.toUpperCase();

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => onPress?.(contact)}
      accessible
      accessibilityRole="button"
      accessibilityLabel={`Contact ${fullName}, ${contact.company ?? ''}`}
      accessibilityHint="Tap to view contact details"
    >
      <View style={styles.avatarContainer}>
        {contact.avatar ? (
          <Image
            source={{ uri: contact.avatar }}
            style={styles.avatar}
            accessible
            accessibilityRole="image"
            accessibilityLabel={`${fullName} profile picture`}
          />
        ) : (
          <View style={[styles.avatar, styles.avatarPlaceholder]}>
            <Text style={styles.avatarText}>{initials}</Text>
          </View>
        )}

        {contact.favorite && (
          <View style={styles.favoriteIndicator}>
            <Icon name="star" size={12} color={Colors.secondary} />
          </View>
        )}
      </View>

      <View style={styles.infoContainer}>
        <Text style={styles.name}>{fullName}</Text>
        <Text style={styles.meta}>{contact.company}</Text>
        <Text style={styles.meta}>{contact.phone}</Text>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity onPress={() => onFavoritePress?.(contact)} accessibilityLabel="Toggle favorite">
          <Icon name={contact.favorite ? 'star' : 'star-border'} size={24} color={Colors.secondary} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => onCallPress?.(contact)} accessibilityLabel="Call contact" style={{ marginLeft: 12 }}>
          <Icon name="phone" size={24} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => onMessagePress?.(contact)} accessibilityLabel="Message contact" style={{ marginLeft: 12 }}>
          <Icon name="message" size={24} />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
});

const AVATAR = 56;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: Spacing.md,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    backgroundColor: '#fff',
  },
  avatarContainer: { marginRight: Spacing.md },
  avatar: { width: AVATAR, height: AVATAR, borderRadius: AVATAR / 2 },
  avatarPlaceholder: { backgroundColor: Colors.background, alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontSize: Fonts.large, color: Colors.text.primary, fontWeight: 'bold' },
  favoriteIndicator: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 2,
    elevation: 1,
  },
  infoContainer: { flex: 1 },
  name: { fontSize: Fonts.large, color: Colors.text.primary, fontWeight: '600' },
  meta: { color: Colors.text.secondary, marginTop: 2 },
  actions: { flexDirection: 'row', alignItems: 'center', marginLeft: Spacing.sm },
});

export default ContactListItem;

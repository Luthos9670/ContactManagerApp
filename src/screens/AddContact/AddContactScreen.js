import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { GlobalStyles, Spacing, Colors } from '../../styles/globalStyles';
import CustomInput from '../../components/common/CustomInput';
import { useContacts } from '../../utils/ContactContext';
import { validateContact } from '../../data/contactsData';
import { TouchableOpacity, Text } from 'react-native';

export default function AddContactScreen({ navigation, route }) {
  const editing = route?.params?.contact || null;
  const [form, setForm] = useState(
    editing || { firstName: '', lastName: '', email: '', phone: '', company: '', avatar: '', favorite: false }
  );
  const [errors, setErrors] = useState({});
  const { addContact, updateContact } = useContacts();

  const updateField = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const onSubmit = async () => {
    const e = validateContact(form);
    setErrors(e);
    if (Object.keys(e).length) return;

    if (editing?.id) await updateContact(editing.id, form);
    else await addContact(form);

    navigation.goBack();
  };

  return (
    <View style={[GlobalStyles.container, styles.pad]}>
      <CustomInput label="First name" value={form.firstName} onChangeText={(v) => updateField('firstName', v)} error={errors.firstName} leftIcon="person" />
      <CustomInput label="Last name" value={form.lastName} onChangeText={(v) => updateField('lastName', v)} error={errors.lastName} leftIcon="person" />
      <CustomInput label="Email" value={form.email} onChangeText={(v) => updateField('email', v)} error={errors.email} leftIcon="email" keyboardType="email-address" />
      <CustomInput label="Phone" value={form.phone} onChangeText={(v) => updateField('phone', v)} error={errors.phone} leftIcon="phone" keyboardType="phone-pad" />
      <CustomInput label="Company" value={form.company} onChangeText={(v) => updateField('company', v)} leftIcon="business" />

      <TouchableOpacity style={styles.btn} onPress={onSubmit} accessibilityRole="button" accessibilityLabel="Save contact">
        <Text style={styles.btnText}>Save</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  pad: { padding: Spacing.md },
  btn: {
    marginTop: Spacing.lg,
    backgroundColor: Colors.primary,
    padding: Spacing.md,
    borderRadius: 10,
    alignItems: 'center',
  },
  btnText: { color: 'white', fontWeight: 'bold' },
});

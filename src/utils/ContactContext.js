import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { sampleContacts } from '../data/contactsData';

const ContactContext = createContext(null);
const STORAGE_KEY = 'contacts';

export const ContactProvider = ({ children }) => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);

  const saveContacts = async (list) => {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  };

  const loadContacts = useCallback(async () => {
    setLoading(true);
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      if (raw) setContacts(JSON.parse(raw));
      else {
        setContacts(sampleContacts);
        await saveContacts(sampleContacts);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadContacts();
  }, [loadContacts]);

  const addContact = async (contact) => {
    const id = Date.now().toString();
    const list = [{ ...contact, id }, ...contacts];
    setContacts(list);
    await saveContacts(list);
  };

  const updateContact = async (id, patch) => {
    const list = contacts.map((c) => (c.id === id ? { ...c, ...patch } : c));
    setContacts(list);
    await saveContacts(list);
  };

  const deleteContact = async (id) => {
    const list = contacts.filter((c) => c.id !== id);
    setContacts(list);
    await saveContacts(list);
  };

  const toggleFavorite = async (id) => {
    const list = contacts.map((c) => (c.id === id ? { ...c, favorite: !c.favorite } : c));
    setContacts(list);
    await saveContacts(list);
  };

  const value = {
    contacts,
    loading,
    addContact,
    updateContact,
    deleteContact,
    toggleFavorite,
    refreshContacts: loadContacts,
  };

  return <ContactContext.Provider value={value}>{children}</ContactContext.Provider>;
};

export const useContacts = () => useContext(ContactContext);

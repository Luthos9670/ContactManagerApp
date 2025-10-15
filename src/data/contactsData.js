export const sampleContacts = [
  {
    id: '1',
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    phone: '+1-555-123-4567',
    company: 'Tech Corp',
    avatar: 'https://randomuser.me/api/portraits/men/1.jpg',
    favorite: true,
  },
  {
    id: '2',
    firstName: 'Jane',
    lastName: 'Smith',
    email: 'jane.smith@example.com',
    phone: '+1-555-987-6543',
    company: 'Design Studio',
    avatar: 'https://randomuser.me/api/portraits/women/2.jpg',
    favorite: false,
  },
];

export const formatContactName = (c) =>
  [c?.firstName, c?.lastName].filter(Boolean).join(' ').trim();

export const searchContacts = (contacts, term) => {
  const t = term.trim().toLowerCase();
  if (!t) return contacts;
  return contacts.filter((c) => {
    const hay = [
      formatContactName(c),
      c?.email ?? '',
      c?.phone ?? '',
      c?.company ?? '',
    ]
      .join(' ')
      .toLowerCase();
    return hay.includes(t);
  });
};

export const validateContact = (c) => {
  const errors = {};
  if (!c.firstName?.trim()) errors.firstName = 'First name is required';
  if (!c.lastName?.trim()) errors.lastName = 'Last name is required';
  if (!c.email?.trim()) errors.email = 'Email is required';
  // super bare minimum email check:
  if (c.email && !/^\S+@\S+\.\S+$/.test(c.email)) errors.email = 'Invalid email';
  if (!c.phone?.trim()) errors.phone = 'Phone is required';
  return errors;
};

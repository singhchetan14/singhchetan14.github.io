export const site = {
  name: 'Rotaract Club of Bharatpur',
  shortName: 'Rotaract Bharatpur',
  motto: 'Fellowship Through Service',
  // Emblem inside the opening doorway. Set to false to show plain light instead.
  heroEmblem: true as boolean,
  established: '25 November 2004',
  district: 'Rotaract District 3292',
  location: 'Bharatpur, Chitwan, Nepal',
  rotaryYear: 'RY 2026–27',
  description:
    'Rotaract Club of Bharatpur is a youth-led service organization in Bharatpur, Chitwan, Nepal, building leadership, fellowship and community impact.',
} as const;

export const nav = [
  { label: 'About', href: '#about' },
  { label: 'Activities', href: '#activities' },
  { label: 'Leadership', href: '#leadership' },
  { label: 'Contact', href: '#contact' },
] as const;

export const contact = {
  email: 'bharatpur@3292.org',
  phones: ['9865368567', '9845959676'],
  countryCode: '+977',
  // Unverified: leave undefined until club confirms. Format: '977XXXXXXXXXX'
  whatsapp: undefined as string | undefined,
  socials: [
    { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/share/1LHfuX3cvH/?mibextid=wwXIfr' },
    { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/rotaractclubofbharatpur?evlk=Z2lwdTYzM3M1YW5' },
    { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/company/rotaractclubofbharatpur/' },
  ],
} as const;

export const meeting = {
  venue: 'Diyalo Foodland',
  city: 'Bharatpur',
  schedule: 'Every 2nd and 4th Saturday of the English calendar',
  // Drives the "next meeting" date and calendar. Keep in step with schedule and time.
  weeks: [2, 4],
  start: '08:30',
  time: '8:30 AM',
  location: 'Bharatpur, Chitwan, Nepal',
  // Add only after venue is verified.
  mapUrl: undefined as string | undefined,
} as const;

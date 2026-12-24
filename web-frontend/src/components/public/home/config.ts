export const site = {
  name: 'IntellixBot',
  tagline: 'Tasks, attendance, and client work in one place.',
  origin: 'https://dash.intellix.bot',
  registration: true,
  affiliate: false,
  logo: '/brand/intellixbot-logo.png',
  primary: '#4f46e5',
  social: [],
  contact: '/contact',
  maintenance: null,
} as const;
export const appLink = (path: string) => site.origin + path;

export const company = {
  name: 'AETHAL Systems LLP',
  website: 'https://aethal.systems/',
  llpin: 'ACY-9410',
  registeredAddress:
    'No. 55, Third Floor, 3B, Saidulajab, Sainik Farm, Gadaipur, South West Delhi, New Delhi, Delhi 110030, India',
} as const;

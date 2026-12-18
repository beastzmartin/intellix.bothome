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

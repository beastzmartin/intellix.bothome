import PrivacyPage, { metadata as privacyMetadata } from '../privacy/page';

export const metadata = {
  ...privacyMetadata,
  alternates: { canonical: 'https://intellix.bot/privacy' },
};

export default PrivacyPage;

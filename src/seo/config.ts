const rawUrl = import.meta.env.VITE_SITE_URL || 'https://yash-portfolio-puce-one.vercel.app';

export const SITE_URL = rawUrl.replace(/\/+$/, '');
export const SITE_NAME = 'Yash Patadiya';
export const SITE_ALTERNATE_NAME = 'Yash Patadiya Portfolio';
export const PERSON_NAME = 'Yash Patadiya';
export const PERSON_BYLINE = 'Yash Patadiya - Full-Stack & AI Engineer, Founder of Mansitra';
export const HOME_TITLE = 'Yash Patadiya | Full-Stack & AI Engineer, Founder of Mansitra';
export const HOME_DESCRIPTION =
  'Full-stack, AI & security engineer from Gujarat, India. Founder of Mansitra. See CipherNest v2, Mansitra AI and more projects, or hire Yash Patadiya.';
export const OG_IMAGE_URL = `${SITE_URL}/og-preview-v2.png`;

export const SAME_AS_URLS = [
  'https://github.com/yashpatadiya1724-cmyk',
  'https://www.linkedin.com/in/yash-patadiya-973161272',
  'https://dev.to/yash_patadiya_1724',
  'https://youtube.com/@buildwithyaarlog.exe01',
  'https://www.mansitra.in/',
] as const;

export const PERSON_ID = `${SITE_URL}/#person`;
export const MANSITRA_ID = `${SITE_URL}/#mansitra`;
export const UDAAN_ID = `${SITE_URL}/#udaanworks`;

export const SITE_CONFIG = {
  brandName: 'CJ Criativo',
  slogan: 'Criamos soluções para si.',
  description: 'Soluções criativas, digitais e tecnológicas.',
  year: 2027,
  market: 'Angola',
  leadership: {
    name: 'Andrade Lumbo',
    role: 'CEO — CJ Criativo',
  },
  logos: {
    lightBg: '/assets/aistudio/LOGO._da_CJ_Criativo_1_bc2257e0.png',
    darkBg: '/assets/aistudio/LOGO._da_CJ_Criativo_6_55f3dad5.png',
  },
  heroImage: '/src/assets/images/hero_cj_studio_1798410244518.jpg',
  aboutImage: '/src/assets/images/about_institutional_cj_1798410247537.jpg',
  whatsapp: {
    display: '+244 945 351 717',
    number: '244945351717',
    baseUrl: 'https://wa.me/244945351717',
  },
  email: {
    display: 'E-mail institucional em configuração',
    configured: false,
    address: '',
  },
  socialLinks: [] as { name: string; url: string }[],
  adminEmail: 'andersondomingoslumbo@gmail.com',
} as const;

export function buildWhatsAppUrl(message?: string): string {
  const defaultMsg = 'Olá CJ Criativo, gostaria de saber mais sobre as vossas soluções.';
  const text = encodeURIComponent(message || defaultMsg);
  return `${SITE_CONFIG.whatsapp.baseUrl}?text=${text}`;
}

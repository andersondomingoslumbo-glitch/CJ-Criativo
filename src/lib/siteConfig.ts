export interface SocialLinkItem {
  name: 'Facebook' | 'YouTube';
  url: string;
  handle: string;
}

export const SITE_CONFIG = {
  brandName: 'CJ Criativo',
  slogan: 'Criamos soluções para si.',
  fullSignature: 'CJ Criativo — Criamos soluções para si.',
  description: 'Soluções criativas, digitais e tecnológicas.',
  copyrightYear: 2027,
  market: 'Angola',
  location: {
    city: 'Luanda',
    country: 'Angola',
    display: 'Luanda, Angola',
    note: 'Atendimento digital e reuniões presenciais mediante agendamento.',
    officeDisclaimer:
      'Actualmente, a empresa não dispõe de escritório físico aberto ao público.',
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
    display: 'cjcriativo4@gmail.com',
    address: 'cjcriativo4@gmail.com',
    configured: true,
  },
  attendanceNote:
    'A CJ Criativo presta atendimento digital e disponibiliza reuniões presenciais mediante agendamento. Actualmente, a empresa não dispõe de escritório físico aberto ao público.',
  openingHours: [
    { day: 'Segunda-feira', hours: '08h00 às 17h00' },
    { day: 'Terça-feira', hours: '08h00 às 17h00' },
    { day: 'Quarta-feira', hours: '08h00 às 17h00' },
    { day: 'Quinta-feira', hours: '08h00 às 17h00' },
    { day: 'Sexta-feira', hours: '08h00 às 17h00' },
    { day: 'Sábado', hours: '09h00 às 13h00' },
    { day: 'Domingo', hours: 'Encerrado' },
    { day: 'Feriados', hours: 'Encerrado' },
  ],
  socialLinks: [
    {
      name: 'Facebook',
      url: 'https://web.facebook.com/profile.php?id=61594698879047&locale=pt_BR',
      handle: 'CJ Criativo',
    },
    {
      name: 'YouTube',
      url: 'https://www.youtube.com/@CJ.Criativo',
      handle: '@CJ.Criativo',
    },
  ] as SocialLinkItem[],
  adminEmail: 'andersondomingoslumbo@gmail.com',
} as const;

export function buildWhatsAppUrl(message?: string): string {
  const defaultMsg = 'Olá CJ Criativo, gostaria de saber mais sobre as vossas soluções.';
  const text = encodeURIComponent(message || defaultMsg);
  return `${SITE_CONFIG.whatsapp.baseUrl}?text=${text}`;
}

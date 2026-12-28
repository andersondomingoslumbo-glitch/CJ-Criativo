export const SITE_CONFIG = {
  brandName: 'CJ Criativo',
  slogan: 'Criamos soluções para si.',
  description: 'Soluções criativas, digitais e tecnológicas.',
  market: 'Angola',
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
  location: {
    address: 'Golfe I, Kilamba Kiaxi, Rua do Balumuca, Luanda, Angola',
    shortLabel: 'Golfe I, Kilamba Kiaxi, Luanda, Angola',
    embedUrl:
      'https://maps.google.com/maps?q=Golfe+I,+Kilamba+Kiaxi,+Rua+do+Balumuca,+Luanda,+Angola&t=&z=15&ie=UTF8&iwloc=&output=embed',
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=Golfe+I,+Kilamba+Kiaxi,+Rua+do+Balumuca,+Luanda,+Angola',
    viewUrl:
      'https://www.google.com/maps/search/?api=1&query=Golfe+I,+Kilamba+Kiaxi,+Rua+do+Balumuca,+Luanda,+Angola',
    note: 'A CJ Criativo ainda não possui um escritório aberto ao público. Esta localização identifica a zona de operação e atendimento em Luanda. O atendimento presencial é realizado mediante combinação prévia, incluindo deslocação da equipa até ao cliente.',
  },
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
  socialLinks: [] as { name: string; url: string }[],
  adminEmail: 'andersondomingoslumbo@gmail.com',
} as const;

export function buildWhatsAppUrl(message?: string): string {
  const defaultMsg = 'Olá CJ Criativo, gostaria de saber mais sobre as vossas soluções.';
  const text = encodeURIComponent(message || defaultMsg);
  return `${SITE_CONFIG.whatsapp.baseUrl}?text=${text}`;
}

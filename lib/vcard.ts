export interface VCardData {
  firstName: string;
  lastName: string;
  organization: string;
  title?: string;
  phone: string;
  website?: string;
}

export function generateVCard(data: VCardData): string {
  const vcard = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N;CHARSET=UTF-8:${data.lastName};${data.firstName};;;`,
    `FN;CHARSET=UTF-8:${data.firstName} ${data.lastName}`,
    `ORG;CHARSET=UTF-8:${data.organization}`,
    data.title ? `TITLE;CHARSET=UTF-8:${data.title}` : '',
    `TEL;TYPE=CELL:${data.phone}`,
    data.website ? `URL:${data.website}` : '',
    'END:VCARD'
  ].filter(line => line !== '').join('\n');

  return vcard;
}

export function downloadVCard(vcardContent: string, filename: string = 'contact.vcf') {
  const blob = new Blob([vcardContent], { type: 'text/vcard;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export const SHEKEL_CONTACT_VCARD: VCardData = {
  firstName: 'Shekel',
  lastName: 'Exchange',
  organization: 'Shekel Exchange',
  title: 'USDT Trading',
  phone: '+972533001984',
  website: 'https://wa.me/972533001984'
};
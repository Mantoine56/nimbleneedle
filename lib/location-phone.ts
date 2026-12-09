export const PRESTON_PHONE = '+1 613-231-3357';

export function getPhoneHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, '')}`;
}

export const PRESTON_PHONE_HREF = getPhoneHref(PRESTON_PHONE);

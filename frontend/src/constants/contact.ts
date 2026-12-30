type ContactChannel = {
  label: string;
  value: string;
  /** `tel:`/`mailto:`/`https:` link for the channel. */
  href: string;
};

export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    label: "الهاتف",
    value: "+20 10 37211039",
    href: "tel:+201037211039",
  },
  {
    label: "البريد الإلكتروني",
    value: "khawarizm.academy@gmail.com",
    href: "mailto:khawarizm.academy@gmail.com",
  },
  {
    label: "واتساب",
    value: "تواصل معنا مباشرة",
    href: "https://wa.me/201037211039",
  },
];

export const CONTACT_PHONE = CONTACT_CHANNELS[0];
export const CONTACT_EMAIL = CONTACT_CHANNELS[1];

export const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://instagram.com/khawarizm_official" },
  { label: "TikTok", href: "https://www.tiktok.com/@khawarizm.official" },
  { label: "Facebook", href: "https://facebook.com/khawarizm.official" },
  { label: "LinkedIn", href: "https://linkedin.com/company/khawarizm-tech" },
  { label: "YouTube", href: "https://www.youtube.com/@KhawarizmOfficial" },
  { label: "Linktree", href: "https://linktr.ee/khawarizm.official" },
] as const;

export const WHATSAPP_LINKS = [
  {
    label: "قناة واتساب",
    href: "https://whatsapp.com/channel/0029Vb8JAoYJZg48Aczxuf1R",
  },
  {
    label: "مجتمع واتساب",
    href: "https://chat.whatsapp.com/B9aemG6ShXf4VFEleGg9HA",
  },
  {
    label: "تواصل عبر واتساب",
    href: "https://wa.me/201037211039",
  },
] as const;

/** Keep in step with `allowedServices` in api/contact.ts — the server rejects anything it does not list. */
export const CONTACT_SERVICE_OPTIONS = [
  "موقع إلكتروني",
  "نظام أو لوحة تحكم",
  "دمج الذكاء الاصطناعي",
  "أتمتة بالذكاء الاصطناعي",
  "مش متأكد، عايز أستشير",
  "استفسار عام",
  "شراكة أو تعاون",
] as const;

export type ContactService = (typeof CONTACT_SERVICE_OPTIONS)[number];

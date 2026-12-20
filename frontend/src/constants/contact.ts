import { Mail, MessageCircle, Phone } from "lucide-react";
import type { ContactChannel } from "@/components/blocks/contact-cards";

export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    label: "الهاتف",
    value: "+20 10 37211039",
    icon: Phone,
    href: "tel:+201037211039",
  },
  {
    label: "البريد الإلكتروني",
    value: "khawarizm.academy@gmail.com",
    icon: Mail,
    href: "mailto:khawarizm.academy@gmail.com",
  },
  {
    label: "واتساب",
    value: "تواصل معنا مباشرة",
    icon: MessageCircle,
    href: "https://wa.me/201037211039",
  },
];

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

export const CONTACT_SERVICE_OPTIONS = ["موقع إلكتروني", "تطبيق", "AI Integrations", "AI Automations", "مش متأكد، عايز أستشير"] as const;

export type ContactService = (typeof CONTACT_SERVICE_OPTIONS)[number];

/** One surface colour per service, used by the offer band and the service panels so the two read as the same four things. */
export const SERVICE_TONES: Record<string, { card: string; soft: string; chip: string }> = {
  web: { card: "border-border-strong bg-surface text-foreground", soft: "text-muted", chip: "bg-sand text-foreground" },
  apps: { card: "border-navy-300 bg-blue-soft text-foreground", soft: "text-foreground/75", chip: "bg-surface text-foreground" },
  "ai-integrations": { card: "border-navy bg-navy text-navy-foreground", soft: "text-navy-muted", chip: "bg-navy-surface text-navy-foreground" },
  "ai-automations": { card: "border-brand-hover bg-brand text-foreground", soft: "text-foreground/80", chip: "bg-surface text-foreground" },
};

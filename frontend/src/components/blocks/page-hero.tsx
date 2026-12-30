import { motion } from "motion/react";
import { Container } from "@/components/layout";
import { fadeUpItem, RevealHeading, staggerContainer } from "@/components/motion";

type PageHeroProps = {
  title: string;
  /** Support line under the title. */
  lead?: string;
  /** Small label above the title, e.g. «الخدمات». */
  eyebrow?: string;
};

/** The opener of every inner page: a navy band, the title and its line under it. No artwork, no rules. */
function PageHero({ title, lead, eyebrow }: PageHeroProps) {
  return (
    <section className="bg-navy text-navy-foreground">
      <Container className="py-12 md:py-20">
        <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="max-w-3xl">
          {eyebrow && (
            <motion.p variants={fadeUpItem} className="mb-4 flex items-center gap-3 font-heading text-sm font-bold text-brand">
              <span aria-hidden className="size-2.5 rotate-45 bg-current" />
              {eyebrow}
            </motion.p>
          )}
          <RevealHeading className="font-display text-[clamp(2.25rem,5vw,4rem)] leading-[1.3] font-black text-balance">{title}</RevealHeading>
          {lead && (
            <motion.p variants={fadeUpItem} className="mt-5 max-w-2xl text-lg leading-9 text-navy-muted">
              {lead}
            </motion.p>
          )}
        </motion.div>
      </Container>
    </section>
  );
}

export { PageHero, type PageHeroProps };

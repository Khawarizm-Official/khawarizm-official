import { motion } from "motion/react";
import { ArtCluster, type ArtName } from "@/components/art";
import { Container } from "@/components/layout";
import { fadeUpItem, RevealHeading, staggerContainer } from "@/components/motion";

type PageHeroProps = {
  title: string;
  /** Support line under the title. */
  lead?: string;
  /** Small label above the title, e.g. «الخدمات». */
  eyebrow?: string;
  /** Three drawings that stand for the page (centre, then two satellites). */
  art?: readonly [ArtName, ArtName, ArtName];
};

/** Intro for routed pages: cream canvas, indexed eyebrow, display title and a lead — closed by a strong rule. */
function PageHero({ title, lead, eyebrow, art }: PageHeroProps) {
  return (
    <section className="border-b border-border-strong bg-background">
      <Container className="py-14 md:py-20">
        <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="grid gap-6 md:grid-cols-12 md:items-end md:gap-10">
          <div className="md:col-span-8">
            {eyebrow && (
              <motion.p variants={fadeUpItem} className="mb-5 flex items-center gap-3 font-heading text-sm font-semibold text-brand-ink">
                <span aria-hidden className="h-px w-8 bg-current opacity-60" />
                {eyebrow}
              </motion.p>
            )}
            <RevealHeading className="text-[length:var(--text-title)] leading-[1.2] font-bold text-balance text-foreground">
              {title}
            </RevealHeading>
          </div>
          {(lead || art) && (
            <div className="flex flex-col gap-6 md:col-span-4">
              {art && (
                <motion.div variants={fadeUpItem} className="hidden md:block">
                  <ArtCluster items={art} />
                </motion.div>
              )}
              {lead && (
                <motion.p variants={fadeUpItem} className="text-lg leading-9 text-muted">
                  {lead}
                </motion.p>
              )}
            </div>
          )}
        </motion.div>
      </Container>
    </section>
  );
}

export { PageHero, type PageHeroProps };

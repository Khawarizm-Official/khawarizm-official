import { motion } from "motion/react";
import { Section } from "@/components/blocks/section";
import { fadeUpItem, staggerContainer } from "@/components/motion";

type PageHeroProps = {
  title: string;
  /** Support line under the title. */
  lead?: string;
};

/** Navy intro band for routed pages: centered display title (+ optional lead) with a consistent type scale. */
function PageHero({ title, lead }: PageHeroProps) {
  return (
    <Section
      tone="navy"
      containerClassName="flex min-h-56 flex-col items-center justify-center py-12 text-center md:min-h-60 md:py-14"
    >
      <motion.div variants={staggerContainer} initial="hidden" animate="visible">
        <motion.h1
          variants={fadeUpItem}
          className="font-display text-[40px] font-extrabold leading-[1.3] text-white md:text-[56px] md:leading-[1.3]"
        >
          {title}
        </motion.h1>
        {lead && (
          <motion.p
            variants={fadeUpItem}
            className="mx-auto mt-4 max-w-2xl text-base leading-7 text-navy-muted md:mt-5"
          >
            {lead}
          </motion.p>
        )}
      </motion.div>
    </Section>
  );
}

export { PageHero, type PageHeroProps };

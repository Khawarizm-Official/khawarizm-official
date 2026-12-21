import { SEO } from "@/seo";
import { ROUTES } from "@/router/routes";
import { Courses } from "./sections/courses";
import { Cta } from "./sections/cta";
import { Hero } from "./sections/hero";
import { Hub } from "./sections/hub";
import { Process } from "./sections/process";
import { Services } from "./sections/services";
import { Testimonials } from "./sections/testimonials";
import { WorkTicker } from "./sections/work-ticker";
import { Works } from "./sections/works";

/** Home, in the order set in STRATEGY.md §2: studio (live build stage) → proof ticker → works → courses → services → process → opinions → Khawarizm Hub → CTA (STORY.md §3). */
function HomePage() {
  return (
    <>
      <SEO canonical={ROUTES.home} />
      <Hero />
      <WorkTicker />
      <Works />
      <Courses />
      <Services />
      <Process />
      <Testimonials />
      <Hub />
      <Cta />
    </>
  );
}

export { HomePage };
export default HomePage;

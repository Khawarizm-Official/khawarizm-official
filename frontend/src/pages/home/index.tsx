import { SEO } from "@/seo";
import { ROUTES } from "@/router/routes";
import { Courses } from "./sections/courses";
import { Cta } from "./sections/cta";
import { Hero } from "./sections/hero";
import { Hub } from "./sections/hub";
import { Services } from "./sections/services";
import { Testimonials } from "./sections/testimonials";
import { Works } from "./sections/works";

/** Home, in the order set in STRATEGY.md §2: studio → works → courses → services in detail → opinions → Khawarizm Hub → CTA. */
function HomePage() {
  return (
    <>
      <SEO canonical={ROUTES.home} />
      <Hero />
      <Works />
      <Courses />
      <Services />
      <Testimonials />
      <Hub />
      <Cta />
    </>
  );
}

export { HomePage };
export default HomePage;

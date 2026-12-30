import { ContactSection } from "@/components/contact";
import { SEO } from "@/seo";
import { ROUTES } from "@/router/routes";
import { Courses } from "./sections/courses";
import { Hero } from "./sections/hero";
import { Hub } from "./sections/hub";
import { Process } from "./sections/process";
import { Services } from "./sections/services";
import { Testimonials } from "./sections/testimonials";
import { WorkTicker } from "./sections/work-ticker";
import { Works } from "./sections/works";

/** Home follows the navigation: studio → offer → work → services (and process) → courses → opinions → Hub → contact. */
function HomePage() {
  return (
    <>
      <SEO canonical={ROUTES.home} />
      <Hero />
      <WorkTicker />
      <Works />
      <Services />
      <Process />
      <Courses />
      <Testimonials />
      <Hub />
      <ContactSection />
    </>
  );
}

export { HomePage };
export default HomePage;

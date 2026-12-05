import { SEO } from "@/seo";
import { ROUTES } from "@/router/routes";
import { About } from "./sections/about";
import { Courses } from "./sections/courses";
import { Cta } from "./sections/cta";
import { Hero } from "./sections/hero";
import { Services } from "./sections/services";
import { Stats } from "./sections/stats";
import { Testimonials } from "./sections/testimonials";
import { Works } from "./sections/works";
import { WhoWeAre } from "./sections/who-we-are";

/** Home: hero → about/stats/services → works/courses → testimonials/CTA. Code in `./sections`, content in `@/constants/home`. */
function HomePage() {
  return (
    <>
      {/* Home uses the site-wide defaults (brand title + description) from `@/seo`. */}
      <SEO canonical={ROUTES.home} />
      <Hero />
      <About />
      <Stats />
      <Services />
      <Works />
      <Courses />
      <Testimonials />
      <WhoWeAre />
      <Cta />
    </>
  );
}

export { HomePage };
export default HomePage;

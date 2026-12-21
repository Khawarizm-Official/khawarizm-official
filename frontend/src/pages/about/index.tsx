import { PageHero } from "@/components/blocks";
import { SEO } from "@/seo";
import { ROUTES } from "@/router/routes";
import { AboutCta } from "./sections/about-cta";
import { AboutIdentity } from "./sections/identity";
import { AboutStory } from "./sections/story";
import { AboutTeam } from "./sections/team";

export function AboutPage() {
  return (
    <>
      <SEO
        title="من نحن"
        description="خوارزم استوديو تقني بيبني مواقع وتطبيقات وحلول ذكاء اصطناعي بهوية خاصة لكل مشروع، وبيعلّم البرمجة بالعربي."
        canonical={ROUTES.about}
        breadcrumb={[
          { name: "الرئيسية", path: ROUTES.home },
          { name: "من نحن" },
        ]}
      />
      <PageHero
        art={["compass", "community", "star"]}
        eyebrow="من نحن"
        title="استوديو تقني بيبني بهوية"
        lead="خوارزم فريق بيصمّم وينفّذ مواقع وتطبيقات وحلول ذكاء اصطناعي، وبيعلّم البرمجة بالعربي."
      />
      <AboutStory />
      <AboutIdentity />
      <AboutTeam />
      <AboutCta />
    </>
  );
}

export default AboutPage;

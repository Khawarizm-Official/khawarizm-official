import { Art } from "@/components/art";
import { PageTransition } from "@/components/motion/page-transition";
import { Container } from "@/components/layout";
import { buttonVariants, RouteLink } from "@/components/ui";
import { cn } from "@/lib/utils";
import { SEO } from "@/seo";
import { ROUTES } from "@/router/routes";

function NotFoundPage() {
  return (
    <PageTransition>
      {/* Not a real content page — keep it out of indexes. */}
      <SEO title="الصفحة غير موجودة" description="عذرًا، الصفحة المطلوبة غير موجودة." robots="noindex, nofollow" />
      <Container className="flex min-h-[70svh] flex-col justify-center py-16 md:py-24">
        <Art name="compass" size={96} />
        <p className="mt-4 font-mono text-sm font-medium text-brand-ink" dir="ltr">
          404
        </p>
        <h1 className="mt-4 text-[length:var(--text-display)] leading-[1.15] font-bold text-foreground">الصفحة مش موجودة</h1>
        <p className="mt-6 max-w-xl text-lg leading-9 text-muted">الرابط ده غلط أو اتنقل. ارجع للرئيسية، أو شوف أعمالنا.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <RouteLink href={ROUTES.home} className={cn(buttonVariants({ size: "lg" }))}>
            الرئيسية
          </RouteLink>
          <RouteLink href={ROUTES.works} className={cn(buttonVariants({ variant: "secondary", size: "lg" }))}>
            الأعمال
          </RouteLink>
        </div>
      </Container>
    </PageTransition>
  );
}

export { NotFoundPage };
export default NotFoundPage;

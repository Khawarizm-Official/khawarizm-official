import { Link, isRouteErrorResponse, useRouteError } from "react-router";
import { Art, ArtDefs } from "@/components/art";
import { PageTransition } from "@/components/motion/page-transition";
import { Container } from "@/components/layout";
import { buttonVariants } from "@/components/ui";
import { isChunkLoadError } from "@/lib/chunk-recovery";
import { cn } from "@/lib/utils";
import { SEO } from "@/seo";
import { ROUTES } from "@/router/routes";

/** Shown by the router when a route throws while loading or rendering — replaces React Router's default "Unexpected Application Error!". */
function RouteErrorPage() {
  const error = useRouteError();
  const outdated = isChunkLoadError(error);
  const status = isRouteErrorResponse(error) ? error.status : null;

  const title = outdated ? "فيه نسخة جديدة من الموقع" : "حصلت مشكلة غير متوقعة";
  const body = outdated
    ? "الموقع اتحدّث من وقت ما فتحت الصفحة دي. اضغط على إعادة التحميل وهتكمّل عادي."
    : "جرّب إعادة تحميل الصفحة، ولو المشكلة فضلت موجودة ابعتلنا وإحنا نتصرف.";

  return (
    <PageTransition>
      <SEO title={title} description={body} robots="noindex, nofollow" />
      <Container className="flex min-h-[60svh] flex-col items-start justify-center gap-5 py-16">
        {/* The root layout (which normally carries the paint) is gone when a root route fails; identical ids are harmless when it isn't. */}
        <ArtDefs />
        <Art name={outdated ? "rocket" : "shield"} size={88} />
        {status ? (
          <p className="font-mono text-sm font-medium text-brand-ink">
            <span dir="ltr">{status}</span>
          </p>
        ) : null}
        <h1 className="text-[length:var(--text-title)] leading-[1.2] font-bold text-foreground">{title}</h1>
        <p className="max-w-xl text-lg leading-9 text-muted">{body}</p>
        <div className="mt-2 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className={cn(buttonVariants({ size: "lg" }))}
          >
            إعادة تحميل الصفحة
          </button>
          <Link to={ROUTES.home} className={cn(buttonVariants({ variant: "secondary", size: "lg" }))}>
            العودة إلى الرئيسية
          </Link>
        </div>
      </Container>
    </PageTransition>
  );
}

export { RouteErrorPage };
export default RouteErrorPage;

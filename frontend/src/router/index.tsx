import { Suspense } from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import { RootLayout } from "@/layouts";
import { lazyWithRetry } from "@/lib/chunk-recovery";
import { RouteErrorPage } from "@/pages/error";
import { NotFoundPage } from "@/pages/not-found";
import { ROUTES } from "./routes";

const HomePage = lazyWithRetry(() => import("@/pages/home").then(({ HomePage }) => ({ default: HomePage })));
const AboutPage = lazyWithRetry(() => import("@/pages/about").then(({ AboutPage }) => ({ default: AboutPage })));
const ServicesPage = lazyWithRetry(() => import("@/pages/services").then(({ ServicesPage }) => ({ default: ServicesPage })));
const WorksPage = lazyWithRetry(() => import("@/pages/works").then(({ WorksPage }) => ({ default: WorksPage })));
const CoursesPage = lazyWithRetry(() => import("@/pages/courses").then(({ CoursesPage }) => ({ default: CoursesPage })));
const ProjectPage = lazyWithRetry(() => import("@/pages/project").then(({ ProjectPage }) => ({ default: ProjectPage })));
const ContactPage = lazyWithRetry(() => import("@/pages/contact").then(({ ContactPage }) => ({ default: ContactPage })));
const PrivacyPage = lazyWithRetry(() => import("@/pages/privacy").then(({ PrivacyPage }) => ({ default: PrivacyPage })));
const TermsPage = lazyWithRetry(() => import("@/pages/terms").then(({ TermsPage }) => ({ default: TermsPage })));

/** Dev-only: contact sheet of the illustration set. `import.meta.env.DEV` is false in production, so the branch and the chunk are dropped. */
const ArtSheetPage = import.meta.env.DEV
  ? lazyWithRetry(() => import("@/dev/art-sheet").then(({ ArtSheet }) => ({ default: ArtSheet })))
  : null;

const router = createBrowserRouter([
  {
    element: <RootLayout />,
    /** Last resort: the layout itself failed (no header/footer to keep). */
    errorElement: <RouteErrorPage />,
    children: [
      {
        /** Pathless wrapper: a failing page keeps the header and footer around the error message. */
        errorElement: <RouteErrorPage />,
        children: [
          /** The app starts with Home. */
          { index: true, element: <HomePage /> },
          { path: ROUTES.about, element: <AboutPage /> },
          { path: ROUTES.services, element: <ServicesPage /> },
          { path: ROUTES.works, element: <WorksPage /> },
          { path: ROUTES.courses, element: <CoursesPage /> },
          { path: `${ROUTES.works}/:projectId`, element: <ProjectPage /> },
          { path: ROUTES.contact, element: <ContactPage /> },
          { path: ROUTES.privacy, element: <PrivacyPage /> },
          { path: ROUTES.terms, element: <TermsPage /> },
          ...(ArtSheetPage ? [{ path: "/__art", element: <ArtSheetPage /> }] : []),
          { path: ROUTES.notFound, element: <NotFoundPage /> },
        ],
      },
    ],
  },
]);

function AppRouter() {
  return <Suspense fallback={<div className="grid min-h-svh place-items-center bg-navy" aria-busy="true" role="status" aria-label="جاري التحميل"><span className="size-10 animate-spin rounded-full border-2 border-white/15 border-t-brand motion-reduce:animate-none" /></div>}><RouterProvider router={router} /></Suspense>;
}

export { AppRouter };

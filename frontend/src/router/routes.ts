/** Central route path registry — keeps links and the route config in sync. */
export const ROUTES = {
  home: "/",
  about: "/about",
  services: "/services",
  works: "/works",
  courses: "/courses",
  contact: "/contact",
  privacy: "/privacy",
  terms: "/terms",
  notFound: "*",
} as const;

/** Sections of Home that the main navigation moves through. */
export const HOME_ANCHORS = {
  works: "/#works",
  services: "/#services",
  courses: "/#courses",
  testimonials: "/#testimonials",
  contact: "/#contact",
} as const;

/** Pages that end with the contact section, so "start a project" stays on the same page. */
const PAGES_WITH_CONTACT: string[] = [ROUTES.home, ROUTES.works, ROUTES.services, ROUTES.courses, ROUTES.contact];

export function contactHref(pathname: string) {
  return PAGES_WITH_CONTACT.includes(pathname) ? `${pathname}#contact` : HOME_ANCHORS.contact;
}

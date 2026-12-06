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

/** In-page anchors on Home. Use plain <a href> for native hash navigation from any route. */
export const HOME_ANCHORS = {
  about: "/#about",
  services: "/#services",
  works: "/#works",
  courses: "/#courses",
  contact: "/#contact",
} as const;

import { createBrowserRouter } from "react-router";

import RootComponent, { ErrorComponent, NotFoundComponent } from "./routes/__root";
import Index from "./routes/index";
import Brands from "./routes/brands";
import Contact from "./routes/contact";
import CountryPage from "./routes/countries.$country";
import Dashboard from "./routes/dashboard";
import HowItWorks from "./routes/how-it-works";
import Partners from "./routes/partners";
import Privacy from "./routes/privacy";
import Resources from "./routes/resources";
import WhoWeAre from "./routes/who-we-are";

/** Every page on the site and the URL it lives at. */
export const router = createBrowserRouter(
  [
    {
      path: "/",
      Component: RootComponent,
      ErrorBoundary: ErrorComponent,
      children: [
        { index: true, Component: Index },
        { path: "who-we-are", Component: WhoWeAre },
        { path: "how-it-works", Component: HowItWorks },
        { path: "countries/:country", Component: CountryPage },
        { path: "brands", Component: Brands },
        { path: "resources", Component: Resources },
        { path: "dashboard", Component: Dashboard },
        { path: "partners", Component: Partners },
        { path: "contact", Component: Contact },
        { path: "privacy", Component: Privacy },
        { path: "*", Component: NotFoundComponent },
      ],
    },
  ],
  // Lets the site work from a sub-folder (e.g. username.github.io/repo-name/).
  { basename: import.meta.env.BASE_URL.replace(/\/$/, "") || "/" },
);

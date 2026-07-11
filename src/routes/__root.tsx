import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Cursor } from "@/components/np/Cursor";
import { NoiseCanvas } from "@/components/np/NoiseCanvas";
import { Nav } from "@/components/np/Nav";
import { Footer } from "@/components/np/Footer";
import { useLenis } from "@/hooks/useLenis";

function NotFoundComponent() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "var(--np-cream)", padding: 24 }}>
      <div style={{ textAlign: "center", maxWidth: 480 }}>
        <div className="eyebrow">404 — Not Found</div>
        <h1 className="font-display" style={{ fontSize: "6vw", margin: "16px 0", color: "var(--np-charcoal)" }}>
          Off the <span style={{ fontStyle: "italic", color: "var(--np-gold)" }}>map.</span>
        </h1>
        <p style={{ color: "var(--np-charcoal)", opacity: 0.7 }}>
          This page doesn't exist yet. Head back home.
        </p>
        <div style={{ marginTop: 24 }}>
          <Link to="/" className="btn btn-ghost-dark">Go home</Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  useEffect(() => { reportLovableError(error, { boundary: "tanstack_root_error_component" }); }, [error]);
  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 24, background: "var(--np-cream)" }}>
      <div style={{ textAlign: "center", maxWidth: 480 }}>
        <h1 className="font-display" style={{ fontSize: 32 }}>This page didn't load.</h1>
        <p style={{ color: "var(--np-charcoal)", opacity: 0.7, marginTop: 12 }}>Try again or head home.</p>
        <div style={{ marginTop: 20, display: "flex", gap: 12, justifyContent: "center" }}>
          <button className="btn btn-gold" onClick={() => { router.invalidate(); reset(); }}>Try again</button>
          <a href="/" className="btn btn-ghost-dark">Go home</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Ninety Plus — Specialty Coffee, Islamabad" },
      { name: "description", content: "Born from frustration with average coffee in Islamabad. Specialty-grade coffee, built in public. Located beside Giga Boutique Mall, DHA Phase II, Islamabad – with beautiful night views of the illuminated mall." },
      { name: "author", content: "Ninety Plus Coffee" },
      { property: "og:title", content: "Ninety Plus — Specialty Coffee, Islamabad" },
      { property: "og:description", content: "Born from frustration with average coffee in Islamabad. Specialty-grade coffee, built in public. Located beside Giga Boutique Mall, DHA Phase II, Islamabad – with beautiful night views of the illuminated mall." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Ninety Plus — Specialty Coffee, Islamabad" },
      { name: "twitter:description", content: "Born from frustration with average coffee in Islamabad. Specialty-grade coffee, built in public. Located beside Giga Boutique Mall, DHA Phase II, Islamabad – with beautiful night views of the illuminated mall." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/a014add0-cbc8-4497-b737-6bfcd60befe5/id-preview-7972c5c5--4189ff7a-61b4-4d2e-b4bf-9457fea6ceb3.lovable.app-1780251076055.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/a014add0-cbc8-4497-b737-6bfcd60befe5/id-preview-7972c5c5--4189ff7a-61b4-4d2e-b4bf-9457fea6ceb3.lovable.app-1780251076055.png" },
    ],
    links: [{ rel: "stylesheet", href: appCss }],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head><HeadContent /></head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <Shell />
    </QueryClientProvider>
  );
}

function Shell() {
  useLenis();
  const { location } = useRouterState();
  return (
    <>
      <NoiseCanvas />
      <Cursor />
      <Nav />
      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <Outlet />
        </motion.main>
      </AnimatePresence>
      <Footer />
    </>
  );
}

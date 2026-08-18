import Script from "next/script";

// Provider-agnostic analytics hook. Renders nothing until env vars are set,
// so the site ships without a tracker and picks one up with no code change.
//
//   NEXT_PUBLIC_ANALYTICS_SRC     script URL (required to activate)
//   NEXT_PUBLIC_ANALYTICS_DOMAIN  site identifier, sent as data-domain
//
// Defaults assume a cookieless, privacy-first provider (Plausible, Fathom,
// Umami). That choice is deliberate: it keeps /privacy accurate and avoids
// needing a consent banner. Switching to a cookie-setting provider like GA
// means revisiting the privacy page and adding consent handling first.
export function Analytics() {
  const src = process.env.NEXT_PUBLIC_ANALYTICS_SRC;
  const domain = process.env.NEXT_PUBLIC_ANALYTICS_DOMAIN;

  if (!src) return null;

  return (
    <Script
      src={src}
      strategy="afterInteractive"
      defer
      {...(domain ? { "data-domain": domain } : {})}
    />
  );
}

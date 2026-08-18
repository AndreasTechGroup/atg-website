// Emits JSON-LD. Content is built from our own typed source data, never user
// input, so there's no injection surface here — but we still escape "<" to
// keep a stray sequence from closing the script tag early.
export function JsonLd({ data }: { data: object | object[] }) {
  const payload = JSON.stringify(data).replace(/</g, "\\u003c");

  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: payload }} />
  );
}

import { serializeJsonLd } from "@/lib/json-ld";

type JsonLdData = Record<string, unknown>;

/** Renders schema.org structured data. Server component — no client JS. */
export function JsonLd({ data }: { data: JsonLdData | JsonLdData[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />;
}

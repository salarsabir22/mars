type Props = {
  data: Record<string, unknown>;
};

/**
 * Structured data. The payload is serialised once on the server and the angle
 * brackets are escaped so a string can never close the script element.
 */
export function JsonLd({ data }: Props) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

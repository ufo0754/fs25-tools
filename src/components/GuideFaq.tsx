export type FaqItem = {
  question: string;
  answer: string;
};

export function GuideFaq({ items }: { items: readonly FaqItem[] }) {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <section aria-labelledby="guide-faq" className="space-y-3" style={{ color: "var(--ap-text)" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />
      <h2 id="guide-faq" className="text-lg font-semibold">
        Frequently Asked Questions
      </h2>
      <div className="space-y-2">
        {items.map(({ question, answer }) => (
          <details
            key={question}
            className="rounded-xl border px-4"
            style={{
              backgroundColor: "var(--ap-surface)",
              borderColor: "var(--ap-border)",
            }}
          >
            <summary className="cursor-pointer py-3 text-sm font-semibold focus-visible:underline">
              {question}
            </summary>
            <p
              className="pb-4 text-sm leading-relaxed break-words [overflow-wrap:anywhere]"
              style={{ color: "var(--ap-muted)" }}
            >
              {answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}

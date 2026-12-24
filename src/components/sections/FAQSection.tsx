import { EnquiryTrigger } from "@/components/forms/EnquiryTrigger";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { FAQS } from "@/data/faqs";

export function FAQSection() {
  return (
    <section id="faqs" className="section soft">
      <ScrollReveal className="wrap faq-layout">
        <div>
          <span className="eyebrow">Frequently asked questions</span>
          <h2>Let’s clear a few things up.</h2>
          <p>
            Helpful information before you begin your wellness education
            journey.
          </p>
          <div className="actions">
            <EnquiryTrigger className="button secondary">
              Ask a question
            </EnquiryTrigger>
          </div>
        </div>
        <div className="faq-list">
          {FAQS.map((faq) => (
            <details key={faq.question}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}

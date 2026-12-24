import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Icon } from "@/components/ui/Icon";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { ENQUIRY_CHECKLIST } from "@/data/site";

export function EnquirySection() {
  return (
    <section className="section" id="enquire">
      <ScrollReveal className="wrap lead-shell">
        <div className="lead-copy">
          <span className="eyebrow">Admissions &amp; enquiries</span>
          <h2>Your next chapter in wellness starts here.</h2>
          <p>
            Tell us what you’re looking for and explore a learning pathway that
            fits your goals.
          </p>
          <ul className="checklist">
            {ENQUIRY_CHECKLIST.map((item) => (
              <li key={item}>
                <span className="check" aria-hidden="true">
                  <Icon name="check" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <EnquiryForm idPrefix="lead" syncUrlInterest />
      </ScrollReveal>
    </section>
  );
}

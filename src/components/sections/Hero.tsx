import Link from "next/link";
import { EnquiryTrigger } from "@/components/forms/EnquiryTrigger";
import { BenefitsStrip } from "@/components/sections/BenefitsStrip";
import { HeroVideo } from "@/components/ui/HeroVideo";

export function Hero() {
  return (
    <section className="hero" id="home">
      <div className="wrap hero-shell">
        <div className="hero-copy">
          <span className="eyebrow">Health &amp; wellness coach education</span>
          <h1>
            Turn your passion for health into <span>purposeful work.</span>
          </h1>
          <p>
            Discover education for aspiring health and wellness coaches. Develop
            a deeper understanding of wellbeing, practical coaching skills and a
            people-centred approach to lasting change.
          </p>
          <div className="actions">
            <Link className="button" href="/programs">
              Explore programs
            </Link>
            <EnquiryTrigger className="button secondary">
              Talk to an advisor
            </EnquiryTrigger>
          </div>
        </div>
        <HeroVideo />
      </div>
      <BenefitsStrip />
    </section>
  );
}

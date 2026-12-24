import { Icon } from "@/components/ui/Icon";
import { HERO_BENEFITS } from "@/data/site";

export function BenefitsStrip() {
  return (
    <div className="wrap benefits-strip" aria-label="Learning focus">
      {HERO_BENEFITS.map((benefit) => (
        <div key={benefit.label}>
          <span className="round-icon" aria-hidden="true">
            <Icon name={benefit.icon} />
          </span>
          <b>{benefit.label}</b>
        </div>
      ))}
    </div>
  );
}

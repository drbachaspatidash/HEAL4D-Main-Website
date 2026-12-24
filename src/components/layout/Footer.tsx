import Image from "next/image";
import Link from "next/link";
import { FOOTER_COLUMNS } from "@/data/navigation";
import { SITE_META } from "@/data/site";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link className="logo" href="/" aria-label="HEAL 4D home">
              <Image
                src="/brand/logo.webp"
                width={393}
                height={336}
                alt="HEAL 4D"
              />
            </Link>
            <p>{SITE_META.footerTagline}</p>
          </div>

          {FOOTER_COLUMNS.map((column) => (
            <div key={column.heading}>
              <h3>{column.heading}</h3>
              <nav aria-label={column.ariaLabel}>
                {column.links.map((link) => (
                  <Link key={link.href} href={link.href}>
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          <span>{SITE_META.copyright}</span>
          <span>{SITE_META.previewDisclaimer}</span>
        </div>
      </div>
    </footer>
  );
}

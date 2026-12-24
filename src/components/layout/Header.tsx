import Image from "next/image";
import Link from "next/link";
import { MobileNavigation } from "@/components/layout/MobileNavigation";

export function Header() {
  return (
    <header className="site-header">
      <div className="wrap nav">
        <Link className="logo" href="/" aria-label="HEAL 4D home">
          <Image
            src="/brand/logo.webp"
            width={393}
            height={336}
            alt="HEAL 4D"
            priority
          />
        </Link>
        <MobileNavigation />
      </div>
    </header>
  );
}

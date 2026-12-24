import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";

export default function NotFound() {
  return (
    <div style={{ paddingBottom: "79px" }}>
      <PageHero
        eyebrow="Page not found"
        titlePrefix="We couldn’t find"
        titleAccent="that page."
        description="The page you requested does not exist or may have moved. Return to the HEAL 4D homepage or explore our proposed programs."
        actions={
          <>
            <Link className="button" href="/">
              Back to home
            </Link>
            <Link className="button secondary" href="/programs">
              Explore programs
            </Link>
          </>
        }
      />
    </div>
  );
}

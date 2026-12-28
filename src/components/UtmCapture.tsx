"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { captureAttributionFromSearch } from "@/lib/utm";

export function UtmCapture() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const searchKey = searchParams.toString();

  useEffect(() => {
    captureAttributionFromSearch(searchKey);
  }, [pathname, searchKey]);

  return null;
}

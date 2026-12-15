"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function GlobalStyles() {
  const pathname = usePathname();

  useEffect(() => {
    // Only apply styles if NOT in the dashboard
    if (!pathname.includes("/dashboard")) {
      import("@/styles/style.css");
      import("@/styles/plugins.css");
      
    }
    if (pathname.includes("/dashboard")) {
        import("@/styles/azia.css");
        import("@/styles/azia.min.css");
    }
  }, [pathname]);

  return null; // This component only loads styles
}
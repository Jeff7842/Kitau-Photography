"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Starts the Preline components (menus, accordions). Next.js changes pages without
 * reloading, so we look for new ones after every page change. Preline skips the
 * ones it already knows.
 */
export function PrelineClient() {
  const pathname = usePathname();

  useEffect(() => {
    let left = false;
    Promise.all([
      import("preline/plugins/dropdown-non-auto"),
      import("preline/plugins/collapse-non-auto"),
      import("preline/plugins/accordion-non-auto"),
    ]).then((plugins) => {
      if (!left) plugins.forEach((plugin) => plugin.default.autoInit());
    });
    return () => {
      left = true;
    };
  }, [pathname]);

  return null;
}

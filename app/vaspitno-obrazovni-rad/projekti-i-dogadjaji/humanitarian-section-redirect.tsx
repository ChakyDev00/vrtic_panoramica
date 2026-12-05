"use client";

import { useEffect } from "react";
import { siteRoutes } from "../../../lib/site-routes";

/** Keep bookmarks to the relocated section working in server and static previews. */
export function HumanitarianSectionRedirect() {
  useEffect(() => {
    function redirect() {
      if (window.location.hash === "#humanitarne-akcije") {
        window.location.replace(`${process.env.NEXT_PUBLIC_BASE_PATH || ""}${siteRoutes.charities}${window.location.search}${window.location.hash}`);
      }
    }

    redirect();
    window.addEventListener("hashchange", redirect);
    return () => window.removeEventListener("hashchange", redirect);
  }, []);

  return null;
}

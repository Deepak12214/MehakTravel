"use client";

import { useEffect, useState } from "react";
import { VisaPopupModal } from "./VisaPopupModal";

/**
 * Source popup 2505 ("Tourist Visa Requirements for Singapore (Delhi)") has
 * triggers {page_load: "yes", page_load_delay: 0} and no timing restrictions,
 * so it opens once on every page load, with no delay, and is not remembered
 * across visits. It exists only on the home page in the source.
 */
const AUTO_POPUP_ID = "2505";

export function VisaAutoModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const show = () => setOpen(true);

    // The preloader may already have finished (client-side navigation, fast
    // hydration) or may still be running; handle both.
    let timer: number | undefined;
    if (document.documentElement.dataset.preloaded === "1") {
      timer = window.setTimeout(show, 0);
    } else {
      window.addEventListener("jetsave:preloader-done", show);
    }

    return () => {
      if (timer !== undefined) window.clearTimeout(timer);
      window.removeEventListener("jetsave:preloader-done", show);
    };
  }, []);

  return <VisaPopupModal popupId={AUTO_POPUP_ID} open={open} onClose={() => setOpen(false)} />;
}

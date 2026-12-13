"use client";

import { useState } from "react";
import { VisaPopupModal } from "@/components/sites/jetsave/modals/VisaPopupModal";

/**
 * A button that opens one of the source site's Elementor popups (e.g. "1526" Query form,
 * "2884" UPI payment steps). Keeps the footer itself a server component.
 */
export function PopupTrigger({
  popupId,
  className,
  ariaLabel,
  children,
}: {
  popupId: string;
  className?: string;
  ariaLabel?: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" aria-label={ariaLabel} aria-haspopup="dialog" onClick={() => setOpen(true)} className={className}>
        {children}
      </button>
      <VisaPopupModal popupId={popupId} open={open} onClose={() => setOpen(false)} />
    </>
  );
}

"use client";

import { useSearchParams } from "next/navigation";
import { products } from "@/data/products";
import { CustomOrderForm } from "./CustomOrderForm";

/**
 * Reads the optional pre-fill from the link (?product=SOS-002 and ?colour=… from "Make It Yours") in the
 * browser, so the Custom Gifting page itself can stay static.
 */
export function CustomOrderFormFromLink() {
  const params = useSearchParams();
  const colour = params.get("colour");
  // Keep only plain words, numbers and simple punctuation from the free-text colour pre-fill.
  const defaultColours = colour?.replace(/[^\p{L}\p{N} &,+-]/gu, "").slice(0, 80) || undefined;
  const p = products.find((x) => x.customizable && x.code === params.get("product"));

  return (
    // key: remounts so a new "Make It Yours" choice fills the field (form defaults apply on mount only).
    <CustomOrderForm
      key={defaultColours ?? "blank"}
      defaultType={p ? `${p.name} (${p.code})` : undefined}
      defaultColours={defaultColours}
    />
  );
}

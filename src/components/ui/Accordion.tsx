"use client";

import * as A from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";

export function Accordion({
  items,
  defaultOpen,
}: {
  items: { id: string; title: string; content: ReactNode }[];
  defaultOpen?: string;
}) {
  return (
    <A.Root type="single" collapsible defaultValue={defaultOpen} className="border-t border-gold/40">
      {items.map((it) => (
        <A.Item key={it.id} value={it.id} className="border-b border-gold/40">
          <A.Header>
            <A.Trigger className="group flex w-full items-center justify-between py-5 text-left font-heading text-xl text-forest">
              {it.title}
              <ChevronDown size={18} className="text-gold transition-transform group-data-[state=open]:rotate-180" />
            </A.Trigger>
          </A.Header>
          <A.Content className="overflow-hidden pb-5 text-[0.95rem] leading-relaxed text-charcoal/80">
            {it.content}
          </A.Content>
        </A.Item>
      ))}
    </A.Root>
  );
}

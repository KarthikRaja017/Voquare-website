"use client";

import { Accordion, AccordionItem } from "@heroui/react";

export default function Faq({ items }: { items: readonly { q: string; a: string }[] }) {
  return (
    <Accordion variant="splitted" className="px-0">
      {items.map((item, i) => (
        <AccordionItem
          key={i}
          aria-label={item.q}
          title={<span className="font-display text-lg font-semibold text-ink">{item.q}</span>}
          classNames={{ base: "bg-white border border-line shadow-none", content: "text-muted" }}
        >
          {item.a}
        </AccordionItem>
      ))}
    </Accordion>
  );
}

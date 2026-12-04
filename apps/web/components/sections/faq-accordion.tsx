"use client";

import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { Minus, Plus } from "lucide-react";
import type { Faq } from "@/types/faq";

interface FaqAccordionProps {
  faqs: Faq[];
}

/**
 * FAQ list as individual separate cards (not one joined accordion box):
 * black number chip, semibold question, circular black plus/minus toggle.
 * Open card gets a black left accent border and a light-grey background.
 * Built on the same Radix accordion primitives as before — no new libraries.
 */
export default function FaqAccordion({ faqs }: FaqAccordionProps) {
  return (
    <AccordionPrimitive.Root
      type="single"
      collapsible
      className="w-full space-y-4"
    >
      {faqs.map((faq, i) => (
        <AccordionPrimitive.Item
          key={faq.id}
          value={faq.id}
          className="overflow-hidden rounded-2xl border border-gray-200 border-l-4 border-l-transparent bg-white shadow-xs transition-colors duration-300 data-[state=open]:border-l-black data-[state=open]:bg-[#F5F7FA]"
        >
          <AccordionPrimitive.Header className="flex">
            <AccordionPrimitive.Trigger className="group flex flex-1 items-center gap-4 px-6 py-5 text-left">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primarymain text-xs font-bold text-white">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="flex-1 text-base font-semibold text-gray-900">
                {faq.question}
              </span>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primarymain text-white transition-transform duration-300">
                <Plus className="h-4 w-4 group-data-[state=open]:hidden" />
                <Minus className="hidden h-4 w-4 group-data-[state=open]:block" />
              </span>
            </AccordionPrimitive.Trigger>
          </AccordionPrimitive.Header>
          <AccordionPrimitive.Content className="overflow-hidden text-sm data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
            <div className="pr-6 pb-6 pl-[76px] leading-relaxed text-gray-600">
              {faq.answer}
            </div>
          </AccordionPrimitive.Content>
        </AccordionPrimitive.Item>
      ))}
    </AccordionPrimitive.Root>
  );
}

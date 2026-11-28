import { Plus } from "lucide-react";

interface AccordionItem {
  question: string;
  answer: string;
}

interface AccordionProps {
  items: readonly AccordionItem[];
  /** Items sharing a name behave exclusively: opening one closes the others. */
  name: string;
}

/**
 * Native <details>/<summary> accordion: keyboard and screen-reader support
 * come for free, and it works without JavaScript.
 */
export function Accordion({ items, name }: AccordionProps) {
  return (
    <div className="divide-y divide-hairline rounded-[28px] bg-card px-6 md:px-10">
      {items.map((item) => (
        <details key={item.question} name={name} className="group">
          <summary className="flex cursor-pointer items-center justify-between gap-6 py-6 text-left text-[19px] font-semibold tracking-tight md:py-7 md:text-[21px]">
            {item.question}
            <Plus
              aria-hidden="true"
              className="size-5 shrink-0 text-muted transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none"
              strokeWidth={2}
            />
          </summary>
          <p className="pr-2 pb-7 text-[17px] leading-relaxed text-muted md:pr-12">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}

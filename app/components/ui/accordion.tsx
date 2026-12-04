import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion"
import { Icon } from "@/components/icons/icon"
import { KeyboardArrowDownIcon, KeyboardArrowUpIcon } from "@/components/icons/material-symbols"
import { cn } from "@/lib/utils"

// Figma: Accordion / Item 6516:68391, theme light | dark (here `surface` on the root). Each item is a card:
// radius/2xl 16, padding from component/accordion/padding-x and -y (24 × 32; 16 × 24 on Mobile), colour/bg/card on light, colour/bg/on-gradient on dark (hover:
// on-gradient-hover); title body/md/semibold, answer body/md/regular, 16 px between them when open;
// Material keyboard_arrow_down / _up 24 px. Base UI handles Enter, Space and the arrow keys.
// Hover: the light item takes the effect style shadow/md (Figma state=hover, theme=light); the dark item has none.
// Items are 16 px apart (Figma Accordion 4383:7387, auto-layout gap 16); a section may override it through `className` on the root.
type AccordionProps = AccordionPrimitive.Root.Props & { surface?: "light" | "dark" }

function Accordion({ className, surface = "light", ...props }: AccordionProps) {
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      data-surface={surface}
      className={cn("group/accordion flex w-full flex-col gap-4", className)}
      {...props}
    />
  )
}

function AccordionItem({ className, ...props }: AccordionPrimitive.Item.Props) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn(
        "rounded-2xl bg-card px-(--component-accordion-padding-x) py-(--component-accordion-padding-y) text-foreground transition-[color,background-color,box-shadow] group-data-[surface=light]/accordion:hover:shadow-md group-data-[surface=dark]/accordion:bg-(--color-bg-on-gradient) group-data-[surface=dark]/accordion:text-(--color-text-inverse) group-data-[surface=dark]/accordion:hover:bg-(--color-bg-on-gradient-hover)",
        className,
      )}
      {...props}
    />
  )
}

function AccordionTrigger({ className, children, ...props }: AccordionPrimitive.Trigger.Props) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          "group/accordion-trigger flex flex-1 cursor-pointer items-start justify-between gap-4 rounded-sm text-left text-body-md font-semibold outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-ring group-data-[surface=dark]/accordion:focus-visible:outline-ring-inverse aria-disabled:pointer-events-none aria-disabled:opacity-50",
          className,
        )}
        {...props}
      >
        {children}
        <Icon icon={KeyboardArrowDownIcon} className="group-aria-expanded/accordion-trigger:hidden" />
        <Icon icon={KeyboardArrowUpIcon} className="hidden group-aria-expanded/accordion-trigger:block" />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}

// `className` styles the inner wrapper (the panel itself animates its height), so it is a string, not a Base UI state callback.
function AccordionContent({
  className,
  children,
  ...props
}: Omit<AccordionPrimitive.Panel.Props, "className"> & { className?: string }) {
  return (
    <AccordionPrimitive.Panel
      data-slot="accordion-content"
      className="h-(--accordion-panel-height) overflow-hidden text-body-md transition-[height] duration-200 ease-out data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none"
      {...props}
    >
      <div className={cn("pt-4 [&_a]:underline [&_a]:underline-offset-3 [&_p:not(:last-child)]:mb-4", className)}>{children}</div>
    </AccordionPrimitive.Panel>
  )
}

export { Accordion, AccordionContent, AccordionItem, AccordionTrigger }

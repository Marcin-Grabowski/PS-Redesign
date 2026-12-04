"use client"

import { Tabs as TabsPrimitive } from "@base-ui/react/tabs"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

// Figma: Tabs 5299:117852, type=desktop. A row of buttons 4 px apart (gap/1), no shared surface: the selected
// tab is the Button primary, the others are bound to the Button secondary (the set description says "ghost";
// the variant bindings say secondary, and the bindings win). Arrow keys move and select (activateOnFocus).
// The Figma type=mobile variant is a dropdown of links, not tabs; it belongs to the sections that need it
// (course filter, funding and enrolment paths, stages 6 and 8).
function Tabs({ className, ...props }: TabsPrimitive.Root.Props) {
  return <TabsPrimitive.Root data-slot="tabs" className={cn("flex flex-col gap-8", className)} {...props} />
}

function TabsList({ className, activateOnFocus = true, ...props }: TabsPrimitive.List.Props) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      activateOnFocus={activateOnFocus}
      className={cn("flex flex-wrap gap-1", className)}
      {...props}
    />
  )
}

function TabsTrigger({ className, ...props }: TabsPrimitive.Tab.Props) {
  return (
    <TabsPrimitive.Tab
      data-slot="tabs-trigger"
      className={cn(
        buttonVariants({ variant: "secondary" }),
        "data-active:bg-(--component-button-primary-bg-default) data-active:text-(--component-button-primary-text-default) data-active:inset-ring-transparent data-active:hover:bg-(--component-button-primary-bg-hover) data-active:active:bg-(--component-button-primary-bg-active)",
        className,
      )}
      {...props}
    />
  )
}

function TabsContent({ className, ...props }: TabsPrimitive.Panel.Props) {
  return (
    <TabsPrimitive.Panel
      data-slot="tabs-content"
      className={cn("rounded-sm outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-ring", className)}
      {...props}
    />
  )
}

export { Tabs, TabsContent, TabsList, TabsTrigger }

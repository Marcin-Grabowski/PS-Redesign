"use client"

import * as React from "react"
import { Select as SelectPrimitive } from "@base-ui/react/select"
import { cn } from "@/lib/utils"
import { Icon } from "@/components/icons/icon"
import { CheckIcon, KeyboardArrowDownIcon, KeyboardArrowUpIcon } from "@/components/icons/material-symbols"
import { fieldControlClasses } from "@/components/ui/input"

const Select = SelectPrimitive.Root

function SelectGroup({ className, ...props }: SelectPrimitive.Group.Props) {
  return (
    <SelectPrimitive.Group
      data-slot="select-group"
      className={cn("scroll-my-1 p-1", className)}
      {...props}
    />
  )
}

function SelectValue({ className, ...props }: SelectPrimitive.Value.Props) {
  return (
    <SelectPrimitive.Value
      data-slot="select-value"
      className={cn("flex flex-1 text-left", className)}
      {...props}
    />
  )
}

// Figma: Select 6274:42782. The trigger is the form field of D1 (same height, radius, text and focus as
// Input), because it sits in the same forms; the Figma Select variant (32 px, radius 8, body/sm) predates
// D1 and its own description says "44 px jak Input". Chevron: Material keyboard_arrow_down, 16 px,
// keyboard_arrow_up while open (Figma state=open).
function SelectTrigger({ className, children, ...props }: SelectPrimitive.Trigger.Props) {
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      className={cn(
        fieldControlClasses,
        "flex cursor-pointer items-center justify-between gap-2 text-left whitespace-nowrap select-none not-aria-invalid:not-data-placeholder:border-(--component-input-border-hover) not-aria-invalid:data-popup-open:border-(--component-input-border-hover) data-placeholder:text-muted-foreground *:data-[slot=select-value]:line-clamp-1 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
        className
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon className="flex text-foreground">
        <Icon icon={KeyboardArrowDownIcon} className="in-data-popup-open:hidden" />
        <Icon icon={KeyboardArrowUpIcon} className="hidden in-data-popup-open:block" />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  )
}

// Figma: Select / Content 6274:42804 (bg/popover, 1 px border/default inside, radius/2xl 16, padding 8, 2 px between
// options, shadow 0 8 24 −4 at 10 %: a custom effect of that component, not an effect style) and Select / Item
// 6274:42803: 32 px high, radius/md 6, padding 0 8 0 12, body/sm; highlighted = color/bg/muted; selected = medium
// weight and a 20 px check in color/text/brand; disabled = color/text/disabled (no opacity). Figma has no keyboard
// focus for the option, so :focus-visible adds the 2 px color/ring outline (WCAG 2.4.7; mouse hover only highlights).
// Base UI sets data-selected without a value, so the bare data-selected: variant of shadcn (= [data-selected="true"]) never
// matches: use data-[selected]:.
function SelectContent({
  className,
  children,
  side = "bottom",
  sideOffset = 4,
  align = "center",
  alignOffset = 0,
  alignItemWithTrigger = true,
  ...props
}: SelectPrimitive.Popup.Props &
  Pick<
    SelectPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset" | "alignItemWithTrigger"
  >) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        alignItemWithTrigger={alignItemWithTrigger}
        className="isolate z-50"
      >
        <SelectPrimitive.Popup
          data-slot="select-content"
          data-align-trigger={alignItemWithTrigger}
          className={cn("relative isolate z-50 max-h-(--available-height) w-(--anchor-width) min-w-36 origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-2xl border border-border bg-popover p-2 text-popover-foreground shadow-[0_8px_24px_-4px_rgb(0_0_0/0.1)] duration-100 data-[align-trigger=true]:animate-none data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95", className )}
          {...props}
        >
          <SelectScrollUpButton />
          <SelectPrimitive.List className="flex flex-col gap-0.5">{children}</SelectPrimitive.List>
          <SelectScrollDownButton />
        </SelectPrimitive.Popup>
      </SelectPrimitive.Positioner>
    </SelectPrimitive.Portal>
  )
}

function SelectLabel({
  className,
  ...props
}: SelectPrimitive.GroupLabel.Props) {
  return (
    <SelectPrimitive.GroupLabel
      data-slot="select-label"
      className={cn("px-3 py-1 text-caption text-muted-foreground", className)}
      {...props}
    />
  )
}

function SelectItem({
  className,
  children,
  ...props
}: SelectPrimitive.Item.Props) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(
        "flex h-8 w-full cursor-pointer items-center gap-2 rounded-md pr-2 pl-3 text-body-sm outline-none select-none data-highlighted:bg-(--color-bg-muted) focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-ring data-[selected]:font-medium data-disabled:pointer-events-none data-disabled:text-(--color-text-disabled) [&_svg]:pointer-events-none [&_svg]:shrink-0",
        className
      )}
      {...props}
    >
      <SelectPrimitive.ItemText className="flex flex-1 shrink-0 gap-2 whitespace-nowrap">
        {children}
      </SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator
        render={
          <span className="pointer-events-none flex text-(--color-text-brand)" />
        }
      >
        <Icon icon={CheckIcon} size={20} />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  )
}

function SelectSeparator({
  className,
  ...props
}: SelectPrimitive.Separator.Props) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={cn("pointer-events-none -mx-1 my-1 h-px bg-border", className)}
      {...props}
    />
  )
}

function SelectScrollUpButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollUpArrow>) {
  return (
    <SelectPrimitive.ScrollUpArrow
      data-slot="select-scroll-up-button"
      className={cn(
        "top-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      <Icon icon={KeyboardArrowUpIcon} size={20} />
    </SelectPrimitive.ScrollUpArrow>
  )
}

function SelectScrollDownButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollDownArrow>) {
  return (
    <SelectPrimitive.ScrollDownArrow
      data-slot="select-scroll-down-button"
      className={cn(
        "bottom-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      <Icon icon={KeyboardArrowDownIcon} size={20} />
    </SelectPrimitive.ScrollDownArrow>
  )
}

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
}

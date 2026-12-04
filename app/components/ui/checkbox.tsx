"use client"

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox"
import { Icon } from "@/components/icons/icon"
import { CheckIndeterminateSmallSize20Icon, CheckSmallSize20Icon } from "@/components/icons/material-symbols"
import { cn } from "@/lib/utils"

// Figma: Checkbox 6511:62798, type=checkbox. 20 px, radius/sm 4, white box with component/input/border;
// hover, checked and indeterminate take component/input/control-checked (checked hover: …-hover) and
// a color/icon/brand mark (Material check_small / check_indeterminate_small, 20 px). Focus: 2 px color/ring
// halo; invalid: color/border/error with a 2 px component/alert/error/border halo (a focused invalid control
// keeps the error border and shows the focus ring, WCAG 2.4.7); disabled 50% (the root is a span, so the state
// is `data-disabled`: `disabled:` would never match). The ::after area makes the hit target 44 px.
function Checkbox({ className, ...props }: CheckboxPrimitive.Root.Props) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "peer relative inline-flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-sm border border-(--component-input-border) bg-background text-(--color-icon-brand) transition-colors outline-none after:absolute after:-inset-3 hover:border-(--component-input-control-checked) data-checked:border-(--component-input-control-checked) data-indeterminate:border-(--component-input-control-checked) data-checked:hover:border-(--component-input-control-checked-hover) data-indeterminate:hover:border-(--component-input-control-checked-hover) focus-visible:border-(--component-input-control-checked) focus-visible:ring-2 focus-visible:ring-ring data-disabled:cursor-not-allowed data-disabled:opacity-50 aria-invalid:border-(--color-border-error) aria-invalid:ring-2 aria-invalid:ring-(--component-alert-error-border) aria-invalid:focus-visible:ring-ring",
        className,
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator data-slot="checkbox-indicator" className="group/indicator flex">
        <Icon icon={CheckSmallSize20Icon} className="group-data-indeterminate/indicator:hidden" />
        <Icon icon={CheckIndeterminateSmallSize20Icon} className="hidden group-data-indeterminate/indicator:block" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }

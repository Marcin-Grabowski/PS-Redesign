import type { ComponentProps } from "react"
import { cn } from "@/lib/utils"

// Label of a form control: caption/regular, colour/text/primary (Figma Input, Textarea, Select).
function Label({ className, ...props }: ComponentProps<"label">) {
  return (
    <label
      data-slot="label"
      className={cn("flex w-fit items-center gap-2 text-caption text-foreground select-none peer-disabled:cursor-not-allowed", className)}
      {...props}
    />
  )
}

export { Label }

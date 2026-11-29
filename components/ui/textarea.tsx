import * as React from "react"

import { cn } from "@/lib/utils"

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          "flex min-h-[88px] w-full rounded-xl border border-input bg-white/80 px-3.5 py-2.5 text-base shadow-2xs transition-[color,box-shadow,border-color,background-color] duration-150 placeholder:text-muted-foreground/80 focus-visible:border-[color:var(--lux-gold)] focus-visible:bg-white focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[color:var(--lux-gold)]/25 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-input/30 dark:focus-visible:bg-input/45 md:text-sm",
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Textarea.displayName = "Textarea"

export { Textarea }

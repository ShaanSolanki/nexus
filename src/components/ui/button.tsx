"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const btn = cva(
  "inline-flex items-center justify-center gap-1.5 font-medium transition-colors duration-75 select-none cursor-pointer disabled:opacity-40 disabled:pointer-events-none focus-visible:outline-[var(--accent)]",
  {
    variants: {
      variant: {
        primary:
          "bg-[var(--ink)] text-[var(--paper)] hover:bg-[var(--body)]",
        secondary:
          "bg-[var(--surface)] text-[var(--body)] border border-[var(--hairline)] hover:bg-[var(--overlay)] hover:text-[var(--ink)]",
        ghost:
          "bg-transparent text-[var(--muted)] hover:bg-[var(--overlay)] hover:text-[var(--ink)]",
        accent:
          "bg-[var(--accent)] text-white hover:bg-[var(--accent-dim)]",
        destructive:
          "bg-[var(--error-bg)] text-[var(--error)] border border-[var(--error)] hover:bg-[var(--error)] hover:text-white",
        link:
          "bg-transparent text-[var(--accent)] underline-offset-3 hover:underline p-0 h-auto",
      },
      size: {
        sm:      "h-7 px-3 text-[12px] rounded-[var(--radius-sm)]",
        md:      "h-8 px-3.5 text-[13px] rounded-[var(--radius-sm)]",
        lg:      "h-9 px-4 text-[13.5px] rounded-[var(--radius-md)]",
        icon:    "h-8 w-8 rounded-[var(--radius-sm)]",
        "icon-sm": "h-7 w-7 rounded-[var(--radius-xs)]",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof btn> {
  loading?: boolean;
  icon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, loading, icon, children, disabled, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(btn({ variant, size, className }))}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <span className="h-3 w-3 rounded-full border-[1.5px] border-current border-t-transparent anim-spin" />
      ) : icon ? (
        <span className="flex-shrink-0 flex items-center">{icon}</span>
      ) : null}
      {children}
    </button>
  )
);
Button.displayName = "Button";

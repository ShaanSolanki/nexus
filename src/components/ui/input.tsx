import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  prefixIcon?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, hint, prefixIcon, id, ...props }, ref) => {
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, "-");
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={inputId} className="type-label">
            {label}
          </label>
        )}
        <div className="relative flex items-center">
          {prefixIcon && (
            <span className="absolute left-2.5 flex items-center pointer-events-none" style={{ color: "var(--ghost)" }}>
              {prefixIcon}
            </span>
          )}
          <input
            id={inputId}
            ref={ref}
            style={{
              background: "var(--surface)",
              border: `1px solid ${error ? "var(--error)" : "var(--hairline)"}`,
              borderRadius: "var(--radius-sm)",
              color: "var(--ink)",
              fontSize: 13,
            }}
            className={cn(
              "h-8 w-full px-2.5 placeholder:text-[var(--ghost)]",
              "transition-colors duration-75",
              "focus:outline-none focus:border-[var(--ink)]",
              "disabled:opacity-40 disabled:cursor-not-allowed",
              prefixIcon && "pl-8",
              className
            )}
            {...props}
          />
        </div>
        {error && <p style={{ color: "var(--error)", fontSize: 11.5 }}>{error}</p>}
        {hint && !error && <p style={{ color: "var(--ghost)", fontSize: 11.5 }}>{hint}</p>}
      </div>
    );
  }
);
Input.displayName = "Input";

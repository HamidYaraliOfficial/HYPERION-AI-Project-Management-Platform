import React from "react";
import clsx from "clsx";

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={clsx(
        "hy-focus-ring w-full h-9 rounded-win border border-border bg-bg-card px-3 text-sm text-fg placeholder:text-fg-subtle",
        className
      )}
      {...props}
    />
  )
);
Input.displayName = "Input";

export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={clsx(
        "hy-focus-ring w-full rounded-win border border-border bg-bg-card px-3 py-2 text-sm text-fg placeholder:text-fg-subtle resize-none",
        className
      )}
      {...props}
    />
  )
);
Textarea.displayName = "Textarea";

"use client"

import { Toaster as Sonner } from "sonner";

const Toaster = ({
  ...props
}) => {
  return (
    <Sonner
      className="toaster group"
      toastOptions={{
        classNames: {
          toast: "font-press-start text-[10px] bg-foreground text-background border-2 border-foreground rounded-none shadow-[4px_4px_0px_0px_rgba(236,72,153,0.3)]",
          title: "font-press-start text-[10px] uppercase tracking-tight",
          description: "font-mono text-[10px]",
          success: "bg-foreground text-background border-green-500/50",
          error: "bg-foreground text-background border-red-500/50",
          actionButton: "font-press-start text-[8px] bg-pink-500 text-white hover:bg-pink-600 rounded-none",
          cancelButton: "font-press-start text-[8px] bg-transparent border border-foreground/20 rounded-none",
        },
      }}
      style={
        {
          "--normal-bg": "var(--foreground)",
          "--normal-text": "var(--background)",
          "--normal-border": "var(--foreground)"
        } as React.CSSProperties
      }
      {...props} />
  );
}

export { Toaster }

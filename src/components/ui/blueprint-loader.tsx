import type * as React from "react";
import { FrameMarks } from "@/components/ui/frame-marks";
import { cn } from "@/lib/cn";
import { site } from "@/lib/site";

function BlueprintLoader({
  className,
  label = site.chrome.loading,
  compact = false,
  ...props
}: React.ComponentProps<"div"> & {
  label?: string;
  compact?: boolean;
}) {
  return (
    <div
      data-slot="blueprint-loader"
      className={cn(
        "flex flex-col items-center justify-center gap-4",
        className,
      )}
      {...props}
    >
      <div
        aria-hidden="true"
        className={cn(
          "border-line bg-bg-elevated/40 relative overflow-hidden rounded-[2px] border",
          compact ? "size-[4.5rem]" : "size-28",
        )}
      >
        <FrameMarks />
        <span
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage: `
              linear-gradient(to right, var(--grid) 1px, transparent 1px),
              linear-gradient(to bottom, var(--grid) 1px, transparent 1px)
            `,
            backgroundSize: "12px 12px",
          }}
        />
        <span className="blueprint-scan-line pointer-events-none bg-signal absolute inset-x-2 h-px shadow-[0_0_10px_var(--glow)]" />
      </div>
      <p
        className={cn(
          "font-mono text-[11px] tracking-[0.16em] text-text-faint uppercase",
          compact && "sr-only",
        )}
        aria-live="polite"
      >
        {label}
      </p>
    </div>
  );
}

export { BlueprintLoader };

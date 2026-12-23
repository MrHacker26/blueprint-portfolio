"use client";

import { ChevronDownIcon } from "lucide-react";
import { useId, useState } from "react";
import { cn } from "@/lib/cn";
import type { Skill } from "@/types/content";

type SkillRowProps = {
  skill: Skill;
};

export function SkillRow({ skill }: SkillRowProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <div className="border-line border-b last:border-b-0">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((current) => !current)}
        className="w-full cursor-pointer rounded-[2px] py-4 text-left"
        aria-label={skill.name}
      >
        <div className="flex items-center gap-4">
          <span className="min-w-0 flex-1 text-sm font-medium text-foreground">
            {skill.name}
          </span>
          <ChevronDownIcon
            aria-hidden="true"
            className={cn(
              "text-text-faint size-4 shrink-0 transition-transform duration-slow ease-out-premium motion-reduce:transition-none",
              open && "rotate-180",
            )}
          />
        </div>
      </button>
      <section
        id={panelId}
        inert={!open}
        className={cn(
          "grid transition-[grid-template-rows] duration-slow ease-out-premium motion-reduce:transition-none",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="overflow-hidden">
          <p
            className={cn(
              "max-w-2xl pb-4 text-sm leading-relaxed text-text-muted transition-opacity duration-slow ease-out-premium motion-reduce:transition-none",
              open ? "opacity-100" : "opacity-0",
            )}
          >
            {skill.detail}
          </p>
        </div>
      </section>
    </div>
  );
}

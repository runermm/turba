import type { ReactNode } from "react";
import { StepBackChip } from "@/components/StepBackChip";
import { ABOUT_COLUMN_CLASS } from "@/app/om/aboutColumn";
import { PAGE_TITLE } from "@/components/ui/PageHeader";
import { cn } from "@/components/ui/cn";

/**
 * TURBA: A PAGE WHOSE REAL TEXT IS NOT WRITTEN YET (prototype).
 *
 * Theta's privacy policy, terms and child-safety standards are Os & Data's
 * legal texts about Os & Data's service, so a fork must not present them as
 * its own. Until Turba's foundation and operating company have theirs (in
 * Norwegian, under Norwegian law), these pages say so plainly.
 */
export function PlaceholderPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="min-h-full bg-surface-2">
      <div className={cn(ABOUT_COLUMN_CLASS, "py-6")}>
        <StepBackChip />
        <article className="mt-4 bg-surface rounded-card border border-border p-6 space-y-4 text-sm leading-relaxed text-foreground">
          <h1 className={PAGE_TITLE}>{title}</h1>
          {children}
        </article>
      </div>
    </div>
  );
}

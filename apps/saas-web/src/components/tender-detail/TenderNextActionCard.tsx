import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { TenderPrimaryAction } from "./TenderPrimaryActions";

type TenderNextActionCardProps = {
  title?: string;
  label: string;
  /** Subtle contextual CTA when header already shows the primary action. */
  contextualAction?: TenderPrimaryAction | null;
  busy?: boolean;
  className?: string;
};

/** Single “now” strip — title + label only (no monitoring/outreach prose). */
export const TenderNextActionCard = ({
  title = "Τώρα",
  label,
  contextualAction,
  busy,
  className,
}: TenderNextActionCardProps) => (
  <Card
    className={cn(
      "border-primary/35 bg-primary/[0.07] shadow-sm shadow-primary/5",
      className,
    )}
  >
    <CardContent className="space-y-2 px-4 py-4 sm:px-5 sm:py-4">
      <div className="text-xs font-semibold uppercase tracking-wider text-primary">
        {title}
      </div>
      <div className="text-lg font-semibold leading-snug tracking-tight text-foreground sm:text-xl">
        {label}
      </div>
      {contextualAction ? (
        <Button
          size="sm"
          variant="outline"
          className="mt-1 border-primary/40 bg-background/40"
          disabled={busy}
          onClick={contextualAction.onClick}
        >
          {contextualAction.label}
        </Button>
      ) : null}
    </CardContent>
  </Card>
);

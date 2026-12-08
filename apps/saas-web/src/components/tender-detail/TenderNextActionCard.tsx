import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { InvitationTiming } from "@/lib/api";
import type { TenderPrimaryAction } from "./TenderPrimaryActions";

type TenderNextActionCardProps = {
  title?: string;
  label: string;
  /** Subtle contextual CTA when header already shows the primary action. */
  contextualAction?: TenderPrimaryAction | null;
  invitationTiming?: InvitationTiming | null;
  busy?: boolean;
  className?: string;
};

/** Single “now” strip — title + label only (no monitoring/outreach prose). */
export const TenderNextActionCard = ({
  title = "Τώρα",
  label,
  contextualAction,
  invitationTiming,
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
      {invitationTiming ? (
        <div className="space-y-1.5 pt-1">
          <div className="text-sm font-medium text-foreground">
            Ρολόι πρόσκλησης · {invitationTiming.labelEl}
          </div>
          <div className="text-xs text-muted-foreground">
            {invitationTiming.descriptionEl}
          </div>
          {invitationTiming.progress != null ? (
            <div
              className="h-1.5 overflow-hidden rounded-full bg-muted"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(invitationTiming.progress * 100)}
              aria-label="Πρόοδος στο τυπικό παράθυρο έκδοσης πρόσκλησης"
            >
              <div
                className="h-full rounded-full bg-primary/70"
                style={{
                  width: `${Math.round(invitationTiming.progress * 100)}%`,
                }}
              />
            </div>
          ) : null}
        </div>
      ) : null}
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

import { Badge } from "@/components/ui/badge";
import { InvitationIssuedBadge } from "@/components/InvitationIssuedBadge";
import { cn } from "@/lib/utils";

type TenderStatusBarProps = {
  recordType: string;
  following: boolean;
  invitationIssued?: boolean;
  relatedProcAdam?: string | null;
  diavgeiaAda?: string | null;
  diavgeiaUrl?: string | null;
  submissionResult?: "WON" | "LOST" | null;
  className?: string;
};

/** Lean status chips — waiting / outreach live in the next-action strip. */
export const TenderStatusBar = ({
  recordType,
  following,
  invitationIssued,
  relatedProcAdam,
  diavgeiaAda,
  diavgeiaUrl,
  submissionResult,
  className,
}: TenderStatusBarProps) => (
  <div className={cn("flex flex-wrap items-center gap-2", className)}>
    <Badge variant={recordType === "REQ" ? "secondary" : "default"}>
      {recordType}
    </Badge>
    {following ? <Badge variant="success">Παρακολουθείται</Badge> : null}
    {submissionResult === "WON" ? (
      <Badge variant="success">Επιτυχία</Badge>
    ) : submissionResult === "LOST" ? (
      <Badge variant="destructive">Ανεπιτυχές</Badge>
    ) : null}
    {invitationIssued ? (
      <InvitationIssuedBadge relatedProcAdam={relatedProcAdam} compact />
    ) : null}
    {diavgeiaAda && diavgeiaUrl ? (
      <a
        href={diavgeiaUrl}
        target="_blank"
        rel="noreferrer"
        className="font-mono text-xs text-primary underline-offset-2 hover:underline"
      >
        ΑΔΑ {diavgeiaAda}
      </a>
    ) : null}
  </div>
);

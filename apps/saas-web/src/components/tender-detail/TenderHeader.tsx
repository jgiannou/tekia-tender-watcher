import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatDate, formatMoney } from "./format";
import { TenderStatusBar } from "./TenderStatusBar";
import {
  TenderPrimaryActions,
  type TenderDossierEntry,
  type TenderPrimaryAction,
} from "./TenderPrimaryActions";

type TenderHeaderProps = {
  recordType: string;
  title: string | null;
  authority: string | null;
  /** KIMDIS short description — shown as plain body text, no section label. */
  summaryDescription?: string | null;
  adam: string;
  budgetWithoutVat: number | null;
  budgetLabel?: string;
  submissionDate?: string | null;
  signedDate?: string | null;
  finalSubmissionDate?: string | null;
  publicUrl?: string | null;
  publicUrlLabel?: string;
  following: boolean;
  invitationIssued?: boolean;
  relatedProcAdam?: string | null;
  diavgeiaAda?: string | null;
  diavgeiaUrl?: string | null;
  /** Terminal submission outcome for status chips. */
  submissionResult?: "WON" | "LOST" | null;
  busy?: boolean;
  primaryAction?: TenderPrimaryAction | null;
  overflowAction?: TenderPrimaryAction | null;
  dossierEntry?: TenderDossierEntry | null;
  secondaryPdf?: {
    label: string;
    onClick?: () => void;
    href?: string | null;
  } | null;
  onBack: () => void;
  onUnfollow?: () => void;
  onDismiss?: () => void;
  dismissLabel?: string;
  onCreateDriveFolder?: (() => void) | null;
  driveUpgradeHref?: string | null;
  showDriveUpgradeHint?: boolean;
};

export const TenderHeader = ({
  recordType,
  title,
  authority,
  summaryDescription,
  adam,
  budgetWithoutVat,
  budgetLabel = "χωρίς ΦΠΑ",
  submissionDate,
  signedDate,
  finalSubmissionDate,
  publicUrl,
  publicUrlLabel,
  following,
  invitationIssued,
  relatedProcAdam,
  diavgeiaAda,
  diavgeiaUrl,
  submissionResult,
  busy,
  primaryAction,
  overflowAction,
  dossierEntry,
  secondaryPdf,
  onBack,
  onUnfollow,
  onDismiss,
  dismissLabel,
  onCreateDriveFolder,
  driveUpgradeHref,
  showDriveUpgradeHint,
}: TenderHeaderProps) => {
  const adamDisplay =
    adam.startsWith("TED:") || adam.startsWith("DIAVGEIA:")
      ? adam
      : `ΑΔΑΜ ${adam}`;

  const datePart = finalSubmissionDate
    ? `Προθεσμία ${formatDate(finalSubmissionDate)}`
    : formatDate(submissionDate || signedDate);

  const metaParts = [
    `${formatMoney(budgetWithoutVat)} ${budgetLabel}`,
    datePart,
    adamDisplay,
  ].filter(Boolean);

  return (
    <div className="space-y-4">
      <Button
        variant="ghost"
        size="sm"
        className="-ml-2 text-muted-foreground"
        onClick={onBack}
      >
        <ArrowLeft className="h-4 w-4" />
        Πίσω
      </Button>

      <TenderStatusBar
        recordType={recordType}
        following={following}
        invitationIssued={invitationIssued}
        relatedProcAdam={relatedProcAdam}
        diavgeiaAda={diavgeiaAda}
        diavgeiaUrl={diavgeiaUrl}
        submissionResult={submissionResult}
      />

      <div className="space-y-2">
        <h1 className="text-xl font-semibold leading-snug tracking-tight sm:text-2xl">
          {title || "—"}
        </h1>
        <p className="text-sm text-muted-foreground">{authority || "—"}</p>
        {summaryDescription?.trim() ? (
          <p className="max-w-3xl whitespace-pre-line text-sm leading-relaxed text-foreground/90">
            {summaryDescription.trim()}
          </p>
        ) : null}
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
          {metaParts.map((part, index) => (
            <span key={`${part}-${index}`} className="inline-flex items-center gap-2">
              {index > 0 ? (
                <span className="text-border" aria-hidden>
                  ·
                </span>
              ) : null}
              <span
                className={
                  index === 0
                    ? "font-medium tabular-nums text-foreground"
                    : index === metaParts.length - 1
                      ? "font-mono text-xs"
                      : undefined
                }
              >
                {part}
              </span>
            </span>
          ))}
          {publicUrl ? (
            <>
              <span className="text-border" aria-hidden>
                ·
              </span>
              <a
                href={publicUrl}
                target="_blank"
                rel="noreferrer"
                className="underline-offset-2 hover:text-foreground hover:underline"
              >
                {publicUrlLabel ?? "Επίσημη πηγή"}
              </a>
            </>
          ) : null}
        </p>
      </div>

      <TenderPrimaryActions
        busy={busy}
        primaryAction={primaryAction}
        overflowAction={overflowAction}
        dossierEntry={dossierEntry}
        secondaryPdf={secondaryPdf}
        following={following}
        onUnfollow={onUnfollow}
        onDismiss={onDismiss}
        dismissLabel={dismissLabel}
        onCreateDriveFolder={onCreateDriveFolder}
        driveUpgradeHref={driveUpgradeHref}
        showDriveUpgradeHint={showDriveUpgradeHint}
      />
    </div>
  );
};

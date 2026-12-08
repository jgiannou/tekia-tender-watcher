import { useEffect, useState } from "react";
import { useSessionContext } from "@/auth/SessionProvider";
import { EmptyState, ErrorState, PageSkeleton } from "@/components/states";
import { PageHeader } from "@/components/ui/page-header";
import { saasApi, type BuyerCalendar } from "@/lib/api";
import { cn } from "@/lib/utils";

export const BuyerCalendarPage = () => {
  const { activeOrganization, loading: sessionLoading } = useSessionContext();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [calendar, setCalendar] = useState<BuyerCalendar | null>(null);

  const load = async () => {
    if (!activeOrganization) {
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const result = await saasApi.getBuyerCalendar(activeOrganization.id);
      setCalendar(result.calendar);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Αποτυχία φόρτωσης ημερολογίου",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, [activeOrganization?.id]);

  if (sessionLoading || loading) return <PageSkeleton />;
  if (error) return <ErrorState description={error} onRetry={() => void load()} />;

  const buyers = calendar?.buyers ?? [];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Ημερολόγιο αγοραστών"
        description="Πότε δημοσιεύουν περισσότερο οι φορείς που ήδη βλέπετε στις ευκαιρίες σας — από ιστορικό ΚΗΜΔΗΣ."
      />

      {buyers.length === 0 ? (
        <EmptyState
          title="Δεν υπάρχουν ακόμα δεδομένα"
          description="Χρειάζονται matches σε ευκαιρίες με γνωστό αναθέτοντα φορέα. Τρέξτε αποθηκευμένες αναζητήσεις και ξαναελάτε."
        />
      ) : (
        <div className="space-y-3">
          <p className="text-sm text-muted-foreground">{calendar?.noteEl}</p>
          <ul className="space-y-3">
            {buyers.map((buyer) => {
              const peakLabels = buyer.months
                .filter((m) => buyer.peakMonths.includes(m.month))
                .map((m) => m.labelEl)
                .join(", ");
              return (
                <li
                  key={buyer.authority}
                  className="rounded-md border border-border/70 bg-card px-4 py-3"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h2 className="text-sm font-semibold text-foreground">
                      {buyer.authority}
                    </h2>
                    <div className="text-xs text-muted-foreground">
                      {buyer.totalActs} δημοσιεύσεις · {buyer.matchedInOrg} στις
                      ευκαιρίες σας
                      {peakLabels ? ` · αιχμή: ${peakLabels}` : ""}
                    </div>
                  </div>
                  <div
                    className="mt-3 grid grid-cols-12 gap-1"
                    role="img"
                    aria-label={`Εποχικότητα δημοσιεύσεων για ${buyer.authority}`}
                  >
                    {buyer.months.map((month) => (
                      <div key={month.month} className="space-y-1 text-center">
                        <div
                          className="mx-auto flex h-16 w-full items-end rounded-sm bg-muted/40 px-0.5"
                          title={`${month.labelEl}: ${month.count}`}
                        >
                          <div
                            className={cn(
                              "w-full rounded-sm",
                              month.intensity >= 0.7
                                ? "bg-primary"
                                : month.intensity > 0
                                  ? "bg-primary/45"
                                  : "bg-transparent",
                            )}
                            style={{
                              height: `${Math.max(
                                month.count > 0 ? 12 : 0,
                                Math.round(month.intensity * 100),
                              )}%`,
                            }}
                          />
                        </div>
                        <div className="text-[10px] text-muted-foreground">
                          {month.labelEl}
                        </div>
                      </div>
                    ))}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
};

import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import type { WorkflowThreadNode } from "@/lib/api";

type ThreadGraphProps = {
  nodes: WorkflowThreadNode[];
  className?: string;
};

/**
 * Compact thread strip for Παρακολουθούμενα / tender detail.
 * Search stays the discovery core — this only visualizes a followed thread.
 */
export const ThreadGraph = ({ nodes, className }: ThreadGraphProps) => {
  if (nodes.length === 0) return null;

  return (
    <nav
      aria-label="Νήμα διαγωνισμού"
      className={cn(
        "overflow-x-auto rounded-md border border-border/70 bg-muted/15 px-3 py-3",
        className,
      )}
    >
      <ol className="flex min-w-min items-stretch gap-0">
        {nodes.map((node, index) => {
          const href =
            node.adam && node.kind !== "EXPECTED"
              ? `/app/tenders/${node.kind === "REQ" ? "REQ" : node.kind === "PROC" ? "PROC" : node.kind === "AWRD" ? "AWRD" : "CONTRACT"}/${encodeURIComponent(node.adam)}`
              : null;
          const body = (
            <div
              className={cn(
                "min-w-[7.5rem] max-w-[10rem] rounded-md border px-2.5 py-2",
                node.status === "current" &&
                  "border-primary/50 bg-primary/10 shadow-sm shadow-primary/10",
                node.status === "done" && "border-border/80 bg-card",
                node.status === "expected" &&
                  "border-dashed border-border/70 bg-transparent text-muted-foreground",
              )}
            >
              <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                {node.kind === "EXPECTED" ? "Επόμενο" : node.kind}
                {node.isNew ? " · νέο" : ""}
              </div>
              <div className="mt-0.5 text-sm font-medium leading-snug">
                {node.labelEl}
              </div>
              {node.adam ? (
                <div className="mt-0.5 truncate font-mono text-[10px] text-muted-foreground">
                  {node.adam}
                </div>
              ) : null}
            </div>
          );

          return (
            <li key={node.id} className="flex items-center">
              {index > 0 ? (
                <span
                  className="mx-1 h-px w-4 shrink-0 bg-border sm:w-6"
                  aria-hidden
                />
              ) : null}
              {href ? (
                <Link
                  to={href}
                  className="block rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  aria-label={`${node.labelEl} ${node.adam ?? ""}`}
                >
                  {body}
                </Link>
              ) : (
                body
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

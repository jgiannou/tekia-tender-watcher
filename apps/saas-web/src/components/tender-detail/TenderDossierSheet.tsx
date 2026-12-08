import { Trash2 } from "lucide-react";
import { IconAction } from "@/components/IconAction";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

export type TenderDossierDocument = {
  id: string;
  name: string;
  version: number | null;
};

type TenderDossierSheetProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  documents: TenderDossierDocument[];
  busy?: boolean;
  onAdd: () => void;
  onRemove: (refId: string) => void;
};

/** Flat tender dossier — documents only, no empty section shells. */
export const TenderDossierSheet = ({
  open,
  onOpenChange,
  documents,
  busy,
  onAdd,
  onRemove,
}: TenderDossierSheetProps) => (
  <Sheet open={open} onOpenChange={onOpenChange}>
    <SheetContent>
      <SheetHeader>
        <SheetTitle>Φάκελος</SheetTitle>
      </SheetHeader>
      <div className="flex flex-1 flex-col gap-4 overflow-y-auto px-6 py-4">
        {documents.length === 0 ? (
          <Button
            className="w-full"
            variant="outline"
            disabled={busy}
            onClick={onAdd}
          >
            Προσθήκη εγγράφου
          </Button>
        ) : (
          <>
            <ul className="space-y-2">
              {documents.map((doc) => (
                <li
                  key={doc.id}
                  className="flex items-center justify-between gap-2 rounded-md border border-border/60 px-3 py-2 text-sm"
                >
                  <span className="flex min-w-0 items-center gap-2">
                    {doc.version != null ? (
                      <Badge variant="outline">v{doc.version}</Badge>
                    ) : null}
                    <span className="truncate">{doc.name}</span>
                  </span>
                  <IconAction
                    label={`Αφαίρεση ${doc.name}`}
                    disabled={busy}
                    onClick={() => onRemove(doc.id)}
                  >
                    <Trash2 />
                  </IconAction>
                </li>
              ))}
            </ul>
            <Button
              size="sm"
              variant="outline"
              disabled={busy}
              onClick={onAdd}
            >
              Προσθήκη
            </Button>
          </>
        )}
      </div>
    </SheetContent>
  </Sheet>
);

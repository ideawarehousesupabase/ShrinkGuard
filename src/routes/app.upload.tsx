import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Upload, FileText, CheckCircle2 } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/app/upload")({
  head: () => ({ meta: [{ title: "Data Upload — ShrinkGuard" }] }),
  component: DataUpload,
});

type Kind = "stock" | "sales" | "incident";

const types: { key: Kind; title: string; desc: string }[] = [
  { key: "stock", title: "Stock CSV", desc: "Current inventory levels by SKU and zone." },
  { key: "sales", title: "Sales CSV", desc: "Transaction-level sales history (last 90 days)." },
  { key: "incident", title: "Incident CSV", desc: "Reported shrink, loss and audit incidents." },
];

function UploadCard({ kind, title, desc }: { kind: Kind; title: string; desc: string }) {
  const ref = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<string | null>(null);

  return (
    <Card className="border-border bg-card p-6">
      <div className="flex items-center gap-3">
        <div className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary">
          <FileText className="h-5 w-5" />
        </div>
        <div>
          <h3 className="font-display text-base font-semibold">{title}</h3>
          <p className="text-xs text-muted-foreground">{desc}</p>
        </div>
      </div>
      <div
        className="mt-5 flex flex-col items-center justify-center rounded-lg border border-dashed border-border bg-secondary/40 px-6 py-10 text-center"
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          const f = e.dataTransfer.files?.[0];
          if (f) {
            setFile(f.name);
            toast.success(`${title} uploaded successfully`);
          }
        }}
      >
        {file ? (
          <div className="flex items-center gap-2 text-sm">
            <CheckCircle2 className="h-5 w-5 text-success" />
            <span className="font-medium">{file}</span>
          </div>
        ) : (
          <>
            <Upload className="h-8 w-8 text-muted-foreground" />
            <div className="mt-3 text-sm font-medium">Drop CSV here</div>
            <div className="text-xs text-muted-foreground">or click to browse</div>
          </>
        )}
        <input
          ref={ref}
          type="file"
          accept=".csv"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) {
              setFile(f.name);
              toast.success(`${title} uploaded successfully`);
            }
          }}
        />
        <Button
          variant="outline"
          size="sm"
          className="mt-4"
          onClick={() => ref.current?.click()}
        >
          {file ? "Replace file" : "Select file"}
        </Button>
      </div>
      <div className="mt-3 text-[11px] text-muted-foreground">
        MVP: files are referenced in-session only. No processing or storage.
      </div>
    </Card>
  );
}

function DataUpload() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold">Data Upload</h1>
        <p className="text-sm text-muted-foreground">
          Feed the risk engine with stock, sales and incident records.
        </p>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        {types.map((t) => (
          <UploadCard key={t.key} kind={t.key} title={t.title} desc={t.desc} />
        ))}
      </div>
    </div>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { heatmapZones } from "@/lib/mock-data";

export const Route = createFileRoute("/app/heatmap")({
  head: () => ({ meta: [{ title: "Risk Heatmap — ShrinkGuard" }] }),
  component: Heatmap,
});

const toneFor = (r: "Low" | "Medium" | "High") =>
  r === "High"
    ? "bg-destructive/80 text-destructive-foreground border-destructive"
    : r === "Medium"
      ? "bg-warning/80 text-warning-foreground border-warning"
      : "bg-success/70 text-success-foreground border-success";

function Heatmap() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold">Risk Heatmap</h1>
        <p className="text-sm text-muted-foreground">
          A bird's-eye view of where shrink risk concentrates in your store.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3 text-xs">
        <div className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-sm bg-success/70" /> Low Risk</div>
        <div className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-sm bg-warning/80" /> Medium Risk</div>
        <div className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-sm bg-destructive/80" /> High Risk</div>
      </div>

      <Card className="border-border bg-card p-6">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {heatmapZones.map((z) => (
            <div
              key={z.id}
              className={`flex aspect-square flex-col justify-between rounded-lg border p-4 shadow-sm ${toneFor(z.risk)}`}
            >
              <div className="text-xs uppercase tracking-wider opacity-80">Zone {z.id}</div>
              <div>
                <div className="font-display text-lg font-semibold">{z.label}</div>
                <div className="text-xs opacity-90">{z.risk} Risk</div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card className="border-border bg-card p-6">
        <h3 className="font-display text-base font-semibold">Summary</h3>
        <div className="mt-3 grid gap-3 sm:grid-cols-3 text-sm">
          <div className="rounded-md border border-border p-3">
            <div className="text-xs text-muted-foreground">High Risk Zones</div>
            <div className="font-display text-2xl font-bold text-destructive">
              {heatmapZones.filter((z) => z.risk === "High").length}
            </div>
          </div>
          <div className="rounded-md border border-border p-3">
            <div className="text-xs text-muted-foreground">Medium Risk Zones</div>
            <div className="font-display text-2xl font-bold text-warning">
              {heatmapZones.filter((z) => z.risk === "Medium").length}
            </div>
          </div>
          <div className="rounded-md border border-border p-3">
            <div className="text-xs text-muted-foreground">Low Risk Zones</div>
            <div className="font-display text-2xl font-bold text-success">
              {heatmapZones.filter((z) => z.risk === "Low").length}
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

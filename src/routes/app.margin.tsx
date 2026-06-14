import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { marginByZone, marginExposure, summaryStats } from "@/lib/mock-data";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { PoundSterling, Package, MapPin } from "lucide-react";

export const Route = createFileRoute("/app/margin")({
  head: () => ({ meta: [{ title: "Margin-at-Risk — ShrinkGuard" }] }),
  component: MarginAtRisk,
});

function MarginAtRisk() {
  const totalMargin = marginByZone.reduce((s, z) => s + z.margin, 0);
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold">Margin-at-Risk</h1>
        <p className="text-sm text-muted-foreground">Translate shrink into pounds of margin exposure.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="border-border bg-card p-6">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-lg bg-destructive/15 text-destructive">
              <PoundSterling className="h-5 w-5" />
            </div>
            <div className="text-xs uppercase tracking-wider text-muted-foreground">Total Margin At Risk</div>
          </div>
          <div className="mt-3 font-display text-3xl font-bold">£{summaryStats.totalMarginAtRisk.toLocaleString()}</div>
          <div className="mt-1 text-xs text-muted-foreground">Across all zones · last 30 days</div>
        </Card>
        <Card className="border-border bg-card p-6">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-lg bg-warning/20 text-warning">
              <Package className="h-5 w-5" />
            </div>
            <div className="text-xs uppercase tracking-wider text-muted-foreground">Top Risk Product</div>
          </div>
          <div className="mt-3 font-display text-2xl font-bold">Premium Leather Jacket</div>
          <div className="mt-1 text-xs text-muted-foreground">Risk score 92 · £3,200 exposure</div>
        </Card>
        <Card className="border-border bg-card p-6">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-lg bg-accent/20 text-accent-foreground">
              <MapPin className="h-5 w-5" />
            </div>
            <div className="text-xs uppercase tracking-wider text-muted-foreground">Top Risk Zone</div>
          </div>
          <div className="mt-3 font-display text-2xl font-bold">Zone E</div>
          <div className="mt-1 text-xs text-muted-foreground">£4,200 exposure · blind-spot adjacent</div>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="border-border bg-card p-6">
          <h3 className="font-display text-base font-semibold">Margin Exposure by Zone</h3>
          <p className="text-xs text-muted-foreground">£ at risk per zone</p>
          <ResponsiveContainer width="100%" height={260} className="mt-4">
            <BarChart data={marginByZone}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="zone" stroke="var(--color-muted-foreground)" fontSize={11} />
              <YAxis stroke="var(--color-muted-foreground)" fontSize={11} />
              <Tooltip
                formatter={(v: number) => `£${v.toLocaleString()}`}
                contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 8 }}
              />
              <Bar dataKey="margin" radius={[6, 6, 0, 0]}>
                {marginByZone.map((z, i) => (
                  <Cell
                    key={i}
                    fill={z.margin > 3000 ? "var(--color-destructive)" : z.margin > 1500 ? "var(--color-warning)" : "var(--color-chart-2)"}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="border-border bg-card p-6">
          <h3 className="font-display text-base font-semibold">Margin Exposure Trend</h3>
          <p className="text-xs text-muted-foreground">Last 6 months</p>
          <ResponsiveContainer width="100%" height={260} className="mt-4">
            <LineChart data={marginExposure}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="month" stroke="var(--color-muted-foreground)" fontSize={11} />
              <YAxis stroke="var(--color-muted-foreground)" fontSize={11} />
              <Tooltip
                formatter={(v: number) => `£${v.toLocaleString()}`}
                contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 8 }}
              />
              <Line type="monotone" dataKey="exposure" stroke="var(--color-chart-1)" strokeWidth={2.5} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <Card className="overflow-hidden border-border bg-card p-0">
        <div className="border-b border-border p-6">
          <h3 className="font-display text-base font-semibold">Margin At Risk by Zone</h3>
          <p className="text-xs text-muted-foreground">Total: £{totalMargin.toLocaleString()}</p>
        </div>
        <table className="w-full text-sm">
          <thead className="bg-muted/50 text-left text-xs uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="px-6 py-3">Zone</th>
              <th className="px-6 py-3">Margin At Risk</th>
              <th className="px-6 py-3">Share</th>
            </tr>
          </thead>
          <tbody>
            {marginByZone.map((z) => (
              <tr key={z.zone} className="border-t border-border">
                <td className="px-6 py-3 font-medium">{z.zone}</td>
                <td className="px-6 py-3 tabular-nums">£{z.margin.toLocaleString()}</td>
                <td className="px-6 py-3">
                  <div className="flex items-center gap-3">
                    <div className="h-1.5 w-40 overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full bg-primary"
                        style={{ width: `${(z.margin / totalMargin) * 100}%` }}
                      />
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {((z.margin / totalMargin) * 100).toFixed(1)}%
                    </span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Area,
  AreaChart,
} from "recharts";
import {
  marginExposure,
  recommendedActions,
  riskByTime,
  riskByZone,
  summaryStats,
  topRiskProducts,
} from "@/lib/mock-data";
import {
  AlertTriangle,
  ArrowUpRight,
  MapPin,
  PoundSterling,
  ShieldAlert,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/app/")({
  head: () => ({ meta: [{ title: "Dashboard — ShrinkGuard" }] }),
  component: Dashboard,
});

function StatCard({
  label,
  value,
  delta,
  icon: Icon,
  tone = "default",
}: {
  label: string;
  value: string;
  delta?: string;
  icon: React.ComponentType<{ className?: string }>;
  tone?: "default" | "warning" | "danger" | "accent";
}) {
  const toneCls = {
    default: "bg-primary/10 text-primary",
    warning: "bg-warning/15 text-warning",
    danger: "bg-destructive/15 text-destructive",
    accent: "bg-accent/15 text-accent-foreground",
  }[tone];
  return (
    <Card className="border-border bg-card p-6">
      <div className="flex items-start justify-between">
        <div className="text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
        <div className={`grid h-9 w-9 place-items-center rounded-lg ${toneCls}`}>
          <Icon className="h-4 w-4" />
        </div>
      </div>
      <div className="mt-3 font-display text-3xl font-bold">{value}</div>
      {delta && (
        <div className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
          <ArrowUpRight className="h-3 w-3 text-accent" />
          {delta}
        </div>
      )}
    </Card>
  );
}

function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold">Dashboard</h1>
        <p className="text-sm text-muted-foreground">Live snapshot of your store's risk and margin exposure.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Margin At Risk" value={`£${summaryStats.totalMarginAtRisk.toLocaleString()}`} delta="+8.2% vs last week" icon={PoundSterling} tone="danger" />
        <StatCard label="High Risk Products" value={String(summaryStats.highRiskProducts)} delta="3 new this week" icon={AlertTriangle} tone="warning" />
        <StatCard label="High Risk Zones" value={String(summaryStats.highRiskZones)} delta="Zones B, E, fitting rooms" icon={MapPin} tone="accent" />
        <StatCard label="Current Risk Level" value={summaryStats.currentRiskLevel} delta="Peak window: 3pm–7pm" icon={ShieldAlert} tone="warning" />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="border-border bg-card p-6 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="font-display text-base font-semibold">Margin Exposure</h3>
              <p className="text-xs text-muted-foreground">Last 6 months</p>
            </div>
            <Badge variant="outline">£ GBP</Badge>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={marginExposure}>
              <defs>
                <linearGradient id="exp" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--color-chart-2)" stopOpacity={0.5} />
                  <stop offset="100%" stopColor="var(--color-chart-2)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="month" stroke="var(--color-muted-foreground)" fontSize={12} />
              <YAxis stroke="var(--color-muted-foreground)" fontSize={12} />
              <Tooltip contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 8 }} />
              <Area type="monotone" dataKey="exposure" stroke="var(--color-chart-2)" strokeWidth={2} fill="url(#exp)" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card className="border-border bg-card p-6">
          <h3 className="font-display text-base font-semibold">Risk by Zone</h3>
          <p className="text-xs text-muted-foreground">Composite shrink score</p>
          <ResponsiveContainer width="100%" height={260} className="mt-4">
            <BarChart data={riskByZone}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="zone" stroke="var(--color-muted-foreground)" fontSize={11} />
              <YAxis stroke="var(--color-muted-foreground)" fontSize={11} />
              <Tooltip contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 8 }} />
              <Bar dataKey="risk" radius={[6, 6, 0, 0]} fill="var(--color-chart-1)" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="border-border bg-card p-6">
          <h3 className="font-display text-base font-semibold">Risk by Time</h3>
          <p className="text-xs text-muted-foreground">Hourly distribution</p>
          <ResponsiveContainer width="100%" height={220} className="mt-4">
            <LineChart data={riskByTime}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="time" stroke="var(--color-muted-foreground)" fontSize={11} />
              <YAxis stroke="var(--color-muted-foreground)" fontSize={11} />
              <Tooltip contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 8 }} />
              <Line type="monotone" dataKey="risk" stroke="var(--color-chart-4)" strokeWidth={2.5} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card className="border-border bg-card p-6 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-display text-base font-semibold">Top Risk Products</h3>
            <span className="text-xs text-muted-foreground">Top 5</span>
          </div>
          <div className="overflow-hidden rounded-md border border-border">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 text-left text-xs uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-4 py-2.5">Product</th>
                  <th className="px-4 py-2.5">Risk Score</th>
                  <th className="px-4 py-2.5">Severity</th>
                </tr>
              </thead>
              <tbody>
                {topRiskProducts.map((p) => (
                  <tr key={p.product} className="border-t border-border">
                    <td className="px-4 py-3 font-medium">{p.product}</td>
                    <td className="px-4 py-3">{p.score}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 w-24 overflow-hidden rounded-full bg-muted">
                          <div
                            className="h-full bg-destructive"
                            style={{ width: `${p.score}%` }}
                          />
                        </div>
                        <span className="text-xs text-muted-foreground">High</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      <Card className="border-border bg-card p-6">
        <h3 className="font-display text-base font-semibold">Recommended Actions</h3>
        <p className="text-xs text-muted-foreground">Ranked by expected margin saved</p>
        <ul className="mt-4 space-y-3">
          {recommendedActions.map((a, i) => (
            <li
              key={a}
              className="flex items-start gap-3 rounded-lg border border-border bg-secondary/30 p-3"
            >
              <div className="grid h-7 w-7 shrink-0 place-items-center rounded-md bg-accent text-xs font-semibold text-accent-foreground">
                {i + 1}
              </div>
              <div className="text-sm">{a}</div>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

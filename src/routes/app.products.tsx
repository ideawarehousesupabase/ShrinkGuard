import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useMemo, useState } from "react";
import { products } from "@/lib/mock-data";
import { Search } from "lucide-react";

export const Route = createFileRoute("/app/products")({
  head: () => ({ meta: [{ title: "Product Risk Analysis — ShrinkGuard" }] }),
  component: ProductRisk,
});

function ProductRisk() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");
  const [lvl, setLvl] = useState("all");

  const categories = useMemo(
    () => Array.from(new Set(products.map((p) => p.category))),
    [],
  );

  const filtered = products.filter(
    (p) =>
      (cat === "all" || p.category === cat) &&
      (lvl === "all" || p.level === lvl) &&
      (q === "" || p.name.toLowerCase().includes(q.toLowerCase())),
  );

  const levelTone = (l: string) =>
    l === "High"
      ? "bg-destructive/15 text-destructive border-destructive/30"
      : l === "Medium"
        ? "bg-warning/20 text-warning-foreground border-warning/40"
        : "bg-accent/15 text-accent-foreground border-accent/30";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold">Product Risk Analysis</h1>
        <p className="text-sm text-muted-foreground">SKU-level shrink risk across your catalogue.</p>
      </div>

      <Card className="border-border bg-card p-4">
        <div className="grid gap-3 md:grid-cols-[1fr_200px_200px]">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search products…"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select value={cat} onValueChange={setCat}>
            <SelectTrigger>
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map((c) => (
                <SelectItem key={c} value={c}>{c}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={lvl} onValueChange={setLvl}>
            <SelectTrigger>
              <SelectValue placeholder="Risk Level" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Risk Levels</SelectItem>
              <SelectItem value="High">High</SelectItem>
              <SelectItem value="Medium">Medium</SelectItem>
              <SelectItem value="Low">Low</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </Card>

      <Card className="overflow-hidden border-border bg-card p-0">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 text-left text-xs uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="px-4 py-3">Product Name</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Risk Level</th>
              <th className="px-4 py-3">Risk Score</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.name} className="border-t border-border">
                <td className="px-4 py-3 font-medium">{p.name}</td>
                <td className="px-4 py-3 text-muted-foreground">{p.category}</td>
                <td className="px-4 py-3">
                  <Badge variant="outline" className={levelTone(p.level)}>{p.level}</Badge>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="h-1.5 w-32 overflow-hidden rounded-full bg-muted">
                      <div
                        className={`h-full ${p.level === "High" ? "bg-destructive" : p.level === "Medium" ? "bg-warning" : "bg-accent"}`}
                        style={{ width: `${p.score}%` }}
                      />
                    </div>
                    <span className="tabular-nums">{p.score}</span>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={4} className="px-4 py-10 text-center text-muted-foreground">
                  No products match your filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

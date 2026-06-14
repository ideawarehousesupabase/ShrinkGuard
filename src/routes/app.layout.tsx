import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import {
  DoorOpen,
  DoorClosed,
  ShoppingCart,
  Package,
  Eye,
  Shirt,
  EyeOff,
  Trash2,
} from "lucide-react";

export const Route = createFileRoute("/app/layout")({
  head: () => ({ meta: [{ title: "Store Layout Builder — ShrinkGuard" }] }),
  component: LayoutBuilder,
});

type ElType = "entrance" | "exit" | "checkout" | "shelf" | "display" | "fitting" | "blind";

const palette: { type: ElType; label: string; icon: React.ComponentType<{ className?: string }>; tone: string }[] = [
  { type: "entrance", label: "Entrance", icon: DoorOpen, tone: "bg-accent/20 text-accent-foreground border-accent/40" },
  { type: "exit", label: "Exit", icon: DoorClosed, tone: "bg-primary/15 text-primary border-primary/30" },
  { type: "checkout", label: "Checkout", icon: ShoppingCart, tone: "bg-warning/20 text-warning-foreground border-warning/40" },
  { type: "shelf", label: "Shelf", icon: Package, tone: "bg-secondary text-secondary-foreground border-border" },
  { type: "display", label: "Display Area", icon: Eye, tone: "bg-secondary text-secondary-foreground border-border" },
  { type: "fitting", label: "Fitting Room", icon: Shirt, tone: "bg-secondary text-secondary-foreground border-border" },
  { type: "blind", label: "Blind Spot", icon: EyeOff, tone: "bg-destructive/15 text-destructive border-destructive/40" },
];

type Placed = { id: string; type: ElType; x: number; y: number };

function LayoutBuilder() {
  const [items, setItems] = useState<Placed[]>([
    { id: "1", type: "entrance", x: 20, y: 80 },
    { id: "2", type: "checkout", x: 70, y: 80 },
    { id: "3", type: "shelf", x: 30, y: 40 },
    { id: "4", type: "blind", x: 75, y: 30 },
  ]);
  const [dragType, setDragType] = useState<ElType | null>(null);
  const [dragId, setDragId] = useState<string | null>(null);

  const onCanvasDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    if (dragId) {
      setItems((arr) => arr.map((it) => (it.id === dragId ? { ...it, x, y } : it)));
      setDragId(null);
    } else if (dragType) {
      setItems((arr) => [...arr, { id: crypto.randomUUID(), type: dragType, x, y }]);
      setDragType(null);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold">Store Layout Builder</h1>
        <p className="text-sm text-muted-foreground">
          Drag elements onto the canvas to build your store's digital twin.
        </p>
      </div>
      <div className="grid gap-4 lg:grid-cols-[260px_1fr]">
        <Card className="border-border bg-card p-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Elements</div>
          <div className="mt-3 space-y-2">
            {palette.map((p) => (
              <div
                key={p.type}
                draggable
                onDragStart={() => {
                  setDragType(p.type);
                  setDragId(null);
                }}
                className={`flex cursor-grab items-center gap-2 rounded-md border px-3 py-2 text-sm active:cursor-grabbing ${p.tone}`}
              >
                <p.icon className="h-4 w-4" />
                {p.label}
              </div>
            ))}
          </div>
          <Button variant="outline" size="sm" className="mt-4 w-full" onClick={() => setItems([])}>
            <Trash2 className="mr-2 h-3.5 w-3.5" /> Clear canvas
          </Button>
        </Card>
        <Card className="border-border bg-card p-4">
          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={onCanvasDrop}
            className="relative aspect-[4/3] w-full overflow-hidden rounded-md border border-dashed border-border bg-[linear-gradient(var(--color-border)_1px,transparent_1px),linear-gradient(90deg,var(--color-border)_1px,transparent_1px)] bg-[size:32px_32px]"
          >
            {items.map((it) => {
              const meta = palette.find((p) => p.type === it.type)!;
              const Icon = meta.icon;
              return (
                <div
                  key={it.id}
                  draggable
                  onDragStart={() => {
                    setDragId(it.id);
                    setDragType(null);
                  }}
                  onDoubleClick={() => setItems((arr) => arr.filter((x) => x.id !== it.id))}
                  className={`absolute flex -translate-x-1/2 -translate-y-1/2 cursor-grab items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium shadow-sm active:cursor-grabbing ${meta.tone}`}
                  style={{ left: `${it.x}%`, top: `${it.y}%` }}
                  title="Drag to reposition · Double-click to delete"
                >
                  <Icon className="h-3.5 w-3.5" />
                  {meta.label}
                </div>
              );
            })}
            {items.length === 0 && (
              <div className="absolute inset-0 grid place-items-center text-sm text-muted-foreground">
                Drag elements from the left to start building
              </div>
            )}
          </div>
          <div className="mt-3 text-xs text-muted-foreground">
            Tip: drag to reposition, double-click to delete. MVP: layout lives in this session only.
          </div>
        </Card>
      </div>
    </div>
  );
}

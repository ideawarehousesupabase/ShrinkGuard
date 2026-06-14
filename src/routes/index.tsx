import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  ShieldCheck,
  LayoutGrid,
  TrendingUp,
  Target,
  Lightbulb,
  Layers,
  ArrowRight,
  Check,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ShrinkGuard Twin AI — Protect Margin. Not Just Merchandise." },
      {
        name: "description",
        content:
          "AI-powered retail shrinkage intelligence for small and medium retailers. Map your store, score your risk, defend your margin.",
      },
    ],
  }),
  component: Landing,
});

const features = [
  {
    icon: Target,
    title: "Product–Zone–Time Risk Analysis",
    desc: "Pinpoint exactly which SKUs are shrinking, where in the store, and during which hours.",
  },
  {
    icon: LayoutGrid,
    title: "Store Layout Digital Twin",
    desc: "Build a drag-and-drop twin of your floor plan and run risk simulations on top of it.",
  },
  {
    icon: TrendingUp,
    title: "Shrinkage Opportunity Scoring",
    desc: "Every aisle gets a score. Focus your team on the 20% of zones causing 80% of loss.",
  },
  {
    icon: ShieldCheck,
    title: "Margin-at-Risk Visibility",
    desc: "Translate shrink into the language that matters: pounds of margin slipping out the door.",
  },
  {
    icon: Lightbulb,
    title: "ROI-Based Recommendations",
    desc: "Get prioritized actions ranked by expected margin saved versus effort to implement.",
  },
  {
    icon: Layers,
    title: "Selective Protection Planning",
    desc: "Spend protection budget only where it pays back — no blanket tagging, no waste.",
  },
];

const steps = [
  { n: "01", t: "Upload retail data", d: "Stock, sales and incident CSVs in seconds." },
  { n: "02", t: "Create store layout", d: "Drag-and-drop your floor plan twin." },
  { n: "03", t: "Identify risk areas", d: "See product, zone and time risk scores." },
  { n: "04", t: "Protect profit", d: "Act on ROI-ranked recommendations." },
];

const pricing = [
  {
    name: "Starter",
    price: "£99",
    suffix: "/month",
    features: ["1 store", "Risk dashboard", "Layout twin", "Email support"],
  },
  {
    name: "Professional",
    price: "£299",
    suffix: "/month",
    highlight: true,
    features: ["1 store", "Full risk engine", "Margin-at-Risk", "Priority support"],
  },
  {
    name: "Multi-Store",
    price: "£499",
    suffix: "/store/month",
    features: ["Unlimited stores", "Benchmarking", "Custom layouts", "Dedicated CSM"],
  },
];

function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Nav */}
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link to="/" className="flex items-center gap-2">
            <div className="grid h-8 w-8 place-items-center rounded-md bg-primary text-primary-foreground">
              <ShieldCheck className="h-4 w-4" />
            </div>
            <span className="font-display text-lg font-semibold">ShrinkGuard</span>
            <span className="rounded-md bg-accent/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-accent-foreground">
              Twin AI
            </span>
          </Link>
          <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
            <a href="#features" className="hover:text-foreground">Features</a>
            <a href="#how" className="hover:text-foreground">How it works</a>
            <a href="#pricing" className="hover:text-foreground">Pricing</a>
          </nav>
          <div className="flex items-center gap-2">
            <Link to="/login">
              <Button variant="ghost" size="sm">Login</Button>
            </Link>
            <Link to="/register">
              <Button size="sm">Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_0%,oklch(0.72_0.16_165/0.18),transparent_70%)]" />
        <div className="mx-auto max-w-7xl px-6 pb-20 pt-20 md:pt-28">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Phase 1 — Retail Shrinkage Intelligence
            </div>
            <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-6xl">
              Protect Margin.
              <br />
              <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
                Not Just Merchandise.
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
              AI-powered retail shrinkage intelligence for small and medium retailers.
              Map your store, score your risk, defend your margin.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link to="/register">
                <Button size="lg" className="gap-2">
                  Get Started <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/login">
                <Button size="lg" variant="outline">Login</Button>
              </Link>
            </div>
          </div>

          {/* Hero preview card */}
          <div className="mx-auto mt-16 max-w-5xl">
            <Card className="overflow-hidden border-border/70 bg-card p-0 shadow-2xl shadow-primary/10">
              <div className="grid gap-0 md:grid-cols-4">
                {[
                  { l: "Margin at Risk", v: "£12,480" },
                  { l: "High Risk Products", v: "14" },
                  { l: "High Risk Zones", v: "3" },
                  { l: "Risk Level", v: "Elevated", accent: true },
                ].map((s) => (
                  <div key={s.l} className="border-b border-border p-6 md:border-b-0 md:border-r md:last:border-r-0">
                    <div className="text-xs uppercase tracking-wider text-muted-foreground">{s.l}</div>
                    <div className={`mt-2 font-display text-2xl font-semibold ${s.accent ? "text-warning" : ""}`}>{s.v}</div>
                  </div>
                ))}
              </div>
              <div className="grid gap-px bg-border md:grid-cols-12">
                {[12, 28, 44, 76, 32, 88, 54, 21, 67, 91, 38, 19].map((v, i) => (
                  <div key={i} className="flex h-32 items-end bg-card p-2">
                    <div
                      className={`w-full rounded-sm ${
                        v > 70 ? "bg-destructive/80" : v > 40 ? "bg-warning/80" : "bg-accent/80"
                      }`}
                      style={{ height: `${v}%` }}
                    />
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="border-t border-border bg-secondary/30 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <div className="text-sm font-semibold uppercase tracking-wider text-accent">Capabilities</div>
            <h2 className="mt-2 font-display text-4xl font-bold">Six innovations. One mission: defend margin.</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <Card key={f.title} className="group border-border bg-card p-6 transition hover:-translate-y-1 hover:border-accent/40 hover:shadow-lg">
                <div className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary group-hover:bg-accent/15 group-hover:text-accent-foreground">
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How */}
      <section id="how" className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <div className="text-sm font-semibold uppercase tracking-wider text-accent">How it works</div>
            <h2 className="mt-2 font-display text-4xl font-bold">From CSV to defended margin in four steps.</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-4">
            {steps.map((s) => (
              <div key={s.n} className="relative rounded-xl border border-border bg-card p-6">
                <div className="font-display text-3xl font-bold text-accent">{s.n}</div>
                <div className="mt-3 font-semibold">{s.t}</div>
                <div className="mt-1 text-sm text-muted-foreground">{s.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="border-t border-border bg-secondary/30 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <div className="text-sm font-semibold uppercase tracking-wider text-accent">Pricing</div>
            <h2 className="mt-2 font-display text-4xl font-bold">Simple plans. Predictable savings.</h2>
          </div>
          <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-3">
            {pricing.map((p) => (
              <Card
                key={p.name}
                className={`relative flex flex-col p-8 ${
                  p.highlight
                    ? "border-accent bg-card shadow-xl shadow-accent/10 ring-1 ring-accent/30"
                    : "border-border bg-card"
                }`}
              >
                {p.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
                    Most Popular
                  </div>
                )}
                <div className="font-display text-lg font-semibold">{p.name}</div>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="font-display text-4xl font-bold">{p.price}</span>
                  <span className="text-sm text-muted-foreground">{p.suffix}</span>
                </div>
                <ul className="mt-6 flex-1 space-y-3 text-sm">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-accent" />
                      <span className="text-muted-foreground">{f}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/register" className="mt-6">
                  <Button className="w-full" variant={p.highlight ? "default" : "outline"}>
                    Choose {p.name}
                  </Button>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="font-display text-4xl font-bold">Stop leaking margin. Start defending it.</h2>
          <p className="mt-4 text-muted-foreground">Spin up your store's digital twin in minutes.</p>
          <Link to="/register" className="mt-8 inline-block">
            <Button size="lg" className="gap-2">Get Started <ArrowRight className="h-4 w-4" /></Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 md:flex-row">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <ShieldCheck className="h-4 w-4 text-accent" />
            © {new Date().getFullYear()} ShrinkGuard Twin AI
          </div>
          <nav className="flex gap-6 text-sm text-muted-foreground">
            <a href="#features" className="hover:text-foreground">About</a>
            <a href="#pricing" className="hover:text-foreground">Pricing</a>
            <a href="mailto:hello@shrinkguard.app" className="hover:text-foreground">Contact</a>
            <Link to="/login" className="hover:text-foreground">Login</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}

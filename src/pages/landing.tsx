import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ThemeToggle } from "@/components/theme-toggle";

// TODO: Replace hero copy and features with your own Figma-to-code value proposition.
export function LandingPage() {
  return (
    <div className="min-h-dvh bg-[var(--color-background)]">
      <header className="border-b border-[var(--color-border)] bg-[var(--color-card)]/80 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
          <span className="font-semibold tracking-tight">Figma to Code</span>
          <nav className="flex items-center gap-2">
            <ThemeToggle />
            <Link to="/dashboard">
              <Button variant="ghost" size="sm">
                Dashboard
              </Button>
            </Link>
            <Link to="/dashboard">
              <Button size="sm">Get started</Button>
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-20 md:py-28">
        <section className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            From design to code,{" "}
            <span className="text-[var(--color-primary)]">faster</span>
          </h1>
          <p className="mt-6 text-lg text-[var(--color-muted-foreground)]">
            Turn Figma frames into clean React components. This starter gives you
            Vite, TypeScript, shadcn/ui, and Supabase—customize and ship.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link to="/dashboard">
              <Button size="lg" className="min-w-[140px]">
                Open dashboard
              </Button>
            </Link>
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
            >
              <Button size="lg" variant="outline" className="min-w-[140px]">
                View on GitHub
              </Button>
            </a>
          </div>
        </section>

        <section className="mt-24 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "Figma-first",
              description:
                "Connect your Figma file and pull design context, tokens, and structure into your codebase.",
            },
            {
              title: "React + Tailwind",
              description:
                "Generate components that match your stack: React, TypeScript, and Tailwind CSS with shadcn/ui.",
            },
            {
              title: "Supabase backend",
              description:
                "Auth, database, and storage ready. Add migrations and types, then build your product logic.",
            },
          ].map((item) => (
            <Card key={item.title} className="border-[var(--color-border)]">
              <CardHeader>
                <CardTitle className="text-lg">{item.title}</CardTitle>
                <CardDescription>{item.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </section>
      </main>

      <footer className="border-t border-[var(--color-border)] py-8">
        <div className="mx-auto max-w-6xl px-4 text-center text-sm text-[var(--color-muted-foreground)]">
          Figma to Code starter · Vite, React, TypeScript, shadcn/ui, Supabase
        </div>
      </footer>
    </div>
  );
}

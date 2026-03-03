import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ThemeToggle } from "@/components/theme-toggle";

// TODO: Replace with your dashboard layout and Figma-to-code workflow UI.
export function DashboardPage() {
  return (
    <div className="min-h-dvh bg-[var(--color-background)]">
      <header className="border-b border-[var(--color-border)]">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
          <Link to="/" className="font-semibold tracking-tight">
            Figma to Code
          </Link>
          <nav className="flex items-center gap-2">
            <ThemeToggle />
            <Link to="/">
              <Button variant="ghost" size="sm">
                Home
              </Button>
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-12">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="mt-1 text-[var(--color-muted-foreground)]">
          Your Figma-to-code workspace. Add project links, sync frames, and manage exports here.
        </p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Connect Figma</CardTitle>
              <CardDescription>
                Add a Figma file URL to pull design context and generate components.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button disabled>Coming soon</Button>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Supabase</CardTitle>
              <CardDescription>
                Configure env vars and run migrations. See BACKEND.md for setup.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link to="/">
                <Button variant="outline">Back to home</Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}

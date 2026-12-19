import { useState, type FormEvent } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, LogIn } from "lucide-react";

import { FormField } from "@/components/common/FormField";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ROLES, type RoleId } from "@/config/roles";
import { useFoodBridge } from "@/context/FoodBridgeContext";
import { PublicLayout } from "@/layouts/PublicLayout";
import { pageMeta } from "@/utils/seo";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: pageMeta(
      "Log in — FoodBridge AI",
      "Sign in to your FoodBridge AI workspace to coordinate surplus food donations and offers.",
    ),
  }),
  component: LoginPage,
});

const SELECTABLE_ROLES: RoleId[] = ["restaurant", "ngo", "buyer", "admin"];

function LoginPage() {
  const navigate = useNavigate();
  const { loginSession } = useFoodBridge();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<RoleId>("restaurant");
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    if (!email.trim() || !password.trim()) {
      setError("Please enter both your email address and password.");
      return;
    }
    loginSession({
      email: email.trim(),
      name: email.split("@")[0] || ROLES[role].label,
      organization: ROLES[role].label,
      role,
    });
    navigate({ to: ROLES[role].basePath });
  }

  return (
    <PublicLayout>
      <section className="mx-auto grid max-w-[1040px] items-center gap-10 px-4 py-12 md:grid-cols-2 md:px-8 md:py-16">
        <div className="hidden overflow-hidden rounded-3xl border shadow-ambient md:block">
          <img
            src="/images/hero-meals.jpg"
            alt="Fresh surplus meals prepared for pickup"
            className="aspect-[4/5] w-full object-cover"
          />
        </div>

        <Card className="p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <span className="inline-flex size-11 items-center justify-center rounded-xl bg-primary-soft text-primary-soft-foreground">
              <LogIn className="size-5" aria-hidden="true" />
            </span>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Welcome back</h1>
            <p className="text-sm text-muted-foreground">
              Sign in to access your FoodBridge AI dashboard.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <FormField label="Email address" required>
              {(control) => (
                <Input
                  {...control}
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@organization.org"
                />
              )}
            </FormField>

            <FormField label="Password" required>
              {(control) => (
                <Input
                  {...control}
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                />
              )}
            </FormField>

            <fieldset className="space-y-2">
              <legend className="text-sm font-semibold text-foreground">Workspace role</legend>
              <div className="grid grid-cols-2 gap-2">
                {SELECTABLE_ROLES.map((id) => {
                  const cfg = ROLES[id];
                  const active = role === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setRole(id)}
                      className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                        active
                          ? "border-secondary bg-secondary-soft text-secondary-soft-foreground"
                          : "bg-background text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      <cfg.icon className="size-4 shrink-0" aria-hidden="true" />
                      <span className="truncate">{cfg.label}</span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {error ? (
              <p className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
                {error}
              </p>
            ) : null}

            <Button type="submit" size="lg" className="w-full">
              Log in
              <ArrowRight aria-hidden="true" />
            </Button>
          </form>

          <p className="text-center text-sm text-muted-foreground">
            Don't have an account?{" "}
            <Link to="/register" className="font-semibold text-primary hover:underline">
              Create an account
            </Link>
          </p>
        </Card>
      </section>
    </PublicLayout>
  );
}

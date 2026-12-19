import { useState, type FormEvent } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, UserPlus } from "lucide-react";

import { FormField } from "@/components/common/FormField";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ROLES, type RoleId } from "@/config/roles";
import { useFoodBridge } from "@/context/FoodBridgeContext";
import { PublicLayout } from "@/layouts/PublicLayout";
import { pageMeta } from "@/utils/seo";

export const Route = createFileRoute("/register")({
  head: () => ({
    meta: pageMeta(
      "Register — FoodBridge AI",
      "Register your restaurant, NGO, or buyer account on FoodBridge AI.",
    ),
  }),
  component: RegisterPage,
});

const REGISTER_ROLES: RoleId[] = ["restaurant", "ngo", "buyer"];

function RegisterPage() {
  const navigate = useNavigate();
  const { loginSession } = useFoodBridge();
  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<RoleId>("ngo");
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    if (!name.trim() || !email.trim() || !password.trim() || !location.trim()) {
      setError("Please fill in all required fields.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    loginSession({
      email: email.trim(),
      name: name.trim(),
      organization: organization.trim() || ROLES[role].label,
      role,
    });
    navigate({ to: ROLES[role].basePath });
  }

  return (
    <PublicLayout>
      <section className="mx-auto grid max-w-[1040px] items-center gap-10 px-4 py-12 md:grid-cols-2 md:px-8 md:py-16">
        <div className="hidden overflow-hidden rounded-3xl border shadow-ambient md:block">
          <img
            src="/images/meal-biryani.jpg"
            alt="Packed vegetable biryani boxes ready for rescue"
            className="aspect-[4/5] w-full object-cover"
          />
        </div>

        <Card className="p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <span className="inline-flex size-11 items-center justify-center rounded-xl bg-secondary-soft text-secondary-soft-foreground">
              <UserPlus className="size-5" aria-hidden="true" />
            </span>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Create account</h1>
            <p className="text-sm text-muted-foreground">
              Join FoodBridge AI to donate surplus meals, request pickups, or browse offers.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <fieldset className="space-y-2">
              <legend className="text-sm font-semibold text-foreground">I am registering as</legend>
              <div className="grid grid-cols-3 gap-2">
                {REGISTER_ROLES.map((id) => {
                  const cfg = ROLES[id];
                  const active = role === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setRole(id)}
                      className={`flex flex-col items-center gap-1.5 rounded-xl border px-2 py-2.5 text-xs font-semibold transition-colors ${
                        active
                          ? "border-primary bg-primary-soft text-primary-soft-foreground"
                          : "bg-background text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      <cfg.icon className="size-4" aria-hidden="true" />
                      <span>{cfg.label}</span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <div className="grid gap-4 sm:grid-cols-2">
              <FormField label="Full name" required>
                {(control) => (
                  <Input
                    {...control}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Rivera"
                  />
                )}
              </FormField>
              <FormField label="Organisation">
                {(control) => (
                  <Input
                    {...control}
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder={role === "ngo" ? "Community Kitchen" : "Kitchen or store name"}
                  />
                )}
              </FormField>
            </div>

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

            <FormField label="Pickup / service area" required>
              {(control) => (
                <Input
                  {...control}
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g., Riverside District"
                />
              )}
            </FormField>

            <FormField label="Password" required>
              {(control) => (
                <Input
                  {...control}
                  type="password"
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 6 characters"
                />
              )}
            </FormField>

            {error ? (
              <p className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
                {error}
              </p>
            ) : null}

            <Button type="submit" size="lg" className="w-full">
              Create account
              <ArrowRight aria-hidden="true" />
            </Button>
          </form>

          <p className="text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link to="/login" className="font-semibold text-primary hover:underline">
              Log in
            </Link>
          </p>
        </Card>
      </section>
    </PublicLayout>
  );
}

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata = { title: "Inloggen" };

// Statische demo-login. Links het merkpaneel (brand + dot-grid + glow), rechts
// het formulier. Het formulier post naar "/" zodat de demo zonder backend werkt.
export default function LoginPage() {
  return (
    <div className="login-canvas flex min-h-dvh items-center justify-center p-4 sm:p-6">
      <div className="hero-glow grid w-full max-w-4xl overflow-hidden rounded-3xl border border-border bg-card md:grid-cols-2">
        <div className="login-brand relative hidden min-h-[520px] flex-col justify-between p-8 text-white md:flex">
          <div className="login-brand-dots absolute inset-0" aria-hidden="true" />
          <div className="login-brand-glow absolute -left-20 -top-20 h-80 w-80" aria-hidden="true" />
          <div className="relative flex items-center gap-3">
            <Image src="/fctwente-logo.svg" alt="FC Twente" width={63} height={80} className="h-12 w-auto" priority />
            <div className="leading-none">
              <div className="text-base font-semibold uppercase italic tracking-tight" style={{ fontFamily: "var(--font-display)" }}>
                FC Twente
              </div>
              <div className="mt-1 text-[11px] font-medium uppercase tracking-[0.12em] text-white/60">Cockpit</div>
            </div>
          </div>
          <div className="relative">
            <div className="page-title !text-white">
              Alles wat de club
              <br />
              beweegt, op één plek.
            </div>
            <p className="mt-4 max-w-sm text-sm text-white/70">
              Ticketing, seizoenkaarten, fanshop en hospitality in één rustig overzicht. Demo van de Cockpit Design Kit; fictieve data.
            </p>
          </div>
          <div className="relative text-[11px] text-white/50">Cockpit Design Kit · demo</div>
        </div>

        <div className="flex flex-col justify-center p-8 sm:p-10">
          <div className="mb-8 flex items-center gap-3 md:hidden">
            <Image src="/fctwente-logo.svg" alt="FC Twente" width={63} height={80} className="h-10 w-auto" priority />
            <div className="text-base font-semibold uppercase italic tracking-tight" style={{ fontFamily: "var(--font-display)" }}>
              FC Twente Cockpit
            </div>
          </div>
          <h1 className="text-2xl font-bold tracking-tight">Welkom terug</h1>
          <p className="mt-1 text-sm text-muted-foreground">Log in met je clubaccount.</p>

          <form action="/" method="get" className="mt-8 space-y-4">
            <label className="block space-y-1.5">
              <span className="text-sm font-medium">E-mail</span>
              <input
                type="email"
                name="email"
                defaultValue="sanne@voorbeeld.nl"
                className="h-11 w-full rounded-lg border border-border bg-card px-3 text-sm placeholder:text-muted-foreground focus-visible:border-brand"
              />
            </label>
            <label className="block space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Wachtwoord</span>
                <span className="text-xs font-medium text-brand">Vergeten?</span>
              </div>
              <input
                type="password"
                name="password"
                defaultValue="demo-demo"
                className="h-11 w-full rounded-lg border border-border bg-card px-3 text-sm focus-visible:border-brand"
              />
            </label>
            <label className="flex items-center gap-2 text-sm text-muted-foreground">
              <input type="checkbox" className="size-4 accent-brand" defaultChecked />
              Ingelogd blijven
            </label>
            <button
              type="submit"
              className="group flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-brand text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              Inloggen
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-muted-foreground">
            Demo: elke invoer werkt.{" "}
            <Link href="/" className="font-medium text-brand hover:underline">
              Direct naar het dashboard
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

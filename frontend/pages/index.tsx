import Link from "next/link"
import { Rocket, Zap, ShieldCheck } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground grid-pattern">
      <header className="relative z-10 max-w-7xl mx-auto px-6 py-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
            <div className="h-4 w-4 rounded bg-primary-foreground" />
          </div>
          <span className="font-mono text-xl font-semibold tracking-tight">NovaVantix</span>
        </div>
        <nav className="flex items-center gap-8">
          <a
            href="#features"
            className="text-muted-foreground hover:text-foreground transition-colors text-sm font-medium tracking-wide"
          >
            Features
          </a>
          <Link
            href="/login"
            className="px-6 py-2.5 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200 text-sm font-medium tracking-wide"
          >
            Login
          </Link>
        </nav>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-6 py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="space-y-8">
            <div className="space-y-6">
              <h1 className="text-5xl lg:text-7xl font-bold tracking-tighter text-balance leading-[1.05]">
                Ship faster with <span className="text-muted-foreground">Projects & Tasks</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed max-w-lg">
                NovaVantix streamlines planning and execution with role‑aware access, real‑time updates, and a clean
                workspace your whole team can trust. Organize projects, track tasks, and move work forward—without the noise.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/login"
                className="px-8 py-4 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200 font-medium text-center tracking-wide"
              >
                Login to get started
              </Link>
              <a
                href="#features"
                className="px-8 py-4 rounded-lg border border-border hover:bg-accent transition-all duration-200 font-medium text-center tracking-wide"
              >
                Learn more
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="relative rounded-2xl border border-border bg-card p-8 shadow-2xl backdrop-blur-sm">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="h-3 w-32 bg-muted rounded-full" />
                  <div className="h-3 w-20 bg-muted rounded-full" />
                </div>
                <div className="space-y-4">
                  <div className="h-12 bg-muted/50 rounded-lg border border-border/50" />
                  <div className="h-12 bg-muted/50 rounded-lg border border-border/50" />
                  <div className="h-12 bg-muted/50 rounded-lg border border-border/50" />
                </div>
                <div className="flex gap-3">
                  <div className="h-8 w-24 bg-primary/20 rounded-md border border-primary/30" />
                  <div className="h-8 w-20 bg-muted/50 rounded-md border border-border/50" />
                </div>
                {/* faux footer */}
                <div className="mt-4 flex items-center gap-2 text-muted-foreground/80">
                  <div className="h-2 w-2 rounded-full bg-primary/60" />
                  <div className="h-2 w-2 rounded-full bg-primary/40" />
                  <div className="h-2 w-2 rounded-full bg-primary/20" />
                </div>
              </div>
            </div>

            <div className="absolute -inset-6 bg-primary/5 rounded-3xl blur-3xl -z-10" />
            <div className="absolute -top-4 -right-4 w-32 h-32 bg-primary/10 rounded-full blur-2xl -z-10" />
            <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-accent/20 rounded-full blur-2xl -z-10" />
          </div>
        </div>
      </main>

      <section id="features" className="relative z-10 max-w-7xl mx-auto px-6 py-24">
        <div className="space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-3xl lg:text-5xl font-bold tracking-tight">Why NovaVantix?</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
              Built for teams who value clarity and speed—NovaVantix brings tasks, projects, and permissions together in a
              secure, elegant workspace.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="group p-8 rounded-2xl border border-border bg-card hover:bg-accent/30 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5">
              <div className="space-y-6">
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20">
                  <Zap className="h-6 w-6 text-primary" />
                </div>
                <div className="space-y-3">
                  <h3 className="text-xl font-semibold tracking-tight">Effortless planning</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Create projects in seconds, assign tasks instantly, and stay focused with a clean, distraction‑free UI.
                  </p>
                </div>
              </div>
            </div>

            <div className="group p-8 rounded-2xl border border-border bg-card hover:bg-accent/30 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5">
              <div className="space-y-6">
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20">
                  <Rocket className="h-6 w-6 text-primary" />
                </div>
                <div className="space-y-3">
                  <h3 className="text-xl font-semibold tracking-tight">Fast, real‑time updates</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Optimistic UI and instant feedback keep your team moving—no page refreshes required.
                  </p>
                </div>
              </div>
            </div>

            <div className="group p-8 rounded-2xl border border-border bg-card hover:bg-accent/30 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5">
              <div className="space-y-6">
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20">
                  <ShieldCheck className="h-6 w-6 text-primary" />
                </div>
                <div className="space-y-3">
                  <h3 className="text-xl font-semibold tracking-tight">Secure by design</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    JWT‑based auth and role controls ensure only the right people see and change what matters.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="relative z-10 border-t border-border mt-24">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="h-6 w-6 rounded bg-primary/20 border border-primary/30" />
              <span className="font-mono text-sm font-medium tracking-wide">NovaVantix</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} NovaVantix. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

import { Button } from "@/components/ui/button";
import { ArrowRight, LogIn, Mail, Zap, CheckSquare, Users, Zap as ZapIcon } from "lucide-react";

/**
 * How It Works Page - Simple step-by-step flow
 * Design: Light theme with clear visual progression
 */

export default function HowItWorks() {
  const steps = [
    {
      number: "1",
      icon: LogIn,
      title: "Log in to Operon",
      description: "Create your account and set up your workspace in seconds.",
      details: [
        "Sign up with email",
        "Create a secure password",
        "Invite team members",
      ],
    },
    {
      number: "2",
      icon: Mail,
      title: "Connect your email inbox",
      description: "Securely sync Gmail, Outlook, Yahoo, or custom IMAP accounts.",
      details: [
        "No password sharing required",
        "OAuth for Gmail and Outlook",
        "App Passwords for Yahoo",
        "Custom IMAP/SMTP support",
      ],
    },
    {
      number: "3",
      icon: Zap,
      title: "Add your AI provider",
      description: "Choose OpenAI, Claude, or Gemini for AI-powered features.",
      details: [
        "Set your API key securely",
        "Configure monthly spend limits",
        "Select your preferred model",
      ],
    },
    {
      number: "4",
      icon: CheckSquare,
      title: "Create or extract tasks",
      description: "Manually create tasks or let AI extract them from emails.",
      details: [
        "Manual task creation",
        "AI-powered extraction",
        "Set priorities and due dates",
        "Add descriptions and notes",
      ],
    },
    {
      number: "5",
      icon: Users,
      title: "Assign tasks and track progress",
      description: "Assign work to team members and monitor completion.",
      details: [
        "Assign to team members",
        "Track status in real-time",
        "View activity feed",
        "Monitor team productivity",
      ],
    },
    {
      number: "6",
      icon: ZapIcon,
      title: "Automate workflows with integrations",
      description: "Connect Slack, Google Sheets, Stripe, and 50+ other tools.",
      details: [
        "Send notifications to Slack",
        "Export to Google Sheets",
        "Sync with CRM systems",
        "Custom webhooks available",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-background to-background pointer-events-none" />

        <div className="container relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6" style={{ fontFamily: "Poppins, sans-serif", color: "#000000" }}>
                How It Works
              </h1>
              <p className="text-xl mb-8" style={{ color: "#ffffff" }}>
                Simple step-by-step setup. Get up and running in minutes, not days. Full control over your data and workflows.
              </p>
            </div>
            <div className="hidden md:block">
              <img src="/images/hero-background.png" alt="How It Works" className="w-full h-auto rounded-lg shadow-2xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="space-y-16">
            {steps.map((step, idx) => (
              <div key={idx} className="grid md:grid-cols-2 gap-12 items-center">
                <div className={idx % 2 === 1 ? "md:order-2" : ""}>
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-14 h-14 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <span className="text-2xl font-bold text-primary">{step.number}</span>
                    </div>
                    <div>
                      <h2 className="text-3xl font-bold mb-2" style={{ fontFamily: "Poppins, sans-serif" }}>
                        {step.title}
                      </h2>
                      <p className="text-muted-foreground">{step.description}</p>
                    </div>
                  </div>

                  <ul className="space-y-3 ml-18">
                    {step.details.map((detail, didx) => (
                      <li key={didx} className="flex gap-3">
                        <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                        <span className="text-foreground">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={idx % 2 === 1 ? "md:order-1" : ""}>
                  <div className="glass-card p-12 h-80 flex items-center justify-center bg-gradient-to-br from-blue-50 to-background">
                    <step.icon className="w-32 h-32 text-primary/20" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 md:py-32 bg-secondary/30">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "Poppins, sans-serif" }}>
              From Setup to Productivity
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              See the value immediately
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            {[
              { time: "5 minutes", milestone: "Account created and team invited" },
              { time: "10 minutes", milestone: "Email account connected and syncing" },
              { time: "15 minutes", milestone: "AI provider configured with spend limits" },
              { time: "20 minutes", milestone: "First tasks created and assigned" },
              { time: "30 minutes", milestone: "Integrations connected and workflows running" },
            ].map((item, idx) => (
              <div key={idx} className="flex gap-6 mb-8 last:mb-0">
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-bold text-primary">{idx + 1}</span>
                  </div>
                  {idx < 4 && <div className="w-1 h-12 bg-border mt-2" />}
                </div>
                <div className="pb-8">
                  <p className="font-bold text-primary mb-1">{item.time}</p>
                  <p className="text-foreground">{item.milestone}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Benefits */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "Poppins, sans-serif" }}>
              Why This Approach Works
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                title: "Immediate Value",
                description: "See results from day one. No lengthy implementation required.",
              },
              {
                title: "Full Control",
                description: "You own your API keys, data, and integrations. No lock-in.",
              },
              {
                title: "Scalable",
                description: "Start simple, add complexity as your team grows.",
              },
            ].map((benefit, idx) => (
              <div key={idx} className="glass-card p-8 text-center">
                <h3 className="font-bold text-lg mb-3">{benefit.title}</h3>
                <p className="text-muted-foreground">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-32 bg-secondary/30">
        <div className="container">
          <div className="glass-card p-12 text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6" style={{ fontFamily: "Poppins, sans-serif" }}>
              Ready to Get Started?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Follow these simple steps and start managing your business more efficiently.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
                Get Started <ArrowRight className="w-4 h-4" />
              </Button>
              <Button size="lg" variant="outline" className="border-border hover:bg-secondary">
                Request a Demo
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

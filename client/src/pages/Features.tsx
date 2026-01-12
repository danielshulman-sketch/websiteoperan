import { Button } from "@/components/ui/button";
import { CheckCircle2, ArrowRight, Mail, CheckSquare, Zap, Users, Lock, BarChart3, Sparkles, Clock } from "lucide-react";

/**
 * Features Page - Comprehensive feature showcase
 * Design: Light theme with professional B2B messaging
 * Focus: Clarity, control, efficiency, and trust
 */

export default function Features() {
  const mainFeatures = [
    {
      icon: Mail,
      title: "Email Management",
      description: "Securely connect and intelligently manage all your email accounts in one place",
      details: [
        "Connect Gmail, Outlook, Yahoo, or custom IMAP servers",
        "Automatic email-to-task conversion with AI",
        "Smart email classification and prioritization",
        "Draft generation in your voice",
        "Real-time email sync with configurable intervals",
      ],
    },
    {
      icon: CheckSquare,
      title: "Smart Task Management",
      description: "Create, assign, and track tasks with full team visibility",
      details: [
        "Create tasks manually or from emails",
        "Set priorities (Low, Medium, High) and due dates",
        "Assign tasks to team members",
        "Track task status (Pending, In Progress, Completed)",
        "Filter and organize by status and priority",
      ],
    },
    {
      icon: Zap,
      title: "AI Assistance",
      description: "AI-powered email drafting, classification, and task extraction with full cost control",
      details: [
        "Support for OpenAI, Anthropic Claude, and Google Gemini",
        "Flexible API key management",
        "Monthly spend limit controls",
        "Model selection and configuration",
        "Cost-efficient automation with gpt-4o-mini",
      ],
    },
    {
      icon: Users,
      title: "Team & Admin Controls",
      description: "User roles, task assignment, activity tracking, and complete admin oversight",
      details: [
        "Assign tasks to team members",
        "Admin dashboard for team oversight",
        "Activity feed for transparency",
        "Real-time task synchronization",
        "Role-based access control (Member, Manager, Admin)",
      ],
    },
  ];

  const advancedFeatures = [
    {
      icon: Lock,
      title: "Enterprise Security",
      description: "Your data is secure with encrypted storage and privacy-first design",
    },
    {
      icon: BarChart3,
      title: "Admin Analytics",
      description: "Track team productivity and workflow metrics",
    },
    {
      icon: Sparkles,
      title: "AI Automation",
      description: "Automated workflows reduce manual work and increase efficiency",
    },
    {
      icon: Clock,
      title: "Auto-Sync",
      description: "Configurable email sync intervals keep you always up-to-date",
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-background to-background pointer-events-none" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="container relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6" style={{ fontFamily: "Poppins, sans-serif", color: "#000000" }}>
                Powerful Features for Modern Teams
              </h1>
              <p className="text-lg mb-8" style={{ color: "#ffffff" }}>
                Everything you need to automate workflows, manage emails intelligently, and scale your operations without friction. Built for clarity, control, and efficiency.
              </p>
            </div>
            <div className="hidden md:block">
              <img src="/images/feature-automation.png" alt="Features" className="w-full h-auto rounded-lg shadow-2xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Main Features */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="space-y-16">
            {mainFeatures.map((feature, idx) => (
              <div key={idx} className="grid md:grid-cols-2 gap-12 items-center">
                <div className={idx % 2 === 1 ? "md:order-2" : ""}>
                  <div className="flex items-start gap-4 mb-6">
                    <div className="p-3 bg-primary/20 rounded-lg">
                      <feature.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h2 className="text-3xl font-bold mb-2" style={{ fontFamily: "Poppins, sans-serif", color: "#000000" }}>
                        {feature.title}
                      </h2>
                      <p style={{ color: "#000000" }}>{feature.description}</p>
                    </div>
                  </div>

                  <ul className="space-y-3">
                    {feature.details.map((detail, didx) => (
                      <li key={didx} className="flex gap-3">
                        <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <span style={{ color: "#000000" }}>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={idx % 2 === 1 ? "md:order-1" : ""}>
                  <div className="glass-card p-4 h-96 flex items-center justify-center overflow-hidden">
                    <img src={["/images/feature-automation.png", "/images/feature-collaboration.png", "/images/feature-integrations.png", "/images/hero-background.png"][idx % 4]} alt={feature.title} className="w-full h-full object-cover rounded-lg" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Advanced Features Grid */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-transparent via-blue-900/5 to-transparent">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "Poppins, sans-serif", color: "#000000" }}>
              Advanced Capabilities
            </h2>
            <p className="text-lg max-w-2xl mx-auto" style={{ color: "#000000" }}>
              Built for scale with enterprise-grade features
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {advancedFeatures.map((feature, idx) => (
              <div key={idx} className="glass-card p-6 hover:bg-white/15 transition-smooth group">
                <div className="p-3 bg-primary/20 rounded-lg w-fit mb-4 group-hover:bg-primary/30 transition-smooth">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-bold mb-2" style={{ color: "#000000" }}>{feature.title}</h3>
                <p className="text-sm" style={{ color: "#000000" }}>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "Poppins, sans-serif", color: "#000000" }}>
              How Operan Compares
            </h2>
            <p className="text-lg" style={{ color: "#000000" }}>
              More flexible, more transparent, more powerful
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-4 px-4 font-bold" style={{ color: "#ffffff" }}>Feature</th>
                  <th className="text-center py-4 px-4 font-bold" style={{ color: "#ffffff" }}>Operan</th>
                  <th className="text-center py-4 px-4 font-bold" style={{ color: "#ffffff" }}>Competitor A</th>
                  <th className="text-center py-4 px-4 font-bold" style={{ color: "#ffffff" }}>Competitor B</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { feature: "Multi-AI Provider Support", operan: true, a: false, b: false },
                  { feature: "Email Integration (Gmail, Outlook, Yahoo, IMAP)", operan: true, a: true, b: false },
                  { feature: "Team Task Assignment", operan: true, a: true, b: true },
                  { feature: "Admin Dashboard", operan: true, a: false, b: true },
                  { feature: "Activity Feed & Monitoring", operan: true, a: false, b: false },
                  { feature: "Transparent API Key Management", operan: true, a: false, b: false },
                  { feature: "Spend Limit Controls", operan: true, a: false, b: true },
                  { feature: "Custom IMAP/SMTP Support", operan: true, a: false, b: false },
                  { feature: "Immediate Availability", operan: true, a: false, b: true },
                ].map((row, idx) => (
                  <tr key={idx} className="border-b border-border hover:bg-white/5 transition-smooth">
                    <td className="py-4 px-4" style={{ color: "#ffffff" }}>{row.feature}</td>
                    <td className="text-center py-4 px-4">
                      {row.operan ? (
                        <CheckCircle2 className="w-5 h-5 text-primary mx-auto" />
                      ) : (
                        <div className="w-5 h-5 border-2 border-border rounded mx-auto" />
                      )}
                    </td>
                    <td className="text-center py-4 px-4">
                      {row.a ? (
                        <CheckCircle2 className="w-5 h-5 text-primary mx-auto" />
                      ) : (
                        <div className="w-5 h-5 border-2 border-border rounded mx-auto" />
                      )}
                    </td>
                    <td className="text-center py-4 px-4">
                      {row.b ? (
                        <CheckCircle2 className="w-5 h-5 text-primary mx-auto" />
                      ) : (
                        <div className="w-5 h-5 border-2 border-border rounded mx-auto" />
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="glass-card p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6" style={{ fontFamily: "Poppins, sans-serif" }}>
              Ready to Experience the Difference?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Start your free trial and see how Operan can transform your team's workflow.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
                Start Free Trial <ArrowRight className="w-4 h-4" />
              </Button>
              <Button size="lg" variant="outline" className="border-border hover:bg-card">
                Schedule Demo
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

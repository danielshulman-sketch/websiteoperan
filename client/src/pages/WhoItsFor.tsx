import { Button } from "@/components/ui/button";
import { ArrowRight, Building2, Briefcase, BarChart3, Users } from "lucide-react";

/**
 * Who It's For Page - Target audience segments
 * Design: Light theme with audience-specific value propositions
 */

export default function WhoItsFor() {
  const audiences = [
    {
      icon: Building2,
      title: "Small & Medium Businesses",
      description: "Reduce chaos and improve visibility across your operations",
      challenges: [
        "Emails scattered across inboxes",
        "Tasks tracked in multiple places",
        "Limited visibility into team workload",
        "Manual coordination between tools",
      ],
      solution: [
        "Centralized dashboard for all tasks",
        "Email sync with automatic task extraction",
        "Real-time team visibility",
        "Integrated workflows without context switching",
      ],
    },
    {
      icon: Briefcase,
      title: "Agencies & Service Businesses",
      description: "Manage client work, emails, and team tasks in one place",
      challenges: [
        "Multiple client projects to track",
        "Client emails mixed with internal communication",
        "Difficult to track project progress",
        "Time tracking and billing challenges",
      ],
      solution: [
        "Project-based task organization",
        "Client email integration and management",
        "Progress tracking and reporting",
        "Integration with billing and CRM tools",
      ],
    },
    {
      icon: BarChart3,
      title: "Operations Teams",
      description: "Centralize workflows and eliminate manual coordination",
      challenges: [
        "Cross-team coordination overhead",
        "Manual status updates and reporting",
        "Inefficient email management",
        "Lack of audit trail and accountability",
      ],
      solution: [
        "Unified task management across teams",
        "Automated reporting and status updates",
        "Secure email handling and classification",
        "Activity monitoring and audit logs",
      ],
    },
    {
      icon: Users,
      title: "Team Leaders & Managers",
      description: "Oversee multiple workflows and track team productivity",
      challenges: [
        "Limited visibility into team capacity",
        "Difficulty prioritizing work",
        "Scattered communication channels",
        "Hard to identify bottlenecks",
      ],
      solution: [
        "Dashboard overview of all team tasks",
        "Priority management and workload balancing",
        "Centralized communication hub",
        "Real-time insights into team performance",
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
                Built for Growing Teams
              </h1>
              <p className="text-xl mb-8" style={{ color: "#ffffff" }}>
                From small businesses to mid-market operations, Operan replaces chaos with clarity. Designed for teams that demand control and transparency.
              </p>
            </div>
            <div className="hidden md:block">
              <img src="/images/feature-collaboration.png" alt="Who It's For" className="w-full h-auto rounded-lg shadow-2xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Audience Segments */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="space-y-20">
            {audiences.map((audience, idx) => (
              <div key={idx} className="grid md:grid-cols-2 gap-12 items-center">
                <div className={idx % 2 === 1 ? "md:order-2" : ""}>
                  <div className="flex items-start gap-4 mb-6">
                    <audience.icon className="w-12 h-12 text-primary flex-shrink-0" />
                    <div>
                      <h2 className="text-3xl font-bold mb-2" style={{ fontFamily: "Poppins, sans-serif" }}>
                        {audience.title}
                      </h2>
                      <p className="text-lg text-muted-foreground">{audience.description}</p>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8 mt-8">
                    <div>
                      <h4 className="font-bold mb-4 text-red-600">Challenges</h4>
                      <ul className="space-y-2">
                        {audience.challenges.map((challenge, cidx) => (
                          <li key={cidx} className="flex gap-2 text-sm text-muted-foreground">
                            <span className="text-red-500 flex-shrink-0">✕</span>
                            <span>{challenge}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-bold mb-4 text-green-600">Operon Solution</h4>
                      <ul className="space-y-2">
                        {audience.solution.map((solution, sidx) => (
                          <li key={sidx} className="flex gap-2 text-sm text-foreground">
                            <span className="text-green-500 flex-shrink-0">✓</span>
                            <span>{solution}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className={idx % 2 === 1 ? "md:order-1" : ""}>
                  <div className="glass-card p-12 h-96 flex items-center justify-center bg-gradient-to-br from-blue-50 to-background">
                    <audience.icon className="w-32 h-32 text-primary/20" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Common Benefits */}
      <section className="py-20 md:py-32 bg-secondary/30">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "Poppins, sans-serif" }}>
              Benefits for Every Team
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Regardless of your team size or industry
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Reduced Chaos",
                description: "Replace scattered tools with one unified dashboard",
              },
              {
                title: "Better Visibility",
                description: "Real-time insights into team workload and progress",
              },
              {
                title: "Saved Time",
                description: "Eliminate manual coordination and context switching",
              },
              {
                title: "Improved Control",
                description: "Secure, auditable, and compliant operations",
              },
            ].map((benefit, idx) => (
              <div key={idx} className="glass-card p-6">
                <h3 className="font-bold text-lg mb-2">{benefit.title}</h3>
                <p className="text-muted-foreground text-sm">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "Poppins, sans-serif" }}>
              Real-World Use Cases
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              {
                title: "Marketing Agency",
                description: "Manage client campaigns, track deliverables, and coordinate team tasks in one place. Sync emails with project tasks and integrate with Slack for real-time updates.",
              },
              {
                title: "E-Commerce Operations",
                description: "Handle customer emails, manage order fulfillment tasks, and track inventory. Automate task creation from customer inquiries and integrate with Stripe for payment tracking.",
              },
              {
                title: "Consulting Firm",
                description: "Organize client work, manage project timelines, and track billable hours. Centralize client communication and integrate with CRM and billing tools.",
              },
              {
                title: "HR Department",
                description: "Manage hiring workflows, onboarding tasks, and employee communications. Track recruitment progress and automate task assignments based on email triggers.",
              },
            ].map((useCase, idx) => (
              <div key={idx} className="glass-card p-8">
                <h3 className="font-bold text-lg mb-3">{useCase.title}</h3>
                <p className="text-muted-foreground">{useCase.description}</p>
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
              Is Operon Right for Your Team?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              If your team struggles with scattered emails, disconnected tools, and manual coordination, Operon is built for you.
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

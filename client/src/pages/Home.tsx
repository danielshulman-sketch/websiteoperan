import { Button } from "@/components/ui/button";
import { ArrowRight, BarChart3, Mail, CheckSquare, Zap, Users, Lock, Shield } from "lucide-react";

/**
 * Home Page - Professional B2B SaaS positioning
 * Design: Light theme with clean layout, trust-focused messaging
 * Tone: Professional, confident, clear - enterprise-grade but approachable
 */

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-background to-background pointer-events-none" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100/30 rounded-full blur-3xl pointer-events-none" />

        <div className="container relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 text-foreground" style={{ fontFamily: "Poppins, sans-serif" }}>
                Your business command centre.
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Tasks, email, AI, and integrations — all in one place. Replace messy inboxes, scattered task lists, and disconnected tools with a single, secure dashboard.
              </p>
              <div className="flex gap-4 flex-wrap">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
                  Get Started <ArrowRight className="w-4 h-4" />
                </Button>
                <Button size="lg" variant="outline" className="border-border hover:bg-secondary">
                  Request a Demo
                </Button>
              </div>
            </div>
            <div className="hidden md:block">
              <img src="/images/hero-background.png" alt="Operon Dashboard" className="w-full rounded-lg shadow-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* Key Features Grid */}
      <section className="py-20 md:py-32 bg-secondary/30">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "Poppins, sans-serif" }}>
              Everything Your Team Needs
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Designed for clarity, control, and efficiency
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: BarChart3,
                title: "Central Dashboard",
                description: "View pending, in-progress, urgent, and completed tasks at a glance. Real-time visibility into team workflows.",
              },
              {
                icon: Mail,
                title: "Email Management",
                description: "Securely connect Gmail, Outlook, Yahoo, or custom IMAP accounts. No password sharing required.",
              },
              {
                icon: Zap,
                title: "AI Assistance",
                description: "AI-powered email drafting, classification, and task extraction. Full cost control with spend limits.",
              },
              {
                icon: CheckSquare,
                title: "Task Management",
                description: "Create, assign, and track tasks with priorities and due dates. Built for team collaboration.",
              },
              {
                icon: Users,
                title: "Team Controls",
                description: "User roles, task assignment, activity tracking, and admin oversight. Designed for growing teams.",
              },
              {
                icon: Lock,
                title: "Enterprise Security",
                description: "Encrypted API key storage, secure OAuth integrations, and role-based access control.",
              },
            ].map((feature, idx) => (
              <div key={idx} className="glass-card p-6 hover:shadow-md transition-smooth">
                <feature.icon className="w-8 h-8 text-primary mb-4" />
                <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "Poppins, sans-serif" }}>
              Simple Setup, Immediate Value
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Get up and running in minutes, not days
            </p>
          </div>

          <div className="grid md:grid-cols-6 gap-4 max-w-4xl mx-auto">
            {[
              { step: "1", title: "Log in", desc: "Create your account" },
              { step: "2", title: "Connect email", desc: "Gmail, Outlook, or IMAP" },
              { step: "3", title: "Add AI", desc: "OpenAI, Claude, or Gemini" },
              { step: "4", title: "Create tasks", desc: "Manual or from emails" },
              { step: "5", title: "Assign work", desc: "To your team members" },
              { step: "6", title: "Automate", desc: "With integrations" },
            ].map((item, idx) => (
              <div key={idx} className="text-center">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-3">
                  <span className="font-bold text-primary text-lg">{item.step}</span>
                </div>
                <h4 className="font-bold mb-1">{item.title}</h4>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who It's For */}
      <section className="py-20 md:py-32 bg-secondary/30">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "Poppins, sans-serif" }}>
              Built for Growing Teams
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From small businesses to mid-market operations
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Small & Medium Businesses",
                description: "Reduce chaos and improve visibility across your operations",
              },
              {
                title: "Agencies",
                description: "Manage client work, emails, and team tasks in one place",
              },
              {
                title: "Operations Teams",
                description: "Centralize workflows and eliminate manual coordination",
              },
              {
                title: "Team Leaders",
                description: "Oversee multiple workflows and track team productivity",
              },
            ].map((item, idx) => (
              <div key={idx} className="glass-card p-6">
                <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Security */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6" style={{ fontFamily: "Poppins, sans-serif" }}>
                Enterprise-Grade Security
              </h2>
              <p className="text-muted-foreground mb-8">
                Your data is your business. We treat it accordingly with industry-standard security practices.
              </p>
              <ul className="space-y-4">
                {[
                  "Encrypted API key storage",
                  "Secure OAuth integrations",
                  "Role-based access control",
                  "User activity monitoring",
                  "Email access without password sharing",
                  "No data sold or shared",
                ].map((item, idx) => (
                  <li key={idx} className="flex gap-3">
                    <Shield className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-card p-8 h-96 flex items-center justify-center bg-gradient-to-br from-blue-50 to-background">
              <Lock className="w-32 h-32 text-primary/20" />
            </div>
          </div>
        </div>
      </section>

      {/* Integrations */}
      <section className="py-20 md:py-32 bg-secondary/30">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "Poppins, sans-serif" }}>
              Connect Your Tools
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Integrate with 50+ tools including Slack, Google Sheets, Stripe, and more
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {[
              { name: "Communication", tools: "Slack, Email" },
              { name: "Productivity", tools: "Google Sheets, Notion, Airtable" },
              { name: "Payments", tools: "Stripe, PayPal" },
              { name: "CRM", tools: "GoHighLevel, Kajabi" },
              { name: "Scheduling", tools: "Calendly, Google Calendar" },
              { name: "AI Providers", tools: "OpenAI, Claude, Gemini" },
            ].map((category, idx) => (
              <div key={idx} className="glass-card p-6 text-center">
                <h4 className="font-bold mb-2">{category.name}</h4>
                <p className="text-sm text-muted-foreground">{category.tools}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "Poppins, sans-serif" }}>
              Trusted by Growing Teams
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              See what teams are saying about Operon
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                quote: "Operon has transformed how we manage our operations. What used to take hours now takes minutes.",
                author: "Sarah Johnson",
                role: "Operations Manager",
                company: "Tech Startup Inc.",
              },
              {
                quote: "The AI-powered email management alone has saved us countless hours. It's a game-changer for our agency.",
                author: "Michael Chen",
                role: "Agency Owner",
                company: "Digital Solutions Co.",
              },
              {
                quote: "Security and control were our top priorities. Operon delivers both without compromising on ease of use.",
                author: "Emily Rodriguez",
                role: "CEO",
                company: "Enterprise Services Ltd.",
              },
            ].map((testimonial, idx) => (
              <div key={idx} className="glass-card p-8">
                <p className="text-muted-foreground mb-6 italic">\"{ testimonial.quote }\"</p>
                <div>
                  <p className="font-bold">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  <p className="text-sm text-primary">{testimonial.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-secondary/30">
        <div className="container">
          <div className="glass-card p-12 text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6" style={{ fontFamily: "Poppins, sans-serif" }}>
              Ready to Simplify Your Operations?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Join teams that are replacing chaos with clarity. Start your free trial today—no credit card required.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
                Start Free Trial <ArrowRight className="w-4 h-4" />
              </Button>
              <Button size="lg" variant="outline" className="border-border hover:bg-secondary">
                Schedule a Demo
              </Button>
            </div>
            <p className="text-sm text-muted-foreground mt-6">30-day free trial • No credit card required • Cancel anytime</p>
          </div>
        </div>
      </section>
    </div>
  );
}

import { Button } from "@/components/ui/button";
import { ArrowRight, Mail, CheckCircle2, Zap, Users, BarChart3, Lock, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";

/**
 * Design Philosophy: Modern Minimalist with Depth
 * - Dark navy background with bright blue accents
 * - Glassmorphic cards with backdrop blur
 * - Asymmetric layouts with staggered animations
 * - Typography: Poppins (bold) + Inter (body)
 * - Motion: Smooth scroll-triggered animations
 */

export default function Home() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* Navigation Header */}
      <header className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <nav className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <img src="/images/operan-logo.png" alt="Operan Logo" className="h-8 w-auto" />
            <span className="text-lg font-bold text-foreground">Operan</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-smooth">Features</a>
            <a href="#integrations" className="text-sm text-muted-foreground hover:text-foreground transition-smooth">Integrations</a>
            <a href="#pricing" className="text-sm text-muted-foreground hover:text-foreground transition-smooth">Pricing</a>
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">Get Started</Button>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pb-32 overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-background to-background pointer-events-none" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />

        <div className="container relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left: Logo and Value Prop */}
            <div className="flex flex-col justify-center">
              <div className="mb-8 animate-fade-in" style={{ animationDelay: "0.1s" }}>
                <img src="/images/operan-logo.png" alt="Operan" className="h-24 w-auto mb-8" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight" style={{ fontFamily: "Poppins, sans-serif" }}>
                Organize. Automate.{" "}
                <span className="gradient-text">Scale.</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8 max-w-lg">
                Operan is an AI-powered task management and email automation platform that helps teams scale execution without friction. Automate workflows, manage emails with intelligence, and focus on what matters.
              </p>
              <div className="flex gap-4">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
                  Start Free Trial <ArrowRight className="w-4 h-4" />
                </Button>
                <Button size="lg" variant="outline" className="border-border hover:bg-card">
                  Watch Demo
                </Button>
              </div>
            </div>

            {/* Right: Hero Image */}
            <div className="relative h-96 md:h-full min-h-96 animate-fade-in" style={{ animationDelay: "0.3s" }}>
              <div className="glass-card p-8 h-full flex items-center justify-center overflow-hidden">
                <img 
                  src="/images/hero-background.png" 
                  alt="Operan Platform" 
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 md:py-32 relative">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "Poppins, sans-serif" }}>
              Powerful Features for Modern Teams
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Everything you need to automate workflows, manage emails intelligently, and scale your operations
            </p>
          </div>

          {/* Feature Cards Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {/* Feature 1: Email Intelligence */}
            <div className="glass-card p-8 hover:bg-white/15 transition-smooth group">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/20 rounded-lg group-hover:bg-primary/30 transition-smooth">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2" style={{ fontFamily: "Poppins, sans-serif" }}>Email Intelligence</h3>
                  <p className="text-muted-foreground">
                    AI-powered email classification, automatic task extraction, and intelligent drafting. Connect Gmail, Outlook, Yahoo, or custom IMAP servers.
                  </p>
                </div>
              </div>
            </div>

            {/* Feature 2: Task Management */}
            <div className="glass-card p-8 hover:bg-white/15 transition-smooth group">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/20 rounded-lg group-hover:bg-primary/30 transition-smooth">
                  <CheckCircle2 className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2" style={{ fontFamily: "Poppins, sans-serif" }}>Smart Task Management</h3>
                  <p className="text-muted-foreground">
                    Create, assign, and track tasks with priorities and due dates. Admin dashboard for team oversight and task assignment.
                  </p>
                </div>
              </div>
            </div>

            {/* Feature 3: AI Automation */}
            <div className="glass-card p-8 hover:bg-white/15 transition-smooth group">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/20 rounded-lg group-hover:bg-primary/30 transition-smooth">
                  <Zap className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2" style={{ fontFamily: "Poppins, sans-serif" }}>Multi-AI Support</h3>
                  <p className="text-muted-foreground">
                    Choose your AI provider: OpenAI, Anthropic Claude, or Google Gemini. Full control over API keys and spend limits.
                  </p>
                </div>
              </div>
            </div>

            {/* Feature 4: Team Collaboration */}
            <div className="glass-card p-8 hover:bg-white/15 transition-smooth group">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/20 rounded-lg group-hover:bg-primary/30 transition-smooth">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2" style={{ fontFamily: "Poppins, sans-serif" }}>Team Collaboration</h3>
                  <p className="text-muted-foreground">
                    Assign tasks to team members, sync across email and calendar, and maintain team alignment with real-time updates.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Feature Highlight Images */}
          <div className="grid md:grid-cols-3 gap-8">
            <div className="glass-card p-6 overflow-hidden">
              <img src="/images/feature-automation.png" alt="AI Automation" className="w-full h-48 object-cover rounded-lg mb-4" />
              <h4 className="font-bold mb-2">Automation Workflows</h4>
              <p className="text-sm text-muted-foreground">Email to task extraction with AI intelligence</p>
            </div>
            <div className="glass-card p-6 overflow-hidden">
              <img src="/images/feature-collaboration.png" alt="Team Collaboration" className="w-full h-48 object-cover rounded-lg mb-4" />
              <h4 className="font-bold mb-2">Team Sync</h4>
              <p className="text-sm text-muted-foreground">Real-time collaboration and task assignment</p>
            </div>
            <div className="glass-card p-6 overflow-hidden">
              <img src="/images/feature-integrations.png" alt="Integrations" className="w-full h-48 object-cover rounded-lg mb-4" />
              <h4 className="font-bold mb-2">Integrations</h4>
              <p className="text-sm text-muted-foreground">Connect your favorite tools seamlessly</p>
            </div>
          </div>
        </div>
      </section>

      {/* Integrations Section */}
      <section id="integrations" className="py-20 md:py-32 relative bg-gradient-to-b from-transparent via-blue-900/5 to-transparent">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "Poppins, sans-serif" }}>
              Connect Your Favorite Tools
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Operan integrates with the tools you already use. Automate workflows across your entire tech stack.
            </p>
          </div>

          <div className="glass-card p-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {["Gmail", "Outlook", "Slack", "Google Sheets", "Stripe", "Notion", "Airtable", "Zoom"].map((tool) => (
                <div key={tool} className="p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-smooth">
                  <p className="font-semibold text-foreground">{tool}</p>
                </div>
              ))}
            </div>
            <div className="text-center mt-8">
              <p className="text-muted-foreground">And many more integrations coming soon</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 md:py-32 relative">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "Poppins, sans-serif" }}>
              Get Started in Minutes
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Simple setup, powerful automation. From zero to productive in under 15 minutes.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: "1", title: "Sign In", desc: "Create your account with email and password" },
              { step: "2", title: "Connect Email", desc: "Link Gmail, Outlook, or custom IMAP" },
              { step: "3", title: "Setup AI", desc: "Add your preferred AI provider key" },
              { step: "4", title: "Start Automating", desc: "Create tasks and enable integrations" },
            ].map((item, idx) => (
              <div key={idx} className="relative">
                <div className="glass-card p-6 text-center">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                    <span className="text-lg font-bold text-primary">{item.step}</span>
                  </div>
                  <h4 className="font-bold mb-2">{item.title}</h4>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
                {idx < 3 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-0.5 bg-gradient-to-r from-primary to-transparent" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Security & Trust Section */}
      <section className="py-20 md:py-32 relative bg-gradient-to-b from-transparent via-blue-900/5 to-transparent">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6" style={{ fontFamily: "Poppins, sans-serif" }}>
                Enterprise-Grade Security
              </h2>
              <div className="space-y-4">
                {[
                  { icon: Lock, title: "Encrypted Storage", desc: "All API keys and credentials encrypted at rest" },
                  { icon: Sparkles, title: "Privacy First", desc: "Your data is yours. We never train on your content." },
                  { icon: BarChart3, title: "Admin Controls", desc: "Full visibility and control over team activities" },
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="p-2 bg-primary/20 rounded-lg h-fit">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">{item.title}</h4>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="glass-card p-8 h-96 flex items-center justify-center">
              <div className="text-center">
                <Lock className="w-16 h-16 text-primary/50 mx-auto mb-4" />
                <p className="text-muted-foreground">Enterprise-grade security and compliance</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 md:py-32 relative">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "Poppins, sans-serif" }}>
              Simple, Transparent Pricing
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Start free, scale as you grow. No hidden fees.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Starter", price: "Free", features: ["Up to 3 users", "Email sync", "Basic task management", "Community support"] },
              { name: "Professional", price: "$29", period: "/month", features: ["Up to 10 users", "All Starter features", "AI automation", "Integrations", "Priority support"], highlight: true },
              { name: "Enterprise", price: "Custom", features: ["Unlimited users", "All features", "Custom integrations", "Dedicated support", "SLA guarantee"] },
            ].map((plan, idx) => (
              <div key={idx} className={`glass-card p-8 ${plan.highlight ? "ring-2 ring-primary" : ""}`}>
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-primary">{plan.price}</span>
                  {plan.period && <span className="text-muted-foreground">{plan.period}</span>}
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, fidx) => (
                    <li key={fidx} className="flex gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button className={plan.highlight ? "w-full bg-primary hover:bg-primary/90 text-primary-foreground" : "w-full border-border hover:bg-card"} variant={plan.highlight ? "default" : "outline"}>
                  Get Started
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/20 via-background to-blue-900/10 pointer-events-none" />
        <div className="container relative z-10">
          <div className="glass-card p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6" style={{ fontFamily: "Poppins, sans-serif" }}>
              Ready to Scale Your Operations?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join teams that are automating their workflows and scaling without friction. Start your free trial today.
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

      {/* Footer */}
      <footer className="border-t border-border py-12 bg-gradient-to-b from-background to-blue-900/5">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <img src="/images/operan-logo.png" alt="Operan" className="h-6 w-auto" />
                <span className="font-bold">Operan</span>
              </div>
              <p className="text-sm text-muted-foreground">AI-powered task management and email automation for teams.</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#features" className="hover:text-foreground transition-smooth">Features</a></li>
                <li><a href="#pricing" className="hover:text-foreground transition-smooth">Pricing</a></li>
                <li><a href="#" className="hover:text-foreground transition-smooth">Documentation</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-smooth">About</a></li>
                <li><a href="#" className="hover:text-foreground transition-smooth">Blog</a></li>
                <li><a href="#" className="hover:text-foreground transition-smooth">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-smooth">Privacy</a></li>
                <li><a href="#" className="hover:text-foreground transition-smooth">Terms</a></li>
                <li><a href="#" className="hover:text-foreground transition-smooth">Security</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 Operan. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
}

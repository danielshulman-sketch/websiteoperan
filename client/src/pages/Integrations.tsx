import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";

/**
 * Integrations Page - Showcase all integrations and connected services
 * Design: Dark theme with integration cards and category grouping
 */

export default function Integrations() {
  const integrationCategories = [
    {
      name: "Email & Communication",
      description: "Connect your email and messaging platforms",
      integrations: [
        { name: "Gmail", description: "Full IMAP/SMTP support with App Passwords" },
        { name: "Outlook", description: "Microsoft 365 and personal accounts" },
        { name: "Yahoo Mail", description: "App Password authentication" },
        { name: "Custom IMAP/SMTP", description: "Any email provider with IMAP/SMTP" },
        { name: "Slack", description: "Send notifications and updates to Slack" },
      ],
    },
    {
      name: "Productivity & Collaboration",
      description: "Integrate with your favorite productivity tools",
      integrations: [
        { name: "Google Sheets", description: "Export tasks and data to Google Sheets" },
        { name: "Notion", description: "Sync tasks with Notion databases" },
        { name: "Airtable", description: "Connect to Airtable for advanced tracking" },
        { name: "Google Calendar", description: "Sync tasks with calendar events" },
        { name: "Outlook Calendar", description: "Microsoft calendar integration" },
      ],
    },
    {
      name: "Scheduling & Meetings",
      description: "Manage meetings and scheduling seamlessly",
      integrations: [
        { name: "Zoom", description: "Schedule and track Zoom meetings" },
        { name: "Calendly", description: "Integrate scheduling links" },
        { name: "Google Meet", description: "Embed meeting links in tasks" },
      ],
    },
    {
      name: "Payments & Commerce",
      description: "Connect payment and commerce platforms",
      integrations: [
        { name: "Stripe", description: "Track payment-related tasks and invoices" },
        { name: "PayPal", description: "Monitor payment transactions" },
      ],
    },
    {
      name: "Marketing & CRM",
      description: "Integrate with marketing and CRM tools",
      integrations: [
        { name: "Mailchimp", description: "Sync email campaigns and contacts" },
        { name: "MailerLite", description: "Manage email lists and campaigns" },
        { name: "GoHighLevel", description: "Connect to your CRM workflows" },
        { name: "Kajabi", description: "Integrate course and membership data" },
      ],
    },
    {
      name: "AI & Automation",
      description: "Choose your preferred AI provider",
      integrations: [
        { name: "OpenAI", description: "GPT-4, GPT-4o-mini, and other models" },
        { name: "Anthropic Claude", description: "Claude 3 and latest models" },
        { name: "Google Gemini", description: "Google's latest AI models" },
      ],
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
                Connect Your Entire Tech Stack
              </h1>
              <p className="text-lg mb-8" style={{ color: "#ffffff" }}>
                Operan integrates with 50+ tools and services. Connect the platforms you already use and automate your entire workflow seamlessly.
              </p>
            </div>
            <div className="hidden md:block">
              <img src="/images/feature-integrations.png" alt="Integrations" className="w-full h-auto rounded-lg shadow-2xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Integration Categories */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="space-y-16">
            {integrationCategories.map((category, idx) => (
              <div key={idx}>
                <div className="mb-8">
                  <h2 className="text-2xl md:text-3xl font-bold mb-2" style={{ fontFamily: "Poppins, sans-serif", color: "#000000" }}>
                    {category.name}
                  </h2>
                  <p style={{ color: "#000000" }}>{category.description}</p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {category.integrations.map((integration, iidx) => (
                    <div key={iidx} className="glass-card p-6 hover:bg-white/15 transition-smooth group">
                      <div className="flex items-start gap-3 mb-3">
                        <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5 group-hover:scale-110 transition-smooth" />
                        <h3 className="font-bold text-lg" style={{ color: "#000000" }}>{integration.name}</h3>
                      </div>
                      <p className="text-sm" style={{ color: "#000000" }}>{integration.description}</p>
                    </div>
                  ))}
                </div>

                {idx < integrationCategories.length - 1 && (
                  <div className="my-12 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How Integrations Work */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-transparent via-blue-900/5 to-transparent">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "Poppins, sans-serif" }}>
              How Integrations Work
            </h2>
            <p className="text-lg max-w-2xl mx-auto" style={{ color: "#ffffff" }}>
              Simple OAuth authentication and API key management
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                title: "Choose Integration",
                description: "Browse our integration marketplace and select the tools you want to connect",
              },
              {
                step: "2",
                title: "Authenticate",
                description: "Use OAuth or API keys to securely connect your accounts",
              },
              {
                step: "3",
                title: "Automate",
                description: "Set up workflows and let Operan handle the rest",
              },
            ].map((item, idx) => (
              <div key={idx} className="glass-card p-8 text-center">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                  <span className="text-lg font-bold text-primary">{item.step}</span>
                </div>
                <h3 className="font-bold mb-2 text-lg" style={{ color: "#000000" }}>{item.title}</h3>
                <p className="text-sm" style={{ color: "#ffffff" }}>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Integration Benefits */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6" style={{ fontFamily: "Poppins, sans-serif" }}>
                Why Integrate with Operan?
              </h2>
              <ul className="space-y-4">
                {[
                  "Eliminate manual data entry and repetitive tasks",
                  "Keep all your tools in sync automatically",
                  "Reduce context switching between applications",
                  "Scale your workflows without additional headcount",
                  "Improve team productivity and collaboration",
                  "Maintain data consistency across platforms",
                ].map((benefit, idx) => (
                  <li key={idx} className="flex gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-card p-8 h-96 flex items-center justify-center">
              <img 
                src="/images/feature-integrations.png" 
                alt="Integration Ecosystem" 
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Custom Integrations */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-transparent via-blue-900/5 to-transparent">
        <div className="container">
          <div className="glass-card p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "Poppins, sans-serif" }}>
              Need a Custom Integration?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Our API and webhook support allow you to build custom integrations for any tool or service.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
                View API Documentation <ArrowRight className="w-4 h-4" />
              </Button>
              <Button size="lg" variant="outline" className="border-border hover:bg-card">
                Contact Sales
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

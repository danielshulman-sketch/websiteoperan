import { Button } from "@/components/ui/button";
import { useState } from "react";
import { ChevronDown, ArrowRight } from "lucide-react";

/**
 * FAQ Page - Comprehensive question and answer section
 * Design: Light theme with collapsible accordion-style layout
 */

export default function FAQ() {
  const [expandedCategory, setExpandedCategory] = useState<string | null>("getting-started");

  const categories = [
    {
      id: "getting-started",
      title: "Getting Started",
      questions: [
        {
          q: "What is Operon?",
          a: "Operon is a business operations platform that combines task management, email control, AI assistance, and third-party integrations into one secure dashboard. It's designed for small to medium businesses and growing teams.",
        },
        {
          q: "How long does setup take?",
          a: "Most teams are up and running in under 30 minutes. You'll connect your email, add your AI provider, and start creating tasks immediately.",
        },
        {
          q: "Do I need technical knowledge to use Operon?",
          a: "No. Operon is designed to be intuitive and user-friendly. If you can use email and manage tasks, you can use Operon.",
        },
        {
          q: "Is there a free trial?",
          a: "Yes! We offer a 30-day free trial with full access to all features. No credit card required.",
        },
      ],
    },
    {
      id: "features",
      title: "Features & Functionality",
      questions: [
        {
          q: "What email providers does Operon support?",
          a: "We support Gmail, Outlook, Yahoo, and custom IMAP/SMTP accounts. Connections are secure and don't require sharing passwords.",
        },
        {
          q: "Which AI providers can I use?",
          a: "Operon works with OpenAI (GPT-4, GPT-3.5), Claude (Anthropic), and Google Gemini. You can use your own API keys.",
        },
        {
          q: "Can I integrate with other tools?",
          a: "Yes! Operon integrates with 50+ tools including Slack, Google Sheets, Stripe, Airtable, Calendly, and more.",
        },
        {
          q: "How does AI task extraction work?",
          a: "AI analyzes your incoming emails and automatically extracts actionable tasks. You can review and approve before they're added to your task list.",
        },
        {
          q: "Can I assign tasks to team members?",
          a: "Yes. You can assign tasks, set priorities, add due dates, and track progress in real-time.",
        },
      ],
    },
    {
      id: "pricing",
      title: "Pricing & Billing",
      questions: [
        {
          q: "How is Operon priced?",
          a: "We offer tiered pricing based on team size and features. See our Pricing page for details. All plans include a 30-day free trial.",
        },
        {
          q: "What's included in each plan?",
          a: "Each plan includes task management, email sync, AI assistance, integrations, and team collaboration. Higher tiers unlock advanced features and higher API usage limits.",
        },
        {
          q: "Do you charge for AI usage?",
          a: "No. AI usage is included in your plan with monthly limits. You can set spending limits to control costs.",
        },
        {
          q: "Can I cancel anytime?",
          a: "Yes. Cancel your subscription anytime with no penalties or long-term contracts.",
        },
        {
          q: "Do you offer annual billing discounts?",
          a: "Yes. Annual billing includes a 20% discount compared to monthly pricing.",
        },
      ],
    },
    {
      id: "security",
      title: "Security & Privacy",
      questions: [
        {
          q: "How secure is my data?",
          a: "We use AES-256 encryption at rest, TLS 1.3 for data in transit, and follow industry-standard security practices. Your data is isolated per organization.",
        },
        {
          q: "Do you share my data with third parties?",
          a: "No. We never sell, share, or use your data for any purpose other than providing the service.",
        },
        {
          q: "How do you handle API keys?",
          a: "API keys are encrypted and stored securely. They're never logged, displayed in plain text, or transmitted insecurely.",
        },
        {
          q: "Is Operon GDPR compliant?",
          a: "Yes. We comply with GDPR, CCPA, and other data protection regulations. You can export or delete your data anytime.",
        },
        {
          q: "Do you have an audit log?",
          a: "Yes. Admins can view a complete audit trail of all user actions for compliance and security monitoring.",
        },
      ],
    },
    {
      id: "support",
      title: "Support & Help",
      questions: [
        {
          q: "What support options are available?",
          a: "We offer email support (24-hour response), documentation, video tutorials, and onboarding assistance.",
        },
        {
          q: "Do you offer training?",
          a: "Yes. We provide personalized onboarding for teams and comprehensive documentation for self-service learning.",
        },
        {
          q: "How can I report a bug?",
          a: "Contact our support team at support@operon.io with details about the issue. We prioritize bug fixes and respond quickly.",
        },
        {
          q: "Can I request new features?",
          a: "Absolutely! We'd love to hear your feedback. Contact us at support@operon.io or use our in-app feedback form.",
        },
        {
          q: "What's your uptime guarantee?",
          a: "We maintain 99.9% uptime with redundant systems and regular backups. Check our status page for real-time updates.",
        },
      ],
    },
    {
      id: "integrations",
      title: "Integrations & API",
      questions: [
        {
          q: "How do integrations work?",
          a: "Integrations use OAuth 2.0 or API keys for secure connections. You authorize Operon to access specific data from connected tools.",
        },
        {
          q: "Do I need to share passwords for integrations?",
          a: "No. We use OAuth where available, so you never share passwords. For tools without OAuth, we use secure API keys.",
        },
        {
          q: "Can I use Operon's API?",
          a: "Yes. We offer a REST API for custom integrations. Contact our team for API documentation and access.",
        },
        {
          q: "What if my favorite tool isn't integrated?",
          a: "We're constantly adding integrations. Contact us to request a specific tool, or use our webhook support for custom workflows.",
        },
        {
          q: "Are there rate limits on integrations?",
          a: "Yes, rate limits vary by plan. Higher tiers have higher limits. Contact support if you need custom limits.",
        },
      ],
    },
    {
      id: "enterprise",
      title: "Enterprise & Teams",
      questions: [
        {
          q: "Do you offer enterprise plans?",
          a: "Yes. We offer custom enterprise plans with dedicated support, SSO, advanced security, and SLA guarantees.",
        },
        {
          q: "How do user roles work?",
          a: "We offer Admin (full control), Manager (team management), and Member (task access) roles. Admins can customize permissions.",
        },
        {
          q: "Can I manage multiple teams?",
          a: "Yes. You can create separate workspaces for different teams or departments.",
        },
        {
          q: "Do you offer SSO (Single Sign-On)?",
          a: "Yes, for enterprise customers. Contact our sales team for details.",
        },
        {
          q: "What's your data retention policy?",
          a: "We retain data as long as your account is active. After deletion, data is permanently removed within 30 days.",
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-background to-background pointer-events-none" />

        <div className="container relative z-10">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6" style={{ fontFamily: "Poppins, sans-serif", color: "#000000" }}>
              Frequently Asked Questions
            </h1>
            <p className="text-xl mb-8" style={{ color: "#000000" }}>
              Find answers to common questions about Operon. Can't find what you're looking for? Contact our support team.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-20 md:py-32">
        <div className="container max-w-4xl">
          <div className="space-y-8">
            {categories.map((category) => (
              <div key={category.id}>
                <button
                  onClick={() =>
                    setExpandedCategory(expandedCategory === category.id ? null : category.id)
                  }
                  className="w-full flex items-center justify-between p-6 glass-card hover:shadow-md transition-smooth"
                >
                  <h2 className="text-2xl font-bold text-left" style={{ fontFamily: "Poppins, sans-serif", color: "#000000" }}>
                    {category.title}
                  </h2>
                  <ChevronDown
                    className={`w-6 h-6 text-primary flex-shrink-0 transition-transform ${
                      expandedCategory === category.id ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {expandedCategory === category.id && (
                  <div className="space-y-4 mt-4">
                    {category.questions.map((item, idx) => (
                      <div key={idx} className="glass-card p-6">
                        <h3 className="font-bold text-lg mb-3" style={{ color: "#000000" }}>{item.q}</h3>
                        <p style={{ color: "#000000" }}>{item.a}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="py-20 md:py-32 bg-secondary/30">
        <div className="container">
          <div className="glass-card p-12 text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6" style={{ fontFamily: "Poppins, sans-serif", color: "#000000" }}>
              Still Have Questions?
            </h2>
            <p className="text-lg mb-8" style={{ color: "#000000" }}>
              Our support team is here to help. Reach out anytime.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
                Contact Support <ArrowRight className="w-4 h-4" />
              </Button>
              <Button size="lg" variant="outline" className="border-border hover:bg-secondary">
                Schedule a Demo
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

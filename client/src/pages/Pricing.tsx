import { Button } from "@/components/ui/button";
import { CheckCircle2, ArrowRight, X } from "lucide-react";

/**
 * Pricing Page - Transparent pricing with multiple tiers
 * Design: Light theme with professional B2B messaging
 * Focus: Clarity, value, and trust
 */

export default function Pricing() {
  const plans = [
    {
      name: "Starter",
      price: "Free",
      period: "",
      description: "Try Operon risk-free with full access for 30 days",
      features: [
        { name: "Up to 3 users", included: true },
        { name: "Email sync (1 account)", included: true },
        { name: "Basic task management", included: true },
        { name: "Manual task creation", included: true },
        { name: "Community support", included: true },
        { name: "AI automation", included: false },
        { name: "Team collaboration", included: false },
        { name: "Admin dashboard", included: false },
      ],
      cta: "Start Free",
      highlight: false,
    },
    {
      name: "Professional",
      price: "$29",
      period: "/month",
      description: "For growing teams managing multiple workflows",
      features: [
        { name: "Up to 10 users", included: true },
        { name: "Unlimited email accounts", included: true },
        { name: "All Starter features", included: true },
        { name: "AI automation (OpenAI, Claude, Gemini)", included: true },
        { name: "Email-to-task extraction", included: true },
        { name: "Team task assignment", included: true },
        { name: "Integrations (Slack, Google Sheets, etc.)", included: true },
        { name: "Priority support", included: true },
      ],
      cta: "Start Free Trial",
      highlight: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "",
      description: "For large teams with custom requirements and dedicated support",
      features: [
        { name: "Unlimited users", included: true },
        { name: "All Professional features", included: true },
        { name: "Custom integrations & API access", included: true },
        { name: "Advanced admin controls", included: true },
        { name: "Activity monitoring & audit logs", included: true },
        { name: "Dedicated account manager", included: true },
        { name: "SLA guarantee", included: true },
        { name: "Custom security & compliance", included: true },
      ],
      cta: "Contact Sales",
      highlight: false,
    },
  ];

  const faqs = [
    {
      question: "Can I change plans anytime?",
      answer: "Yes, you can upgrade or downgrade your plan at any time. Changes take effect at the start of your next billing cycle.",
    },
    {
      question: "Is there a long-term contract?",
      answer: "No, all plans are month-to-month with no long-term commitments. Cancel anytime.",
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards, PayPal, and wire transfers for Enterprise customers.",
    },
    {
      question: "Do you offer discounts for annual billing?",
      answer: "Yes, we offer 20% off when you pay annually. Contact our sales team for details.",
    },
    {
      question: "Is there a free trial?",
      answer: "Yes, Professional and Enterprise plans include a 14-day free trial with full access to all features.",
    },
    {
      question: "What happens to my data if I cancel?",
      answer: "Your data remains accessible for 30 days after cancellation. You can export all your data at any time.",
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
                Simple, Transparent Pricing
              </h1>
              <p className="text-lg mb-8" style={{ color: "#ffffff" }}>
                Choose the perfect plan for your team. No hidden fees. All plans include a 30-day free trial with full feature access.
              </p>
            </div>
            <div className="hidden md:block">
              <img src="/images/feature-collaboration.png" alt="Pricing" className="w-full h-auto rounded-lg shadow-2xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, idx) => (
              <div
                key={idx}
                className={`glass-card p-8 flex flex-col ${
                  plan.highlight ? "ring-2 ring-primary md:scale-105" : ""
                }`}
              >
                {plan.highlight && (
                  <div className="mb-4 inline-block bg-primary/20 text-primary px-3 py-1 rounded-full text-sm font-semibold w-fit">
                    Most Popular
                  </div>
                )}

                <h3 className="text-2xl font-bold mb-2" style={{ fontFamily: "Poppins, sans-serif", color: "#000000" }}>
                  {plan.name}
                </h3>
                <p className="text-sm mb-6" style={{ color: "#000000" }}>{plan.description}</p>

                <div className="mb-8">
                  <span className="text-4xl font-bold text-primary">{plan.price}</span>
                  {plan.period && <span style={{ color: "#000000" }}>{plan.period}</span>}
                </div>

                <Button
                  className={`w-full mb-8 ${
                    plan.highlight
                      ? "bg-primary hover:bg-primary/90 text-primary-foreground"
                      : "border-border hover:bg-card"
                  }`}
                  variant={plan.highlight ? "default" : "outline"}
                >
                  {plan.cta}
                </Button>

                <div className="space-y-3 flex-1">
                  {plan.features.map((feature, fidx) => (
                    <div key={fidx} className="flex gap-3">
                      {feature.included ? (
                        <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      ) : (
                        <X className="w-5 h-5 text-muted-foreground flex-shrink-0 mt-0.5" />
                      )}
                      <span
                        className={`text-sm ${
                          feature.included ? "" : "line-through"
                        }`}
                        style={{ color: "#000000" }}
                      >
                        {feature.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Comparison */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-transparent via-blue-900/5 to-transparent">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "Poppins, sans-serif", color: "#000000" }}>
              Detailed Feature Comparison
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-4 px-4 font-bold" style={{ color: "#000000" }}>Feature</th>
                  <th className="text-center py-4 px-4 font-bold" style={{ color: "#000000" }}>Starter</th>
                  <th className="text-center py-4 px-4 font-bold" style={{ color: "#000000" }}>Professional</th>
                  <th className="text-center py-4 px-4 font-bold" style={{ color: "#000000" }}>Enterprise</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { feature: "Users", starter: "Up to 3", pro: "Up to 10", ent: "Unlimited" },
                  { feature: "Email Accounts", starter: "1", pro: "Unlimited", ent: "Unlimited" },
                  { feature: "Task Management", starter: "Basic", pro: "Advanced", ent: "Advanced" },
                  { feature: "AI Automation", starter: "No", pro: "Yes", ent: "Yes" },
                  { feature: "Email-to-Task", starter: "No", pro: "Yes", ent: "Yes" },
                  { feature: "Integrations", starter: "No", pro: "Yes (50+)", ent: "Yes (50+) + Custom" },
                  { feature: "Admin Dashboard", starter: "No", pro: "Yes", ent: "Yes" },
                  { feature: "API Access", starter: "No", pro: "Limited", ent: "Full" },
                  { feature: "Support", starter: "Community", pro: "Priority", ent: "Dedicated" },
                  { feature: "SLA", starter: "No", pro: "No", ent: "Yes" },
                ].map((row, idx) => (
                  <tr key={idx} className="border-b border-border hover:bg-white/5 transition-smooth">
                    <td className="py-4 px-4 font-semibold" style={{ color: "#000000" }}>{row.feature}</td>
                    <td className="text-center py-4 px-4" style={{ color: "#000000" }}>{row.starter}</td>
                    <td className="text-center py-4 px-4" style={{ color: "#000000" }}>{row.pro}</td>
                    <td className="text-center py-4 px-4" style={{ color: "#000000" }}>{row.ent}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "Poppins, sans-serif", color: "#000000" }}>
              Frequently Asked Questions
            </h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            {faqs.map((faq, idx) => (
              <div key={idx} className="glass-card p-6">
                <h3 className="font-bold mb-3 text-lg" style={{ color: "#000000" }}>{faq.question}</h3>
                <p style={{ color: "#000000" }}>{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="glass-card p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6" style={{ fontFamily: "Poppins, sans-serif", color: "#000000" }}>
              Ready to Get Started?
            </h2>
            <p className="text-lg mb-8 max-w-2xl mx-auto" style={{ color: "#000000" }}>
              Join teams that are automating their workflows and scaling without friction.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
                Start Free Trial <ArrowRight className="w-4 h-4" />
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

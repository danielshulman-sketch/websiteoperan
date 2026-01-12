import { Button } from "@/components/ui/button";
import { CheckCircle2, ArrowRight, Lock, Shield, Eye, Key, Users, AlertCircle } from "lucide-react";

/**
 * Security & Administration Page - Trust-focused messaging
 * Design: Light theme emphasizing security and control
 */

export default function Security() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-background to-background pointer-events-none" />

        <div className="container relative z-10">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6" style={{ fontFamily: "Poppins, sans-serif" }}>
              Security & Administration
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Enterprise-grade security with full control and transparency. Your data is your business.
            </p>
          </div>
        </div>
      </section>

      {/* Security Features */}
      <section className="py-20 md:py-32 bg-secondary/30">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "Poppins, sans-serif" }}>
              Security First
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Industry-standard practices to protect your business
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                icon: Key,
                title: "Encrypted API Key Storage",
                description: "Your API keys are encrypted at rest and in transit. Never shared or logged.",
              },
              {
                icon: Shield,
                title: "Secure OAuth Integrations",
                description: "OAuth 2.0 authentication for Gmail, Outlook, and other services. No password sharing.",
              },
              {
                icon: Lock,
                title: "Role-Based Access Control",
                description: "Admin, Manager, and Member roles with granular permissions. Control who sees what.",
              },
              {
                icon: Eye,
                title: "Activity Monitoring",
                description: "Complete audit trail of all user actions. Track logins, changes, and data access.",
              },
              {
                icon: AlertCircle,
                title: "No Password Sharing",
                description: "Email access through secure OAuth or App Passwords. Your passwords never leave your device.",
              },
              {
                icon: Users,
                title: "Data Isolation",
                description: "Each organization's data is completely isolated. No cross-tenant access.",
              },
            ].map((feature, idx) => (
              <div key={idx} className="glass-card p-8">
                <feature.icon className="w-8 h-8 text-primary mb-4" />
                <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Administration */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "Poppins, sans-serif" }}>
              Full Administrative Control
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Manage your team, monitor activity, and maintain compliance
            </p>
          </div>

          <div className="space-y-8">
            {[
              {
                title: "User Management",
                features: [
                  "Create and manage team members",
                  "Assign roles (Admin, Manager, Member)",
                  "Reset passwords securely",
                  "Remove users and revoke access",
                  "Track user activity and login history",
                ],
              },
              {
                title: "Activity Monitoring",
                features: [
                  "Complete audit log of all actions",
                  "Track email connections and disconnections",
                  "Monitor task creation and assignments",
                  "Record password resets and access changes",
                  "Export activity reports for compliance",
                ],
              },
              {
                title: "Organization Settings",
                features: [
                  "Configure team name and branding",
                  "Set security policies and requirements",
                  "Manage API key access and permissions",
                  "Configure email sync intervals",
                  "Set spending limits for AI usage",
                ],
              },
              {
                title: "Compliance & Reporting",
                features: [
                  "GDPR-compliant data handling",
                  "Data export and deletion capabilities",
                  "Compliance reports and documentation",
                  "Activity audit trails for compliance",
                  "SOC 2 readiness (in progress)",
                ],
              },
            ].map((section, idx) => (
              <div key={idx} className="glass-card p-8">
                <h3 className="text-2xl font-bold mb-6">{section.title}</h3>
                <ul className="grid md:grid-cols-2 gap-4">
                  {section.features.map((feature, fidx) => (
                    <li key={fidx} className="flex gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Data Protection */}
      <section className="py-20 md:py-32 bg-secondary/30">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6" style={{ fontFamily: "Poppins, sans-serif" }}>
                Your Data, Your Control
              </h2>
              <p className="text-muted-foreground mb-8">
                We believe in transparency and user control. You own your data.
              </p>
              <ul className="space-y-4">
                {[
                  "Export your data anytime in standard formats",
                  "Delete your account and all associated data",
                  "No data retention after account deletion",
                  "No third-party data sharing or selling",
                  "No data mining or analytics on your content",
                  "Full transparency in our privacy policy",
                ].map((item, idx) => (
                  <li key={idx} className="flex gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-card p-12 h-96 flex items-center justify-center bg-gradient-to-br from-blue-50 to-background">
              <Lock className="w-32 h-32 text-primary/20" />
            </div>
          </div>
        </div>
      </section>

      {/* Compliance */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "Poppins, sans-serif" }}>
              Compliance & Standards
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              { name: "GDPR", description: "EU data protection compliance" },
              { name: "CCPA", description: "California consumer privacy rights" },
              { name: "Data Encryption", description: "AES-256 encryption at rest" },
              { name: "TLS 1.3", description: "Encrypted data in transit" },
              { name: "Regular Audits", description: "Third-party security assessments" },
              { name: "Incident Response", description: "24/7 security monitoring" },
            ].map((item, idx) => (
              <div key={idx} className="glass-card p-6 text-center">
                <h4 className="font-bold mb-2">{item.name}</h4>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 md:py-32 bg-secondary/30">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "Poppins, sans-serif" }}>
              Security Questions
            </h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            {[
              {
                q: "Where is my data stored?",
                a: "Your data is stored in secure, encrypted databases in compliance with data residency requirements. We use industry-leading cloud providers with redundant backups.",
              },
              {
                q: "How do you handle API keys?",
                a: "API keys are encrypted using AES-256 and stored separately from other data. They are never logged, displayed, or transmitted in plain text.",
              },
              {
                q: "Can I export my data?",
                a: "Yes. You can export all your data at any time in standard formats (CSV, JSON). There are no restrictions or fees for data export.",
              },
              {
                q: "What happens if there's a security breach?",
                a: "We monitor for security threats 24/7. In the unlikely event of a breach, affected users are notified within 24 hours with details and recommended actions.",
              },
              {
                q: "Do you share data with third parties?",
                a: "No. We never sell, share, or use your data for any purpose other than providing the service. Third-party integrations are only accessed with your explicit permission.",
              },
              {
                q: "How often are security audits performed?",
                a: "We conduct regular internal security audits and engage third-party security firms for annual penetration testing and compliance assessments.",
              },
            ].map((item, idx) => (
              <div key={idx} className="glass-card p-6">
                <h4 className="font-bold mb-3">{item.q}</h4>
                <p className="text-muted-foreground">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="glass-card p-12 text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6" style={{ fontFamily: "Poppins, sans-serif" }}>
              Trust Operon with Your Business
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Enterprise-grade security, complete transparency, and full control.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
                Get Started <ArrowRight className="w-4 h-4" />
              </Button>
              <Button size="lg" variant="outline" className="border-border hover:bg-secondary">
                View Security Policy
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

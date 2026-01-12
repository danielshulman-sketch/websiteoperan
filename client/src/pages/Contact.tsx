import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Mail, Phone, MapPin, CheckCircle2, AlertCircle } from "lucide-react";

/**
 * Contact/Demo Request Page - Lead capture and sales enablement
 * Design: Light theme with clear form and trust signals
 */

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    teamSize: "",
    message: "",
    demoRequest: false,
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send to a backend
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: "", email: "", company: "", teamSize: "", message: "", demoRequest: false });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-background to-background pointer-events-none" />

        <div className="container relative z-10">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6" style={{ fontFamily: "Poppins, sans-serif", color: "#000000" }}>
              Get in Touch
            </h1>
            <p className="text-xl mb-8" style={{ color: "#000000" }}>
              Have questions about Operon? Want to see it in action? We're here to help.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-bold mb-8" style={{ fontFamily: "Poppins, sans-serif", color: "#000000" }}>
                Contact Information
              </h2>

              <div className="space-y-8">
                <div className="flex gap-4">
                  <Mail className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold mb-1" style={{ color: "#000000" }}>Email</h3>
                    <p style={{ color: "#000000" }}>support@operon.io</p>
                    <p className="text-sm mt-1" style={{ color: "#000000" }}>We'll respond within 24 hours</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Phone className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold mb-1">Phone</h3>
                    <p className="text-muted-foreground">+1 (555) 123-4567</p>
                    <p className="text-sm text-muted-foreground mt-1">Mon-Fri, 9am-6pm EST</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <MapPin className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold mb-1">Office</h3>
                    <p className="text-muted-foreground">San Francisco, CA</p>
                    <p className="text-sm text-muted-foreground mt-1">Serving teams worldwide</p>
                  </div>
                </div>
              </div>

              {/* Trust Signals */}
              <div className="mt-12 pt-8 border-t border-border">
                <h3 className="font-bold mb-6" style={{ color: "#000000" }}>Why Choose Operon?</h3>
                <ul className="space-y-3">
                  {[
                    "Enterprise-grade security",
                    "24/7 customer support",
                    "30-day free trial",
                    "No credit card required",
                    "Cancel anytime",
                  ].map((item, idx) => (
                    <li key={idx} className="flex gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span style={{ color: "#000000" }}>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <div className="glass-card p-8">
                {submitted ? (
                  <div className="text-center py-12">
                    <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
                    <h3 className="text-2xl font-bold mb-2" style={{ color: "#000000" }}>Thank You!</h3>
                    <p className="mb-4" style={{ color: "#000000" }}>
                      We've received your message and will get back to you shortly.
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Check your email for a confirmation and next steps.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label className="block text-sm font-bold mb-2" style={{ color: "#000000" }}>Full Name *</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="John Doe"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-bold mb-2" style={{ color: "#000000" }}>Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="john@company.com"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-bold mb-2" style={{ color: "#000000" }}>Company Name *</label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="Your Company"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-bold mb-2" style={{ color: "#000000" }}>Team Size</label>
                      <select
                        name="teamSize"
                        value={formData.teamSize}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                      >
                        <option value="">Select team size</option>
                        <option value="1-5">1-5 people</option>
                        <option value="6-20">6-20 people</option>
                        <option value="21-50">21-50 people</option>
                        <option value="51-100">51-100 people</option>
                        <option value="100+">100+ people</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-bold mb-2">Message</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={4}
                        className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                        placeholder="Tell us about your needs..."
                      />
                    </div>

                    <label className="flex gap-3 items-start cursor-pointer">
                      <input
                        type="checkbox"
                        name="demoRequest"
                        checked={formData.demoRequest}
                        onChange={handleChange}
                        className="mt-1"
                      />
                      <span className="text-sm">I'd like to schedule a demo with our team</span>
                    </label>

                    <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                      Send Message
                    </Button>

                    <p className="text-xs text-muted-foreground text-center">
                      We respect your privacy. Read our <a href="#" className="text-primary hover:underline">privacy policy</a>.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="py-20 md:py-32 bg-secondary/30">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "Poppins, sans-serif" }}>
              Common Questions
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Find answers to frequently asked questions
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              {
                q: "What's included in the free trial?",
                a: "Full access to all features for 30 days. No credit card required.",
              },
              {
                q: "How long does setup take?",
                a: "Most teams are up and running in under 30 minutes.",
              },
              {
                q: "Can I cancel anytime?",
                a: "Yes, cancel your subscription anytime with no penalties.",
              },
              {
                q: "Do you offer training?",
                a: "Yes, we provide onboarding, documentation, and support.",
              },
            ].map((item, idx) => (
              <div key={idx} className="glass-card p-6">
                <h4 className="font-bold mb-2">{item.q}</h4>
                <p className="text-muted-foreground text-sm">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

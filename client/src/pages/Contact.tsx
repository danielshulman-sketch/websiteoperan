import { useState } from "react";
import { Mail, Phone, MapPin, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

/**
 * Contact/Demo Request Page - Lead capture with functional form submission
 * Design: Dark theme with clear form and trust signals
 */

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const submitMutation = trpc.contact.submit.useMutation({
    onSuccess: () => {
      setSubmitted(true);
      toast.success("Thank you! We'll get back to you soon.");
      setFormData({ name: "", email: "", company: "", message: "" });
      setErrors({});
      setTimeout(() => setSubmitted(false), 5000);
    },
    onError: (error) => {
      const errorMessage = error.message || "Failed to submit form. Please try again.";
      toast.error(errorMessage);
      setErrors({ submit: errorMessage });
    },
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid email address";
    }
    if (!formData.company.trim()) {
      newErrors.company = "Company name is required";
    }
    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error("Please fix the errors in the form");
      return;
    }

    submitMutation.mutate({
      name: formData.name,
      email: formData.email,
      company: formData.company,
      message: formData.message,
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-background to-background pointer-events-none" />

        <div className="container relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6" style={{ fontFamily: "Poppins, sans-serif", color: "#000000" }}>
                Get in Touch
              </h1>
              <p className="text-xl mb-8" style={{ color: "#ffffff" }}>
                Have questions about Operan? Want to see it in action? We're here to help.
              </p>
            </div>
            <div className="hidden md:block">
              <img src="/images/hero-background.png" alt="Contact Us" className="w-full h-auto rounded-lg shadow-2xl" />
            </div>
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
                    <p style={{ color: "#ffffff" }}>support@operan.io</p>
                    <p className="text-sm mt-1" style={{ color: "#ffffff" }}>We'll respond within 24 hours</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Phone className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold mb-1" style={{ color: "#000000" }}>Phone</h3>
                    <p style={{ color: "#ffffff" }}>Available upon request</p>
                    <p className="text-sm mt-1" style={{ color: "#ffffff" }}>Mon-Fri, 9am-6pm EST</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <MapPin className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold mb-1" style={{ color: "#000000" }}>Global</h3>
                    <p style={{ color: "#ffffff" }}>Remote-first team</p>
                    <p className="text-sm mt-1" style={{ color: "#ffffff" }}>Serving teams worldwide</p>
                  </div>
                </div>
              </div>

              {/* Trust Signals */}
              <div className="mt-12 pt-8 border-t border-border">
                <h3 className="font-bold mb-6" style={{ color: "#000000" }}>Why Choose Operan?</h3>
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
                      <span style={{ color: "#ffffff" }}>{item}</span>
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
                    <p className="mb-4" style={{ color: "#ffffff" }}>
                      We've received your message and will get back to you shortly.
                    </p>
                    <p className="text-sm" style={{ color: "#ffffff" }}>
                      Check your email for a confirmation and next steps.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {errors.submit && (
                      <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex gap-3">
                        <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                        <p className="text-sm text-red-700">{errors.submit}</p>
                      </div>
                    )}

                    <div>
                      <label className="block text-sm font-bold mb-2" style={{ color: "#000000" }}>
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={`w-full px-4 py-2 border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary ${
                          errors.name ? "border-red-500" : "border-border"
                        }`}
                        placeholder="John Doe"
                      />
                      {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-bold mb-2" style={{ color: "#000000" }}>
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`w-full px-4 py-2 border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary ${
                          errors.email ? "border-red-500" : "border-border"
                        }`}
                        placeholder="john@company.com"
                      />
                      {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-bold mb-2" style={{ color: "#000000" }}>
                        Company Name *
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className={`w-full px-4 py-2 border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary ${
                          errors.company ? "border-red-500" : "border-border"
                        }`}
                        placeholder="Your Company"
                      />
                      {errors.company && <p className="text-red-500 text-sm mt-1">{errors.company}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-bold mb-2" style={{ color: "#000000" }}>
                        Message *
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={4}
                        className={`w-full px-4 py-2 border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary resize-none ${
                          errors.message ? "border-red-500" : "border-border"
                        }`}
                        placeholder="Tell us about your needs..."
                      />
                      {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                      disabled={submitMutation.isPending}
                    >
                      {submitMutation.isPending ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        "Send Message"
                      )}
                    </Button>

                    <p className="text-xs text-muted-foreground text-center" style={{ color: "#ffffff" }}>
                      We respect your privacy. Your information is secure and will never be shared.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

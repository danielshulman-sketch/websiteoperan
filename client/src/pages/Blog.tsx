import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, User } from "lucide-react";
import { Link } from "wouter";

/**
 * Blog Page - SEO-optimized blog with featured articles
 * Design: Dark theme with article cards and category filtering
 */

export default function Blog() {
  const articles = [
    {
      id: 1,
      title: "How to Automate Email Workflows and Save 10 Hours Per Week",
      excerpt: "Learn proven strategies for automating your email management with AI. Discover how teams are reducing email overload and improving productivity.",
      category: "Automation",
      author: "Sarah Chen",
      date: "Jan 10, 2025",
      readTime: "8 min read",
      featured: true,
      image: "/images/feature-automation.png",
    },
    {
      id: 2,
      title: "The Complete Guide to AI-Powered Task Management",
      excerpt: "Explore how AI is transforming task management. From automatic task extraction to intelligent prioritization, learn what's possible today.",
      category: "AI",
      author: "Marcus Johnson",
      date: "Jan 8, 2025",
      readTime: "10 min read",
      featured: true,
      image: "/images/feature-automation.png",
    },
    {
      id: 3,
      title: "Team Collaboration Best Practices for Remote Teams",
      excerpt: "Remote work requires different collaboration strategies. Discover the tools and practices that keep distributed teams aligned and productive.",
      category: "Team",
      author: "Emma Rodriguez",
      date: "Jan 5, 2025",
      readTime: "6 min read",
      featured: false,
      image: "/images/feature-collaboration.png",
    },
    {
      id: 4,
      title: "Email Security: Protecting Your Team's Data",
      excerpt: "Email is a critical security vector. Learn best practices for securing your email accounts and protecting sensitive information.",
      category: "Security",
      author: "David Park",
      date: "Jan 1, 2025",
      readTime: "7 min read",
      featured: false,
      image: "/images/feature-collaboration.png",
    },
    {
      id: 5,
      title: "Comparing AI Providers: OpenAI vs Claude vs Gemini",
      excerpt: "Choosing the right AI provider is crucial. We break down the differences, costs, and use cases for each major AI platform.",
      category: "AI",
      author: "Alex Thompson",
      date: "Dec 28, 2024",
      readTime: "12 min read",
      featured: false,
      image: "/images/feature-automation.png",
    },
    {
      id: 6,
      title: "Scaling Your Startup Without Scaling Headcount",
      excerpt: "Automation is the key to scaling efficiently. Learn how startups are using AI and workflow automation to grow without hiring.",
      category: "Growth",
      author: "Lisa Wang",
      date: "Dec 25, 2024",
      readTime: "9 min read",
      featured: false,
      image: "/images/feature-integrations.png",
    },
  ];

  const categories = ["All", "Automation", "AI", "Team", "Security", "Growth"];
  const [selectedCategory, setSelectedCategory] = React.useState("All");

  const filteredArticles = selectedCategory === "All"
    ? articles
    : articles.filter((article) => article.category === selectedCategory);

  const featuredArticles = articles.filter((article) => article.featured);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-background to-background pointer-events-none" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="container relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6" style={{ fontFamily: "Poppins, sans-serif" }}>
              The Operan Blog
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Tips, tricks, and insights on automation, AI, and scaling your team's productivity.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Articles */}
      {featuredArticles.length > 0 && (
        <section className="py-20 md:py-32">
          <div className="container">
            <h2 className="text-3xl font-bold mb-12" style={{ fontFamily: "Poppins, sans-serif" }}>
              Featured Articles
            </h2>

            <div className="grid md:grid-cols-2 gap-8">
              {featuredArticles.map((article) => (
                <article key={article.id} className="glass-card overflow-hidden hover:bg-white/15 transition-smooth group">
                  <div className="h-48 overflow-hidden bg-gradient-to-br from-blue-900/20 to-background relative">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
                    />
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-xs font-semibold text-primary bg-primary/20 px-3 py-1 rounded-full">
                        {article.category}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-smooth">
                      {article.title}
                    </h3>

                    <p className="text-muted-foreground text-sm mb-4">{article.excerpt}</p>

                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <div className="flex items-center gap-4">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {article.date}
                        </span>
                        <span>{article.readTime}</span>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Category Filter */}
      <section className="py-12 md:py-20 border-t border-border">
        <div className="container">
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg transition-smooth ${
                  selectedCategory === category
                    ? "bg-primary text-primary-foreground"
                    : "glass-card hover:bg-white/15"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article) => (
              <article
                key={article.id}
                className="glass-card overflow-hidden hover:bg-white/15 transition-smooth group flex flex-col"
              >
                <div className="h-40 overflow-hidden bg-gradient-to-br from-blue-900/20 to-background relative">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
                  />
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-semibold text-primary bg-primary/20 px-2 py-1 rounded">
                      {article.category}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-smooth line-clamp-2">
                    {article.title}
                  </h3>

                  <p className="text-muted-foreground text-sm mb-4 flex-1 line-clamp-2">
                    {article.excerpt}
                  </p>

                  <div className="flex items-center justify-between text-xs text-muted-foreground pt-4 border-t border-border">
                    <div className="flex items-center gap-2">
                      <User className="w-3 h-3" />
                      <span>{article.author}</span>
                    </div>
                    <span>{article.readTime}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="glass-card p-12 text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "Poppins, sans-serif" }}>
              Stay Updated
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Get the latest tips, insights, and product updates delivered to your inbox.
            </p>

            <div className="flex gap-2 mb-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Subscribe
              </Button>
            </div>

            <p className="text-xs text-muted-foreground">
              No spam, just great content. Unsubscribe anytime.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="glass-card p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6" style={{ fontFamily: "Poppins, sans-serif" }}>
              Ready to Transform Your Workflow?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Start automating today and join thousands of teams scaling without friction.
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

import React from "react";

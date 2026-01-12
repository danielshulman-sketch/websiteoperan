import { Button } from "@/components/ui/button";
import { ChevronRight, BookOpen, Zap, Mail, Users, Settings } from "lucide-react";
import { useState } from "react";

/**
 * Documentation Page - Comprehensive user guide and setup documentation
 * Design: Dark theme with sidebar navigation and content sections
 */

export default function Docs() {
  const [selectedSection, setSelectedSection] = useState("quickstart");

  const sections = {
    quickstart: {
      title: "Quick Start Guide",
      icon: Zap,
      content: (
        <div className="space-y-6">
          <p className="text-muted-foreground">
            Get up and running with Operan in under 15 minutes. Follow these simple steps to start automating your workflows.
          </p>

          <div className="space-y-4">
            {[
              {
                step: "1",
                title: "Create Your Account",
                description: "Sign up with your email address and create a secure password.",
              },
              {
                step: "2",
                title: "Connect Your Email",
                description: "Go to Settings → Email Accounts and connect Gmail, Outlook, Yahoo, or custom IMAP.",
              },
              {
                step: "3",
                title: "Setup AI Provider",
                description: "Add your OpenAI, Claude, or Gemini API key in Settings → API Settings.",
              },
              {
                step: "4",
                title: "Create Your First Task",
                description: "Go to Dashboard and create a task with title, description, and priority.",
              },
              {
                step: "5",
                title: "Enable Integrations",
                description: "Connect Slack, Google Sheets, Stripe, and other tools in Automations → Integrations.",
              },
            ].map((item, idx) => (
              <div key={idx} className="glass-card p-6 flex gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <span className="font-bold text-primary">{item.step}</span>
                </div>
                <div>
                  <h4 className="font-bold mb-1">{item.title}</h4>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    email: {
      title: "Email Setup",
      icon: Mail,
      content: (
        <div className="space-y-6">
          <p className="text-muted-foreground">
            Connect your email account to start syncing emails and extracting tasks automatically.
          </p>

          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Gmail Setup</h3>
              <ol className="space-y-3 list-decimal list-inside text-muted-foreground">
                <li>Enable 2-Step Verification in your Google Account Security settings</li>
                <li>Generate an App Password (Mail → Other/custom name → "Operan")</li>
                <li>In Operan: Settings → Email Accounts → Add Email Account</li>
                <li>Select Gmail provider and enter your email + App Password</li>
                <li>Click Connect Email Account and verify</li>
              </ol>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4">Outlook/Hotmail Setup</h3>
              <p className="text-muted-foreground mb-3">
                Microsoft personal accounts may require an App Password. Microsoft 365 work accounts often work with normal credentials.
              </p>
              <p className="text-muted-foreground">
                <strong>Server defaults:</strong> IMAP outlook.office365.com:993, SMTP smtp.office365.com:587
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4">Yahoo Mail Setup</h3>
              <p className="text-muted-foreground mb-3">
                Yahoo requires an App Password. Your normal password will not work.
              </p>
              <p className="text-muted-foreground">
                <strong>Server defaults:</strong> IMAP imap.mail.yahoo.com:993, SMTP smtp.mail.yahoo.com:587
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4">Custom IMAP/SMTP</h3>
              <p className="text-muted-foreground">
                For other providers, gather IMAP/SMTP hosts and ports from your provider or IT administrator and enter them manually.
              </p>
            </div>
          </div>
        </div>
      ),
    },
    ai: {
      title: "AI Configuration",
      icon: Zap,
      content: (
        <div className="space-y-6">
          <p className="text-muted-foreground">
            Configure your preferred AI provider to unlock automated drafting, task extraction, and intelligent email classification.
          </p>

          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-bold mb-4">OpenAI Setup</h3>
              <ol className="space-y-3 list-decimal list-inside text-muted-foreground">
                <li>Create an account at platform.openai.com/signup</li>
                <li>Add billing information (payment method required)</li>
                <li>Generate an API key: API Keys → Create new secret key</li>
                <li>In Operan: Settings → API Settings</li>
                <li>Select OpenAI provider and paste your key (starts with sk-)</li>
                <li>Choose a model (gpt-4o-mini recommended for cost efficiency)</li>
                <li>Set a monthly spend limit for cost control</li>
              </ol>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4">Anthropic Claude Setup</h3>
              <p className="text-muted-foreground">
                Follow similar steps to OpenAI. Generate your API key from console.anthropic.com and configure in Operan.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4">Google Gemini Setup</h3>
              <p className="text-muted-foreground">
                Get your API key from Google AI Studio and configure it in Operan's API Settings.
              </p>
            </div>
          </div>
        </div>
      ),
    },
    tasks: {
      title: "Task Management",
      icon: Users,
      content: (
        <div className="space-y-6">
          <p className="text-muted-foreground">
            Master task management with priorities, assignments, and status tracking.
          </p>

          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Creating Tasks</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• <strong>Title:</strong> Clear, descriptive task name (required)</li>
                <li>• <strong>Description:</strong> Additional context (optional)</li>
                <li>• <strong>Priority:</strong> Low, Medium, or High</li>
                <li>• <strong>Due Date:</strong> When the task should be completed</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4">Task Status</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• <strong>Pending:</strong> Tasks created but not yet started</li>
                <li>• <strong>In Progress:</strong> Tasks currently being worked on</li>
                <li>• <strong>Completed:</strong> Finished tasks</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4">Admin Task Assignment</h3>
              <p className="text-muted-foreground">
                Admins can assign tasks to team members via the assignment dropdown on each task. Assigned tasks appear in the assignee's dashboard.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4">Best Practices</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Use descriptive titles that clearly indicate the action needed</li>
                <li>• Set realistic due dates to keep your team motivated</li>
                <li>• Update task status regularly as you work</li>
                <li>• Reserve High priority for truly urgent work</li>
              </ul>
            </div>
          </div>
        </div>
      ),
    },
    admin: {
      title: "Admin Guide",
      icon: Settings,
      content: (
        <div className="space-y-6">
          <p className="text-muted-foreground">
            Manage your team, monitor activity, and maintain control over your organization.
          </p>

          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-bold mb-4">User Management</h3>
              <ol className="space-y-3 list-decimal list-inside text-muted-foreground">
                <li>Go to Admin Dashboard → Team Members</li>
                <li>Click Create User and enter email address</li>
                <li>Set initial password (minimum 8 characters)</li>
                <li>Choose role: Member, Manager, or Admin</li>
                <li>Share credentials securely and ask user to change password on first login</li>
              </ol>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4">Admin Permissions</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Access Admin Dashboard</li>
                <li>• Create and manage users</li>
                <li>• Reset user passwords</li>
                <li>• Assign tasks to team members</li>
                <li>• View activity feed and monitor events</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4">Activity Monitoring</h3>
              <p className="text-muted-foreground">
                The activity feed tracks key events: user creation, email connections, drafts generated, tasks created, password resets, and sign-in events. Use it for security monitoring and training opportunities.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4">Troubleshooting</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• <strong>User creation fails:</strong> Check for duplicate email, password length, and plan limits</li>
                <li>• <strong>Password reset doesn't work:</strong> Confirm account is active and user signs in with email</li>
                <li>• <strong>Email sync issues:</strong> Verify App Passwords are enabled and IMAP is turned on</li>
              </ul>
            </div>
          </div>
        </div>
      ),
    },
  };

  const docList = Object.entries(sections).map(([key, section]) => ({
    id: key,
    title: section.title,
    icon: section.icon,
  }));

  const currentSection = sections[selectedSection as keyof typeof sections];
  const CurrentIcon = currentSection.icon;

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section className="pt-32 pb-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-background to-background pointer-events-none" />

        <div className="container relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <BookOpen className="w-8 h-8 text-primary" />
            <h1 className="text-4xl md:text-5xl font-bold" style={{ fontFamily: "Poppins, sans-serif" }}>
              Documentation
            </h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Complete guides to setup, configure, and master Operan
          </p>
        </div>
      </section>

      {/* Documentation Content */}
      <section className="py-12 md:py-20">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8">
            {/* Sidebar Navigation */}
            <div className="md:col-span-1">
              <div className="space-y-2 sticky top-24">
                {docList.map((doc) => (
                  <button
                    key={doc.id}
                    onClick={() => setSelectedSection(doc.id)}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-smooth flex items-center gap-2 ${
                      selectedSection === doc.id
                        ? "bg-primary/20 text-primary border-l-2 border-primary"
                        : "text-muted-foreground hover:text-foreground hover:bg-card"
                    }`}
                  >
                    <doc.icon className="w-4 h-4" />
                    <span className="text-sm font-medium">{doc.title}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Main Content */}
            <div className="md:col-span-3">
              <div className="glass-card p-8">
                <div className="flex items-center gap-3 mb-6">
                  <CurrentIcon className="w-6 h-6 text-primary" />
                  <h2 className="text-3xl font-bold" style={{ fontFamily: "Poppins, sans-serif" }}>
                    {currentSection.title}
                  </h2>
                </div>

                <div className="prose prose-invert max-w-none">
                  {currentSection.content}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="glass-card p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6" style={{ fontFamily: "Poppins, sans-serif" }}>
              Need More Help?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Can't find what you're looking for? Contact our support team or check out our blog for more tips and tricks.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
                Contact Support <ChevronRight className="w-4 h-4" />
              </Button>
              <Button size="lg" variant="outline" className="border-border hover:bg-card">
                View Blog
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

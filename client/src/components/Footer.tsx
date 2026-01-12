import { Link } from "wouter";

/**
 * Footer Component - Consistent footer across all pages
 * Design: Glassmorphic footer with links and branding
 */

export default function Footer() {
  return (
    <footer className="border-t border-border py-12 bg-gradient-to-b from-background to-blue-900/5">
      <div className="container">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src="/images/operan-logo.png" alt="Operan" className="h-6 w-auto" />
              <span className="font-bold">Operan</span>
            </div>
            <p className="text-sm text-muted-foreground">
              AI-powered task management and email automation for teams that scale.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4">Product</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/features">
                  <a className="hover:text-foreground transition-smooth">Features</a>
                </Link>
              </li>
              <li>
                <Link href="/pricing">
                  <a className="hover:text-foreground transition-smooth">Pricing</a>
                </Link>
              </li>
              <li>
                <Link href="/integrations">
                  <a className="hover:text-foreground transition-smooth">Integrations</a>
                </Link>
              </li>
              <li>
                <Link href="/docs">
                  <a className="hover:text-foreground transition-smooth">Documentation</a>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-foreground transition-smooth">
                  About
                </a>
              </li>
              <li>
                <Link href="/blog">
                  <a className="hover:text-foreground transition-smooth">Blog</a>
                </Link>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-smooth">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-smooth">
                  Status
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-foreground transition-smooth">
                  Privacy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-smooth">
                  Terms
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-smooth">
                  Security
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-smooth">
                  Compliance
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2025 Operan. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

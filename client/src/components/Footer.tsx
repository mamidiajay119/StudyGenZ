import { Link } from "wouter";
import { Mail, Github, Twitter } from "lucide-react";
import logoDark from "@assets/studygenz-logo-black_1762880515990.png";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-white border-t border-white/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-4">
              <img 
                src={logoDark}
                alt="StudyGenZ" 
                className="h-8 w-auto"
                data-testid="img-footer-logo"
              />
            </div>
            <p className="text-sm text-white/70 leading-relaxed">
              Comprehensive study modules and practice questions for students in grades 7-10.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/">
                  <span className="text-white/70 hover:text-white transition-colors cursor-pointer" data-testid="link-footer-home">Home</span>
                </Link>
              </li>
              <li>
                <Link href="/about">
                  <span className="text-white/70 hover:text-white transition-colors cursor-pointer" data-testid="link-footer-about">About Us</span>
                </Link>
              </li>
              <li>
                <Link href="/contact">
                  <span className="text-white/70 hover:text-white transition-colors cursor-pointer" data-testid="link-footer-contact">Contact</span>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/privacy">
                  <span className="text-white/70 hover:text-white transition-colors cursor-pointer" data-testid="link-footer-privacy">Privacy Policy</span>
                </Link>
              </li>
              <li>
                <Link href="/terms">
                  <span className="text-white/70 hover:text-white transition-colors cursor-pointer" data-testid="link-footer-terms">Terms of Service</span>
                </Link>
              </li>
              <li>
                <Link href="/disclaimer">
                  <span className="text-white/70 hover:text-white transition-colors cursor-pointer" data-testid="link-footer-disclaimer">Disclaimer</span>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Connect</h3>
            <div className="flex items-center gap-4">
              <a
                href="mailto:contact@studygen.com"
                className="text-white/70 hover:text-white transition-colors"
                data-testid="link-email"
              >
                <Mail className="h-5 w-5" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/70 hover:text-white transition-colors"
                data-testid="link-github"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/70 hover:text-white transition-colors"
                data-testid="link-twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10">
          <p className="text-sm text-white/60 text-center">
            © {currentYear} StudyGenZ. All rights reserved. Empowering students to excel in their studies.
          </p>
        </div>
      </div>
    </footer>
  );
}

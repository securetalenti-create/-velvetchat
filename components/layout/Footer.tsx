import Link from 'next/link';
import { MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-background-lighter border-t border-text-dark/20 mt-auto">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center">
                <MessageCircle className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
                VelvetChat
              </span>
            </Link>
            <p className="text-text-muted text-sm">
              Premium interactive digital entertainment platform.
            </p>
          </div>

          {/* Platform */}
          <div>
            <h3 className="font-semibold text-text mb-4">Platform</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/characters" className="text-text-muted hover:text-text transition-colors text-sm">
                  Browse Characters
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="text-text-muted hover:text-text transition-colors text-sm">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-text-muted hover:text-text transition-colors text-sm">
                  Pricing
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold text-text mb-4">Legal</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/legal/terms" className="text-text-muted hover:text-text transition-colors text-sm">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/legal/privacy" className="text-text-muted hover:text-text transition-colors text-sm">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/legal/content-policy" className="text-text-muted hover:text-text transition-colors text-sm">
                  Content Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold text-text mb-4">Support</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/support" className="text-text-muted hover:text-text transition-colors text-sm">
                  Help Center
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-text-muted hover:text-text transition-colors text-sm">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-text-dark/20 text-center">
          <p className="text-text-muted text-sm">
            © {new Date().getFullYear()} VelvetChat. All rights reserved. This platform provides fictional digital entertainment interactions only.
          </p>
        </div>
      </div>
    </footer>
  );
}

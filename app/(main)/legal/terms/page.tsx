export default function TermsOfServicePage() {
  return (
    <div className="py-12">
      <div className="container-custom max-w-4xl">
        <h1 className="text-4xl font-bold mb-8">Terms of Service</h1>
        
        <div className="prose prose-invert max-w-none space-y-6 text-text-muted">
          <section>
            <h2 className="text-2xl font-semibold text-text mb-4">1. Acceptance of Terms</h2>
            <p>
              By accessing and using VelvetChat ("the Platform"), you accept and agree to be bound by the terms and provisions of this agreement. If you do not agree to these Terms of Service, please do not use the Platform.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-text mb-4">2. Platform Description</h2>
            <p>
              <strong>VelvetChat is an interactive digital entertainment platform providing fictional character conversations for entertainment purposes only.</strong>
            </p>
            <p className="mt-2">
              The Platform enables users to engage in text-based conversations with fictional characters. All interactions are digital and occur exclusively within the Platform.
            </p>
            <p className="mt-2 font-semibold text-accent">
              IMPORTANT: VelvetChat does not facilitate, arrange, or enable any real-world meetings, services, or physical interactions of any kind. All content and interactions are purely fictional and for entertainment purposes only.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-text mb-4">3. User Eligibility</h2>
            <p>
              You must be at least 18 years old to use this Platform. By using VelvetChat, you represent and warrant that you are at least 18 years of age.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-text mb-4">4. Account Registration</h2>
            <p>To use certain features of the Platform, you must create an account. You agree to:</p>
            <ul className="list-disc list-inside space-y-2 mt-2">
              <li>Provide accurate, current, and complete information during registration</li>
              <li>Maintain the security of your password and account</li>
              <li>Notify us immediately of any unauthorized use of your account</li>
              <li>Accept responsibility for all activities that occur under your account</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-text mb-4">5. Credits and Payment</h2>
            <p>
              VelvetChat operates on a credit-based system. Users purchase credits to send messages to characters. Credit purchases are final and non-refundable except as required by law or at our sole discretion.
            </p>
            <p className="mt-2">
              Payment processing is handled securely through third-party payment providers. We do not store your payment card information.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-text mb-4">6. Prohibited Conduct</h2>
            <p>You agree NOT to:</p>
            <ul className="list-disc list-inside space-y-2 mt-2">
              <li>Use the Platform for any illegal purpose</li>
              <li>Harass, abuse, or harm other users or staff</li>
              <li>Attempt to arrange real-world meetings or services</li>
              <li>Share personal contact information for off-platform communication</li>
              <li>Attempt to circumvent the credit system</li>
              <li>Use automated systems or bots to access the Platform</li>
              <li>Reverse engineer, decompile, or disassemble any part of the Platform</li>
              <li>Violate any applicable laws or regulations</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-text mb-4">7. Fictional Content Disclaimer</h2>
            <p className="font-semibold text-accent">
              All characters on VelvetChat are entirely fictional. Any resemblance to real persons, living or dead, is purely coincidental. Character responses are generated for entertainment purposes and should not be considered as professional advice of any kind.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-text mb-4">8. Intellectual Property</h2>
            <p>
              All content on the Platform, including but not limited to text, graphics, logos, and software, is the property of VelvetChat or its licensors and is protected by copyright and other intellectual property laws.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-text mb-4">9. Termination</h2>
            <p>
              We reserve the right to suspend or terminate your account and access to the Platform at our sole discretion, without notice, for conduct that we believe violates these Terms of Service or is harmful to other users, us, or third parties, or for any other reason.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-text mb-4">10. Limitation of Liability</h2>
            <p>
              VelvetChat is provided "as is" without warranties of any kind. We shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use or inability to use the Platform.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-text mb-4">11. Changes to Terms</h2>
            <p>
              We reserve the right to modify these Terms of Service at any time. We will notify users of any material changes. Your continued use of the Platform after changes constitutes acceptance of the modified terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-text mb-4">12. Contact Information</h2>
            <p>
              For questions about these Terms of Service, please contact us through the Platform's support channel.
            </p>
          </section>

          <div className="mt-12 p-6 bg-background-card rounded-lg border border-accent/20">
            <p className="text-sm text-text-dark">
              Last updated: {new Date().toLocaleDateString()}
            </p>
            <p className="text-sm text-accent mt-2 font-semibold">
              By using VelvetChat, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

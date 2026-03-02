export default function PrivacyPolicyPage() {
  return (
    <div className="py-12">
      <div className="container-custom max-w-4xl">
        <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>
        
        <div className="prose prose-invert max-w-none space-y-6 text-text-muted">
          <section>
            <h2 className="text-2xl font-semibold text-text mb-4">1. Introduction</h2>
            <p>
              VelvetChat ("we," "our," or "us") respects your privacy and is committed to protecting your personal data. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our Platform.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-text mb-4">2. Information We Collect</h2>
            
            <h3 className="text-xl font-semibold text-text mt-4 mb-2">2.1 Information You Provide</h3>
            <ul className="list-disc list-inside space-y-2">
              <li>Account information (email address, name)</li>
              <li>Payment information (processed securely through third-party providers)</li>
              <li>Messages and conversations with characters</li>
              <li>Support communications</li>
            </ul>

            <h3 className="text-xl font-semibold text-text mt-4 mb-2">2.2 Automatically Collected Information</h3>
            <ul className="list-disc list-inside space-y-2">
              <li>Device information (IP address, browser type, operating system)</li>
              <li>Usage data (pages visited, features used, time spent)</li>
              <li>Cookies and similar tracking technologies</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-text mb-4">3. How We Use Your Information</h2>
            <p>We use collected information to:</p>
            <ul className="list-disc list-inside space-y-2 mt-2">
              <li>Provide and maintain the Platform services</li>
              <li>Process payments and manage your credit balance</li>
              <li>Personalize your experience</li>
              <li>Communicate with you about your account and platform updates</li>
              <li>Detect and prevent fraud or abuse</li>
              <li>Comply with legal obligations</li>
              <li>Improve our services and develop new features</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-text mb-4">4. Data Storage and Security</h2>
            <p>
              We implement appropriate technical and organizational security measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction.
            </p>
            <p className="mt-2">
              Your conversations and personal data are encrypted and stored securely. We use industry-standard security practices including SSL/TLS encryption for data transmission.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-text mb-4">5. Information Sharing and Disclosure</h2>
            <p>We do NOT sell your personal data. We may share your information only in the following circumstances:</p>
            <ul className="list-disc list-inside space-y-2 mt-2">
              <li>With service providers who assist in operating the Platform (e.g., payment processors, hosting providers)</li>
              <li>When required by law or to respond to legal process</li>
              <li>To protect our rights, privacy, safety, or property</li>
              <li>With your explicit consent</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-text mb-4">6. Your Privacy Rights</h2>
            <p>You have the right to:</p>
            <ul className="list-disc list-inside space-y-2 mt-2">
              <li>Access and receive a copy of your personal data</li>
              <li>Correct inaccurate or incomplete data</li>
              <li>Request deletion of your personal data</li>
              <li>Object to or restrict certain processing of your data</li>
              <li>Withdraw consent where processing is based on consent</li>
              <li>Data portability</li>
            </ul>
            <p className="mt-2">
              To exercise these rights, please contact us through the Platform's support channel.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-text mb-4">7. Conversation Privacy</h2>
            <p className="font-semibold text-accent">
              Your conversations with characters are private and are not shared with other users. However, platform administrators may access conversation data for moderation, abuse prevention, and service improvement purposes.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-text mb-4">8. Data Retention</h2>
            <p>
              We retain your personal data for as long as necessary to provide our services and comply with legal obligations. When you delete your account, we will delete or anonymize your personal data, except where we are required to retain it by law.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-text mb-4">9. Children's Privacy</h2>
            <p>
              VelvetChat is not intended for users under 18 years of age. We do not knowingly collect personal data from children. If you believe we have collected information from a child, please contact us immediately.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-text mb-4">10. Cookies and Tracking</h2>
            <p>
              We use cookies and similar technologies to enhance your experience, analyze usage, and provide personalized content. You can control cookie settings through your browser, but disabling cookies may affect Platform functionality.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-text mb-4">11. Third-Party Links</h2>
            <p>
              The Platform may contain links to third-party websites. We are not responsible for the privacy practices of these external sites. We encourage you to read their privacy policies.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-text mb-4">12. Changes to Privacy Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the new policy on this page and updating the "Last updated" date.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-text mb-4">13. Contact Us</h2>
            <p>
              If you have questions or concerns about this Privacy Policy or our data practices, please contact us through the Platform's support channel.
            </p>
          </section>

          <div className="mt-12 p-6 bg-background-card rounded-lg border border-accent/20">
            <p className="text-sm text-text-dark">
              Last updated: {new Date().toLocaleDateString()}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

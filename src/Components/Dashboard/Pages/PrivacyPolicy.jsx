import { useEffect } from "react";
import "../../../Styles/PageStyles/PrivacyPolicy.css";

export const PrivacyPolicy = ({setIsMenuPage}) => {
  useEffect(()=>{
    setIsMenuPage(false)
  })
  return (
    <main className="privacy-page">
      <article className="privacy-container">
        <header className="privacy-header">
          <span className="privacy-brand">PARMIGIANO</span>
          <span className="privacy-subtitle">ITALIAN RESTAURANT</span>

          <div className="privacy-divider" />

          <h1>Privacy Policy</h1>

          <p>
            Your privacy matters to us. Learn how we collect, use, and protect
            your information.
          </p>

          <span className="privacy-updated">
            Last updated: December 20, 2026
          </span>
        </header>

        <div className="privacy-content">
          <section>
            <h2>1. Introduction</h2>
            <p>
              Parmigiano Italian Restaurant ("Parmigiano", "we", "our", or "us")
              respects your privacy and is committed to protecting your personal
              information.
            </p>
            <p>
              This Privacy Policy explains how we collect, use, store, and
              protect your information when you visit our website, create an
              account, or use our services.
            </p>
          </section>

          <section>
            <h2>2. Information We Collect</h2>
            <p>We may collect the following information:</p>

            <h3>Account Information</h3>
            <ul>
              <li>Email address.</li>
              <li>Username.</li>
              <li>Password (stored in a securely hashed format).</li>
              <li>Account registration and authentication information.</li>
            </ul>

            <h3>Technical Information</h3>
            <ul>
              <li>IP address.</li>
              <li>Browser and device information.</li>
              <li>Session and authentication data.</li>
              <li>Technical information necessary for website security.</li>
            </ul>

            <h3>Communication Information</h3>
            <ul>
              <li>Information you provide when contacting us.</li>
              <li>
                Email verification and account-related communication records.
              </li>
            </ul>
          </section>

          <section>
            <h2>3. How We Use Your Information</h2>
            <p>We use collected information to:</p>
            <ul>
              <li>Create and manage user accounts.</li>
              <li>Verify email addresses during registration.</li>
              <li>Authenticate users and maintain secure sessions.</li>
              <li>Provide access to account-related features.</li>
              <li>Respond to customer inquiries.</li>
              <li>
                Protect our website against unauthorized access and abuse.
              </li>
              <li>Maintain and improve website functionality.</li>
            </ul>
            <p>We do not sell your personal information.</p>
          </section>

          <section>
            <h2>4. Email Verification and Communication</h2>
            <p>
              When you register an account, we may send a verification email
              containing a temporary verification code.
            </p>
            <p>
              This code is used to confirm ownership of your email address.
              Verification codes are temporary and expire after a limited
              period.
            </p>
            <p>
              We may also send essential account-related emails, such as
              password-reset instructions and security notifications.
            </p>
          </section>

          <section>
            <h2>5. Google Services</h2>
            <p>
              Our website may use Google services, including the Gmail API, to
              facilitate email delivery. Relevant information may be processed
              by Google in accordance with its privacy policies and applicable
              service terms.
            </p>
            <p>
              Our use of Google APIs is subject to the applicable Google API
              Services User Data Policy.
            </p>
            <p>
              We do not use Gmail API data for advertising or sell Google user
              data.
            </p>
            <p>
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
              >
                Google Privacy Policy
              </a>
            </p>
            <p>
              <a
                href="https://developers.google.com/terms/api-services-user-data-policy"
                target="_blank"
                rel="noopener noreferrer"
              >
                Google API Services User Data Policy
              </a>
            </p>
          </section>

          <section>
            <h2>6. Data Storage and Security</h2>
            <p>
              We take reasonable technical and organizational measures to
              protect personal information against unauthorized access,
              disclosure, alteration, or destruction.
            </p>
            <ul>
              <li>Secure password hashing.</li>
              <li>HTTPS encryption during data transmission.</li>
              <li>Protected authentication sessions.</li>
              <li>Access controls and authorization checks.</li>
              <li>Security monitoring and abuse prevention.</li>
            </ul>
            <p>
              Our website infrastructure may use third-party providers,
              including Cloudflare and database hosting providers, to operate
              and protect our services.
            </p>
            <p>
              However, no method of electronic storage or transmission is
              completely secure.
            </p>
          </section>

          <section>
            <h2>7. Data Sharing</h2>
            <p>We do not sell, rent, or trade personal information.</p>
            <p>
              Information may be processed by trusted service providers when
              necessary to host our website, store account information, deliver
              emails, maintain security, or comply with legal obligations.
            </p>
          </section>

          <section>
            <h2>8. Data Retention</h2>
            <p>
              We retain personal information only for as long as reasonably
              necessary to provide our services, maintain account security,
              resolve disputes, and comply with applicable legal obligations.
            </p>
            <p>
              When information is no longer necessary, we take reasonable steps
              to delete or anonymize it.
            </p>
          </section>

          <section>
            <h2>9. Your Privacy Rights</h2>
            <p>Depending on applicable law, you may have the right to:</p>
            <ul>
              <li>Request access to your personal information.</li>
              <li>Request correction of inaccurate information.</li>
              <li>
                Request deletion of your account and associated information.
              </li>
              <li>Ask questions about how your information is processed.</li>
              <li>Withdraw consent where processing is based on consent.</li>
            </ul>
          </section>

          <section>
            <h2>10. Children's Privacy</h2>
            <p>
              Our website is not intentionally designed to collect personal
              information from children in violation of applicable laws.
            </p>
          </section>

          <section>
            <h2>11. Changes to This Privacy Policy</h2>
            <p>
              We may update this Privacy Policy from time to time to reflect
              changes in our services, technology, or legal requirements.
            </p>
            <p>
              Any updates will be published on this page with a revised "Last
              updated" date.
            </p>
          </section>

          <section>
            <h2>12. Contact Information</h2>
            <p>
              For questions, concerns, or requests regarding this Privacy
              Policy, please contact us:
            </p>

            <div className="privacy-contact">
              <strong>Parmigiano Italian Restaurant</strong>
              <span>Gyumri, Armenia</span>
              <a href="https://parmigiano-gyumri.com/">
                https://parmigiano-gyumri.com
              </a>
              <a href="mailto:YOUR_EMAIL@example.com">YOUR_EMAIL@example.com</a>
            </div>
          </section>
        </div>

        <footer className="privacy-footer">
          <span>PARMIGIANO ITALIAN RESTAURANT</span>
          <p>Made with passion, served with love.</p>
          <small>
            © {new Date().getFullYear()} Parmigiano. All rights reserved.
          </small>
        </footer>
      </article>
    </main>
  );
};

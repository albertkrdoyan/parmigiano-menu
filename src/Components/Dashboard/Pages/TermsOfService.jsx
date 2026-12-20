import { useEffect } from "react";
import "../../../Styles/PageStyles/PrivacyPolicy.css";

export const TermsOfService = ({setIsMenuPage}) => {
  useEffect(() => {
    setIsMenuPage(false);
  });
  return (
    <main className="privacy-page">
      <article className="privacy-container">
        <header className="privacy-header">
          <span className="privacy-brand">PARMIGIANO</span>
          <span className="privacy-subtitle">ITALIAN RESTAURANT</span>

          <div className="privacy-divider" />

          <h1>Terms of Service</h1>

          <p>
            Please read these terms carefully before using our website and
            services.
          </p>

          <span className="privacy-updated">
            Last updated: December 20, 2026
          </span>
        </header>

        <div className="privacy-content">
          <section>
            <h2>1. Acceptance of Terms</h2>
            <p>
              Welcome to Parmigiano Italian Restaurant ("Parmigiano", "we",
              "our", or "us"). By accessing or using our website, you agree to
              comply with these Terms of Service.
            </p>
            <p>
              If you do not agree with these terms, please do not use our
              website or services.
            </p>
          </section>

          <section>
            <h2>2. Our Services</h2>
            <p>
              Our website provides information about Parmigiano Italian
              Restaurant, including our menu, restaurant information, and
              available online features.
            </p>
            <p>
              Certain features may require users to create an account and
              provide accurate registration information.
            </p>
          </section>

          <section>
            <h2>3. User Accounts</h2>
            <p>When creating an account, you agree to:</p>
            <ul>
              <li>Provide accurate and up-to-date information.</li>
              <li>Use a valid email address.</li>
              <li>Complete email verification when required.</li>
              <li>Keep your login credentials confidential.</li>
              <li>Notify us of suspected unauthorized account access.</li>
            </ul>
            <p>
              You are responsible for activities performed through your account,
              to the extent permitted by applicable law.
            </p>
            <p>
              We reserve the right to restrict or suspend accounts involved in
              fraudulent, abusive, or unauthorized activities.
            </p>
          </section>

          <section>
            <h2>4. Acceptable Use</h2>
            <p>You agree not to:</p>
            <ul>
              <li>Use our website for unlawful purposes.</li>
              <li>Attempt to gain unauthorized access to our systems.</li>
              <li>Interfere with website functionality or security.</li>
              <li>Submit false, misleading, or fraudulent information.</li>
              <li>Distribute malicious software or harmful content.</li>
              <li>Abuse registration, authentication, or email services.</li>
            </ul>
          </section>

          <section>
            <h2>5. Menu and Pricing</h2>
            <p>
              Menu items, descriptions, availability, and prices displayed on
              our website may change without prior notice.
            </p>
            <p>
              We make reasonable efforts to keep menu information accurate, but
              occasional errors or outdated information may occur.
            </p>
            <p>
              Please contact the restaurant to confirm current prices,
              availability, and ingredient information when necessary.
            </p>
          </section>

          <section>
            <h2>6. Orders and Payments</h2>
            <p>
              If online ordering or payment features are available, additional
              conditions may apply.
            </p>
            <p>
              Orders are subject to availability and confirmation by the
              restaurant.
            </p>
            <p>
              Applicable prices, payment conditions, delivery arrangements, and
              cancellation policies will be presented through the relevant
              ordering process.
            </p>
          </section>

          <section>
            <h2>7. Intellectual Property</h2>
            <p>
              Website content, including text, graphics, logos, images, design
              elements, and other materials, belongs to Parmigiano or its
              respective rights holders unless otherwise stated.
            </p>
            <p>
              You may not reproduce, distribute, modify, or commercially use our
              content without prior permission from the relevant rights holder.
            </p>
          </section>

          <section>
            <h2>8. Third-Party Services</h2>
            <p>
              Our website may rely on third-party services for hosting,
              authentication, email delivery, and security.
            </p>
            <p>
              These services may have their own terms and privacy policies. We
              are not responsible for independent third-party websites or
              services beyond our reasonable control.
            </p>
          </section>

          <section>
            <h2>9. Disclaimer and Limitation of Liability</h2>
            <p>
              We make reasonable efforts to maintain website availability and
              accuracy. However, we do not guarantee uninterrupted, error-free,
              or completely secure operation.
            </p>
            <p>
              To the extent permitted by applicable law, Parmigiano shall not be
              liable for indirect or incidental damages arising from the use of
              our website.
            </p>
            <p>
              Nothing in these terms excludes liability that cannot legally be
              excluded.
            </p>
          </section>

          <section>
            <h2>10. Privacy</h2>
            <p>
              Your use of our website is also subject to our Privacy Policy,
              which explains how we collect and process personal information.
            </p>
            <a href="/privacy-policy">Read our Privacy Policy</a>
          </section>

          <section>
            <h2>11. Changes to These Terms</h2>
            <p>
              We may update these Terms of Service periodically to reflect
              changes in our services, operations, or legal requirements.
            </p>
            <p>
              Updated terms will be published on this page with a revised update
              date.
            </p>
            Continued use of our website after changes take effect is subject to
            applicable law.
          </section>

          <section>
            <h2>12. Governing Law</h2>
            <p>
              These Terms of Service are governed by the applicable laws of the
              Republic of Armenia, without limiting any mandatory consumer
              protections that may apply.
            </p>
          </section>

          <section>
            <h2>13. Contact Information</h2>
            <p>
              For questions regarding these Terms of Service, please contact us:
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
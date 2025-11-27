import { PolicyKey } from '../types';

interface PolicyContent {
  title: string;
  lastUpdated: string;
  content: string;
}

export const POLICIES: Record<PolicyKey, PolicyContent> = {
  privacy: {
    title: "Privacy Policy",
    lastUpdated: "February 12, 2025",
    content: `
      <h3 class="text-lg font-bold text-legal-900 mt-6 mb-2">1. Introduction</h3>
      <p class="mb-4">Jurisdict AI ("we", "us", or "our") is committed to protecting the privacy of our users ("you"). This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our legal research engine. We adhere strictly to the Personal Information Protection and Electronic Documents Act (PIPEDA) and applicable provincial privacy legislation.</p>

      <h3 class="text-lg font-bold text-legal-900 mt-6 mb-2">2. Information We Collect</h3>
      <p class="mb-4">We collect information to provide and improve our Services:</p>
      <ul class="list-disc pl-5 mb-4 space-y-2">
        <li><strong>Account Information:</strong> Name, email address, law firm affiliation, and Law Society number (for verification).</li>
        <li><strong>Usage Data:</strong> Log data, IP addresses, browser type, pages visited, and query timestamps to monitor system performance and security.</li>
        <li><strong>Payment Information:</strong> We do not store credit card details. Payment processing is handled by our third-party provider (Stripe), which adheres to PCI-DSS standards.</li>
      </ul>

      <h3 class="text-lg font-bold text-legal-900 mt-6 mb-2">3. Use of Legal Data & Queries</h3>
      <p class="mb-4"><strong>Client Privilege & Confidentiality:</strong> Queries submitted to the Jurisdict engine are processed using stateless compute instances. We do not use your proprietary client queries to train our foundational models. Your specific inputs are transient and are not stored in our persistent training datasets.</p>

      <h3 class="text-lg font-bold text-legal-900 mt-6 mb-2">4. Data Sharing and Disclosure</h3>
      <p class="mb-4">We do not sell your personal data. We may share information with:</p>
      <ul class="list-disc pl-5 mb-4 space-y-2">
         <li><strong>Service Providers:</strong> Cloud hosting (AWS Canada/Google Cloud), payment processors, and customer support tools, strictly for the purpose of providing the Service.</li>
         <li><strong>Legal Obligations:</strong> If required by law, court order, or governmental regulation.</li>
      </ul>

      <h3 class="text-lg font-bold text-legal-900 mt-6 mb-2">5. Data Residency</h3>
      <p class="mb-4">All core data processing and storage occur within Canada (primarily AWS Canada Central / Google Cloud North). We ensure that data residency requirements for Canadian legal professionals are met to help you comply with Law Society regulations regarding client data.</p>

      <h3 class="text-lg font-bold text-legal-900 mt-6 mb-2">6. Your Rights</h3>
      <p class="mb-4">Under Canadian privacy laws, you have the right to request access to, correction of, or deletion of your personal data. To exercise these rights, please contact our Compliance Officer.</p>

      <h3 class="text-lg font-bold text-legal-900 mt-6 mb-2">7. Contact</h3>
      <p class="mb-4">For privacy concerns, please contact our Compliance Officer at privacy@jurisdict.ca.</p>
    `
  },
  terms: {
    title: "Terms of Service",
    lastUpdated: "February 12, 2025",
    content: `
      <h3 class="text-lg font-bold text-legal-900 mt-6 mb-2">1. Acceptance of Terms</h3>
      <p class="mb-4">By accessing or using Jurisdict AI, you agree to be bound by these Terms of Service. If you do not agree, strictly do not use the service. These Terms constitute a binding legal agreement between you and Jurisdict AI.</p>

      <h3 class="text-lg font-bold text-legal-900 mt-6 mb-2">2. Eligibility</h3>
      <p class="mb-4">You must be at least 18 years old and a qualified legal professional or authorized legal support staff to use this Service. By using the Service, you represent and warrant that you have the right, authority, and capacity to enter into this agreement.</p>

      <h3 class="text-lg font-bold text-legal-900 mt-6 mb-2">3. No Legal Advice</h3>
      <p class="mb-4"><strong>IMPORTANT:</strong> Jurisdict AI is a research tool for qualified legal professionals. It is <strong>not</strong> a lawyer and does not provide legal advice. The generated memos are starting points for research and must be verified by a licensed lawyer. We accept no liability for reliance on generated content. You retain full professional responsibility for any advice you give to clients based on Jurisdict outputs.</p>

      <h3 class="text-lg font-bold text-legal-900 mt-6 mb-2">4. Account Registration</h3>
      <p class="mb-4">You agree to provide accurate, current, and complete information during the registration process. You are responsible for safeguarding your password. You agree not to disclose your password to any third party and to take sole responsibility for any activities or actions under your account.</p>

      <h3 class="text-lg font-bold text-legal-900 mt-6 mb-2">5. Intellectual Property</h3>
      <ul class="list-disc pl-5 mb-4 space-y-2">
        <li><strong>Our IP:</strong> The Jurisdict platform, algorithms, software, and content (excluding user content) are the exclusive property of Jurisdict AI and its licensors.</li>
        <li><strong>Your IP:</strong> You retain ownership of the queries you input and the specific memos generated for your use ("User Content"). You grant us a limited, non-exclusive license to process this content solely to provide the Service to you.</li>
      </ul>

      <h3 class="text-lg font-bold text-legal-900 mt-6 mb-2">6. Payment Terms</h3>
      <p class="mb-4">Services are billed on a subscription basis. You agree to pay all fees in accordance with the pricing plan selected. Subscriptions renew automatically unless cancelled at least 24 hours before the end of the current billing period.</p>

      <h3 class="text-lg font-bold text-legal-900 mt-6 mb-2">7. Limitation of Liability</h3>
      <p class="mb-4">To the maximum extent permitted by applicable law, Jurisdict AI shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the Service.</p>
      
      <h3 class="text-lg font-bold text-legal-900 mt-6 mb-2">8. Indemnification</h3>
      <p class="mb-4">You agree to defend, indemnify, and hold harmless Jurisdict AI and its employees, contractors, agents, officers, and directors, from and against any and all claims, damages, obligations, losses, liabilities, costs or debt, and expenses arising from your use of and access to the Service, or your violation of these Terms.</p>

      <h3 class="text-lg font-bold text-legal-900 mt-6 mb-2">9. Governing Law</h3>
      <p class="mb-4">These Terms are governed by the laws of the Province of Ontario and the laws of Canada applicable therein, without regard to conflict of law principles.</p>
    `
  },
  security: {
    title: "Security Standards",
    lastUpdated: "February 12, 2025",
    content: `
      <h3 class="text-lg font-bold text-legal-900 mt-6 mb-2">1. Infrastructure Security</h3>
      <p class="mb-4">Our infrastructure is hosted on enterprise-grade cloud providers (AWS/GCP) with ISO 27001, SOC 2 Type II, and PCI-DSS Level 1 certifications. We utilize a multi-layered security approach including VPCs, private subnets, and strict firewall rules.</p>

      <h3 class="text-lg font-bold text-legal-900 mt-6 mb-2">2. Data Encryption</h3>
      <p class="mb-4">All data is encrypted in transit using TLS 1.3 (Transport Layer Security) and at rest using AES-256 encryption standards. Key management is handled through dedicated HSMs (Hardware Security Modules) with strict rotation policies.</p>

      <h3 class="text-lg font-bold text-legal-900 mt-6 mb-2">3. Access Control & Authentication</h3>
      <p class="mb-4">We employ the principle of least privilege. Employee access to production environments is strictly limited, logged, and audited. We use Multi-Factor Authentication (MFA) across all internal systems and enforce strong password policies.</p>

      <h3 class="text-lg font-bold text-legal-900 mt-6 mb-2">4. Incident Response</h3>
      <p class="mb-4">We maintain a comprehensive Incident Response Plan. In the event of a confirmed data breach affecting your personal information, we will notify you and relevant regulatory authorities within the timelines mandated by PIPEDA (generally as soon as feasible).</p>

      <h3 class="text-lg font-bold text-legal-900 mt-6 mb-2">5. Vulnerability Management</h3>
      <p class="mb-4">We conduct regular automated vulnerability scans and engage third-party security firms for periodic penetration testing of our application and infrastructure.</p>
    `
  },
  cookies: {
    title: "Cookie Policy",
    lastUpdated: "February 12, 2025",
    content: `
      <h3 class="text-lg font-bold text-legal-900 mt-6 mb-2">1. What are Cookies?</h3>
      <p class="mb-4">Cookies are small text files stored on your device when you visit our website. They help us ensure the site functions correctly, securely, and efficiently.</p>

      <h3 class="text-lg font-bold text-legal-900 mt-6 mb-2">2. Types of Cookies We Use</h3>
      <ul class="list-disc pl-5 mb-4 space-y-2">
        <li><strong>Essential Cookies:</strong> Strictly necessary for the website to function (e.g., authentication sessions, CSRF protection). These cannot be switched off.</li>
        <li><strong>Analytics Cookies:</strong> Help us understand how users interact with the tool so we can improve the hierarchy logic. We use aggregated, anonymized data for this purpose.</li>
        <li><strong>Functional Cookies:</strong> Enable the website to provide enhanced functionality and personalization (e.g., remembering your language preference).</li>
      </ul>

      <h3 class="text-lg font-bold text-legal-900 mt-6 mb-2">3. Third-Party Cookies</h3>
      <p class="mb-4">We may use trusted third-party services (such as Stripe for payments) that may place cookies on your device to ensure secure transaction processing.</p>

      <h3 class="text-lg font-bold text-legal-900 mt-6 mb-2">4. Managing Cookies</h3>
      <p class="mb-4">You can control or delete cookies via your browser settings. However, disabling essential cookies may affect your ability to log in or use the research engine effectively.</p>
    `
  },
  refund: {
    title: "Refund Policy",
    lastUpdated: "February 12, 2025",
    content: `
      <h3 class="text-lg font-bold text-legal-900 mt-6 mb-2">1. 7-Day Money-Back Guarantee</h3>
      <p class="mb-4">We want you to be completely satisfied with Jurisdict. If you are not satisfied with our service for any reason, you may request a full refund within the first 7 days of your initial subscription purchase.</p>

      <h3 class="text-lg font-bold text-legal-900 mt-6 mb-2">2. Eligibility for Refunds</h3>
      <ul class="list-disc pl-5 mb-4 space-y-2">
        <li>Refund requests must be submitted within 7 calendar days of the initial charge.</li>
        <li>The guarantee applies only to the first subscription term (monthly or annual).</li>
        <li>Accounts terminated for violation of our Terms of Service are not eligible for refunds.</li>
      </ul>

      <h3 class="text-lg font-bold text-legal-900 mt-6 mb-2">3. Subscription Cancellations</h3>
      <p class="mb-4">You may cancel your subscription at any time via your account settings. 
      <br/><br/>
      <strong>Monthly Plans:</strong> Cancellation takes effect at the end of the current billing cycle. No partial refunds are issued for the remainder of the month after the 7-day window.
      <br/><br/>
      <strong>Annual Plans:</strong> If you cancel within the first 30 days, you are eligible for a pro-rated refund for the unused months. After 30 days, cancellation takes effect at the end of the current annual term.</p>

      <h3 class="text-lg font-bold text-legal-900 mt-6 mb-2">4. Requesting a Refund</h3>
      <p class="mb-4">To request a refund, please email <a href="mailto:support@jurisdict.ca" class="text-legal-accent hover:underline">support@jurisdict.ca</a> with your account email and transaction date. We typically process refunds within 5-10 business days.</p>
    `
  }
};
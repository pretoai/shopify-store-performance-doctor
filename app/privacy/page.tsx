export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="mx-auto max-w-4xl px-6">
        <div className="bg-white shadow-lg rounded-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Privacy Policy</h1>
          <p className="text-sm text-gray-600 mb-8">Effective Date: January 2025</p>

          <div className="prose prose-lg max-w-none">
            <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">1. Information We Collect</h2>
            <h3 className="text-lg font-medium text-gray-900 mt-6 mb-3">1.1 Account Information</h3>
            <ul className="list-disc pl-6 mb-4 text-gray-700">
              <li>Shopify store domain and basic store information</li>
              <li>Email address and contact details</li>
              <li>Billing information (processed securely through payment providers)</li>
            </ul>

            <h3 className="text-lg font-medium text-gray-900 mt-6 mb-3">1.2 Store Data</h3>
            <ul className="list-disc pl-6 mb-4 text-gray-700">
              <li>Product information, themes, and store configuration</li>
              <li>Performance metrics and analytics data</li>
              <li>Customer behavior data (aggregated and anonymized)</li>
            </ul>

            <h3 className="text-lg font-medium text-gray-900 mt-6 mb-3">1.3 Usage Data</h3>
            <ul className="list-disc pl-6 mb-4 text-gray-700">
              <li>How you interact with our Service</li>
              <li>Feature usage and preferences</li>
              <li>Error logs and performance data</li>
            </ul>

            <h3 className="text-lg font-medium text-gray-900 mt-6 mb-3">1.4 Technical Data</h3>
            <ul className="list-disc pl-6 mb-6 text-gray-700">
              <li>IP address and browser information</li>
              <li>Device type and operating system</li>
              <li>Cookies and similar tracking technologies</li>
            </ul>

            <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">2. How We Use Your Information</h2>
            <h3 className="text-lg font-medium text-gray-900 mt-6 mb-3">2.1 Service Delivery</h3>
            <ul className="list-disc pl-6 mb-4 text-gray-700">
              <li>Perform store audits and generate recommendations</li>
              <li>Calculate health scores and revenue projections</li>
              <li>Provide customer support and technical assistance</li>
            </ul>

            <h3 className="text-lg font-medium text-gray-900 mt-6 mb-3">2.2 Service Improvement</h3>
            <ul className="list-disc pl-6 mb-4 text-gray-700">
              <li>Analyze usage patterns to improve our algorithms</li>
              <li>Develop new features and functionality</li>
              <li>Conduct research and analytics</li>
            </ul>

            <h3 className="text-lg font-medium text-gray-900 mt-6 mb-3">2.3 Communication</h3>
            <ul className="list-disc pl-6 mb-4 text-gray-700">
              <li>Send audit reports and service notifications</li>
              <li>Provide customer support responses</li>
              <li>Share product updates and relevant information</li>
            </ul>

            <h3 className="text-lg font-medium text-gray-900 mt-6 mb-3">2.4 Legal Compliance</h3>
            <ul className="list-disc pl-6 mb-6 text-gray-700">
              <li>Comply with applicable laws and regulations</li>
              <li>Respond to legal requests and prevent fraud</li>
              <li>Protect our rights and the rights of others</li>
            </ul>

            <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">3. Information Sharing</h2>
            <h3 className="text-lg font-medium text-gray-900 mt-6 mb-3">3.1 We Do Not Sell Your Data</h3>
            <ul className="list-disc pl-6 mb-4 text-gray-700">
              <li>We never sell personal information to third parties</li>
              <li>We do not share individual store data with competitors</li>
              <li>We maintain strict confidentiality of your business information</li>
            </ul>

            <h3 className="text-lg font-medium text-gray-900 mt-6 mb-3">3.2 Limited Sharing</h3>
            <ul className="list-disc pl-6 mb-6 text-gray-700">
              <li><strong>Service Providers</strong>: Trusted partners who help deliver our Service</li>
              <li><strong>Legal Requirements</strong>: When required by law or to protect rights</li>
              <li><strong>Business Transfers</strong>: In case of merger, acquisition, or sale</li>
              <li><strong>Aggregated Data</strong>: Anonymized, non-identifiable industry insights</li>
            </ul>

            <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">4. Data Security</h2>
            <h3 className="text-lg font-medium text-gray-900 mt-6 mb-3">4.1 Security Measures</h3>
            <ul className="list-disc pl-6 mb-4 text-gray-700">
              <li>Industry-standard encryption for data in transit and at rest</li>
              <li>Secure access controls and authentication</li>
              <li>Regular security audits and monitoring</li>
              <li>Compliance with relevant security standards</li>
            </ul>

            <h3 className="text-lg font-medium text-gray-900 mt-6 mb-3">4.2 Shopify Integration</h3>
            <ul className="list-disc pl-6 mb-6 text-gray-700">
              <li>We use official Shopify APIs with secure OAuth authentication</li>
              <li>We access only the minimum data necessary for our Service</li>
              <li>We comply with Shopify's privacy and security requirements</li>
            </ul>

            <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">5. Data Retention</h2>
            <h3 className="text-lg font-medium text-gray-900 mt-6 mb-3">5.1 Account Data</h3>
            <ul className="list-disc pl-6 mb-4 text-gray-700">
              <li>Retained while your account is active</li>
              <li>Deleted within 30 days of account closure</li>
              <li>Anonymized data may be retained for analytics</li>
            </ul>

            <h3 className="text-lg font-medium text-gray-900 mt-6 mb-3">5.2 Audit Data</h3>
            <ul className="list-disc pl-6 mb-6 text-gray-700">
              <li>Historical audits retained for service continuity</li>
              <li>Personal identifiers removed after account closure</li>
              <li>Aggregated insights may be retained indefinitely</li>
            </ul>

            <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">6. Your Rights</h2>
            <h3 className="text-lg font-medium text-gray-900 mt-6 mb-3">6.1 Access and Control</h3>
            <ul className="list-disc pl-6 mb-4 text-gray-700">
              <li>View and download your data through your account</li>
              <li>Update or correct your information</li>
              <li>Delete your account and associated data</li>
            </ul>

            <h3 className="text-lg font-medium text-gray-900 mt-6 mb-3">6.2 Data Portability</h3>
            <ul className="list-disc pl-6 mb-4 text-gray-700">
              <li>Export your audit history and reports</li>
              <li>Receive data in standard formats</li>
              <li>Transfer data to other services</li>
            </ul>

            <h3 className="text-lg font-medium text-gray-900 mt-6 mb-3">6.3 Communication Preferences</h3>
            <ul className="list-disc pl-6 mb-6 text-gray-700">
              <li>Opt out of marketing communications</li>
              <li>Choose notification preferences</li>
              <li>Control cookie and tracking settings</li>
            </ul>

            <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">7. International Data Transfers</h2>
            <p className="text-gray-700 mb-4">
              Your information may be processed in countries other than your own. We ensure adequate protection through:
            </p>
            <ul className="list-disc pl-6 mb-6 text-gray-700">
              <li>Standard contractual clauses</li>
              <li>Privacy Shield or similar frameworks</li>
              <li>Other approved transfer mechanisms</li>
            </ul>

            <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">8. Children's Privacy</h2>
            <p className="text-gray-700 mb-6">
              Our Service is not intended for children under 16. We do not knowingly collect personal information from children. If we become aware of such collection, we will delete the information promptly.
            </p>

            <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">9. Cookies and Tracking</h2>
            <h3 className="text-lg font-medium text-gray-900 mt-6 mb-3">9.1 Types of Cookies</h3>
            <ul className="list-disc pl-6 mb-4 text-gray-700">
              <li>Essential cookies for Service functionality</li>
              <li>Analytics cookies to understand usage patterns</li>
              <li>Preference cookies to remember your settings</li>
            </ul>

            <h3 className="text-lg font-medium text-gray-900 mt-6 mb-3">9.2 Cookie Control</h3>
            <ul className="list-disc pl-6 mb-6 text-gray-700">
              <li>You can control cookies through browser settings</li>
              <li>Some features may not work with cookies disabled</li>
              <li>Third-party analytics tools may use their own cookies</li>
            </ul>

            <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">10. Changes to Privacy Policy</h2>
            <p className="text-gray-700 mb-6">
              We may update this Privacy Policy to reflect changes in our practices or applicable law. We will notify you of material changes via email or Service notification.
            </p>

            <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">11. Contact Information</h2>
            <p className="text-gray-700 mb-4">For privacy-related questions or requests, contact us at:</p>
            <ul className="list-disc pl-6 mb-6 text-gray-700">
              <li>Email: privacy@fixnocode.com</li>
              <li>Website: https://fixnocode.com/privacy</li>
              <li>Address: Baner, Pune, Maharashtra 411045, India</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
} 
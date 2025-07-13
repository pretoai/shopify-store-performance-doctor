export default function RefundPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="mx-auto max-w-4xl px-6">
        <div className="bg-white shadow-lg rounded-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Refund Policy</h1>
          <p className="text-sm text-gray-600 mb-8">Effective Date: January 2025</p>

          <div className="prose prose-lg max-w-none">
            <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">1. Refund Eligibility</h2>
            <h3 className="text-lg font-medium text-gray-900 mt-6 mb-3">1.1 30-Day Money-Back Guarantee</h3>
            <ul className="list-disc pl-6 mb-4 text-gray-700">
              <li>New subscribers to Pro or Agency plans are eligible for a full refund within 30 days</li>
              <li>Refund applies to the first billing cycle only</li>
              <li>Account must be in good standing with no policy violations</li>
            </ul>

            <h3 className="text-lg font-medium text-gray-900 mt-6 mb-3">1.2 Qualifying Conditions</h3>
            <ul className="list-disc pl-6 mb-6 text-gray-700">
              <li>Service does not perform as described</li>
              <li>Technical issues prevent normal use of features</li>
              <li>Dissatisfaction with service quality or results</li>
            </ul>

            <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">2. Non-Refundable Scenarios</h2>
            <h3 className="text-lg font-medium text-gray-900 mt-6 mb-3">2.1 Usage-Based Restrictions</h3>
            <ul className="list-disc pl-6 mb-4 text-gray-700">
              <li>Accounts that have exceeded reasonable usage limits</li>
              <li>Abuse of our Service or violation of Terms of Service</li>
              <li>Requests made after 30 days from initial subscription</li>
            </ul>

            <h3 className="text-lg font-medium text-gray-900 mt-6 mb-3">2.2 External Circumstances</h3>
            <ul className="list-disc pl-6 mb-6 text-gray-700">
              <li>Changes to Shopify's API affecting our Service</li>
              <li>Issues with your Shopify store preventing audits</li>
              <li>Third-party service interruptions beyond our control</li>
            </ul>

            <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">3. Refund Process</h2>
            <h3 className="text-lg font-medium text-gray-900 mt-6 mb-3">3.1 How to Request</h3>
            <ul className="list-disc pl-6 mb-4 text-gray-700">
              <li>Contact support at support@fixnocode.com</li>
              <li>Include your account email and reason for refund</li>
              <li>Provide specific details about issues encountered</li>
            </ul>

            <h3 className="text-lg font-medium text-gray-900 mt-6 mb-3">3.2 Processing Timeline</h3>
            <ul className="list-disc pl-6 mb-4 text-gray-700">
              <li>Refund requests reviewed within 2 business days</li>
              <li>Approved refunds processed within 5-7 business days</li>
              <li>Refunds issued to original payment method</li>
            </ul>

            <h3 className="text-lg font-medium text-gray-900 mt-6 mb-3">3.3 Account Status</h3>
            <ul className="list-disc pl-6 mb-6 text-gray-700">
              <li>Refunded accounts are downgraded to Free plan</li>
              <li>Access to paid features ends immediately upon refund</li>
              <li>Historical audit data remains accessible</li>
            </ul>

            <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">4. Partial Refunds</h2>
            <h3 className="text-lg font-medium text-gray-900 mt-6 mb-3">4.1 Pro-Rated Refunds</h3>
            <ul className="list-disc pl-6 mb-4 text-gray-700">
              <li>Not applicable for monthly subscriptions</li>
              <li>Annual subscriptions may qualify for pro-rated refunds</li>
              <li>Calculated based on unused months of service</li>
            </ul>

            <h3 className="text-lg font-medium text-gray-900 mt-6 mb-3">4.2 Service Credits</h3>
            <ul className="list-disc pl-6 mb-6 text-gray-700">
              <li>May be offered in lieu of cash refunds</li>
              <li>Applied to future billing cycles</li>
              <li>Non-transferable and expire upon account closure</li>
            </ul>

            <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">5. Billing Disputes</h2>
            <h3 className="text-lg font-medium text-gray-900 mt-6 mb-3">5.1 Unauthorized Charges</h3>
            <ul className="list-disc pl-6 mb-4 text-gray-700">
              <li>Report unauthorized charges within 60 days</li>
              <li>We will investigate and reverse confirmed unauthorized charges</li>
              <li>Cooperation required for dispute resolution</li>
            </ul>

            <h3 className="text-lg font-medium text-gray-900 mt-6 mb-3">5.2 Payment Provider Disputes</h3>
            <ul className="list-disc pl-6 mb-6 text-gray-700">
              <li>Disputes through payment providers (Stripe, Paddle, etc.) are discouraged</li>
              <li>Contact us directly for faster resolution</li>
              <li>Chargebacks may result in account suspension</li>
            </ul>

            <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">6. Service Interruptions</h2>
            <h3 className="text-lg font-medium text-gray-900 mt-6 mb-3">6.1 Extended Downtime</h3>
            <ul className="list-disc pl-6 mb-4 text-gray-700">
              <li>Service credits for confirmed downtime exceeding 24 hours</li>
              <li>Credits calculated based on percentage of monthly fee</li>
              <li>Automatic application to next billing cycle</li>
            </ul>

            <h3 className="text-lg font-medium text-gray-900 mt-6 mb-3">6.2 Feature Limitations</h3>
            <ul className="list-disc pl-6 mb-6 text-gray-700">
              <li>Temporary removal of features does not qualify for refunds</li>
              <li>Alternative solutions or service credits may be provided</li>
              <li>Advance notice given when possible</li>
            </ul>

            <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">7. Subscription Changes</h2>
            <h3 className="text-lg font-medium text-gray-900 mt-6 mb-3">7.1 Upgrades</h3>
            <ul className="list-disc pl-6 mb-4 text-gray-700">
              <li>Immediate access to upgraded features</li>
              <li>Pro-rated billing for plan differences</li>
              <li>No refunds for voluntary upgrades</li>
            </ul>

            <h3 className="text-lg font-medium text-gray-900 mt-6 mb-3">7.2 Downgrades</h3>
            <ul className="list-disc pl-6 mb-6 text-gray-700">
              <li>Changes take effect at next billing cycle</li>
              <li>No refunds for current billing period</li>
              <li>Feature access removed immediately upon downgrade</li>
            </ul>

            <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">8. Contact for Refunds</h2>
            <h3 className="text-lg font-medium text-gray-900 mt-6 mb-3">8.1 Support Channels</h3>
            <ul className="list-disc pl-6 mb-4 text-gray-700">
              <li>Email: support@fixnocode.com</li>
              <li>Help Center: https://fixnocode.com/help</li>
              <li>Expected response time: 24-48 hours</li>
            </ul>

            <h3 className="text-lg font-medium text-gray-900 mt-6 mb-3">8.2 Required Information</h3>
            <ul className="list-disc pl-6 mb-6 text-gray-700">
              <li>Account email address</li>
              <li>Subscription details and payment method</li>
              <li>Detailed reason for refund request</li>
              <li>Screenshots or documentation of issues (if applicable)</li>
            </ul>

            <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">9. Refund Limitations</h2>
            <h3 className="text-lg font-medium text-gray-900 mt-6 mb-3">9.1 Maximum Liability</h3>
            <ul className="list-disc pl-6 mb-4 text-gray-700">
              <li>Refunds limited to amounts actually paid</li>
              <li>No compensation for consequential damages</li>
              <li>No refunds for third-party services or integrations</li>
            </ul>

            <h3 className="text-lg font-medium text-gray-900 mt-6 mb-3">9.2 Final Decisions</h3>
            <ul className="list-disc pl-6 mb-6 text-gray-700">
              <li>Refund decisions are made at our sole discretion</li>
              <li>Repeated refund requests may result in account restrictions</li>
              <li>Abuse of refund policy may lead to account termination</li>
            </ul>

            <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">10. Changes to Refund Policy</h2>
            <p className="text-gray-700 mb-6">
              We reserve the right to modify this Refund Policy at any time. Changes will be effective immediately upon posting. Continued use of our Service constitutes acceptance of changes.
            </p>

            <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">11. Legal Rights</h2>
            <p className="text-gray-700 mb-6">
              This Refund Policy does not affect your statutory rights under applicable consumer protection laws. In some jurisdictions, you may have additional rights that cannot be waived.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
} 
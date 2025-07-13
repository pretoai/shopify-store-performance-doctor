// components/landing/Features.tsx
import { 
    BoltIcon, 
    ShieldCheckIcon, 
    CurrencyDollarIcon,
    DevicePhoneMobileIcon,
    ChartBarIcon,
    CogIcon
  } from '@heroicons/react/24/outline'
  
  const features = [
    {
      name: 'AI That Makes Sense',
      description: 'No more technical jargon. Our AI explains issues in plain English with real examples from your store.',
      icon: BoltIcon,
      example: 'Instead of "Meta description too long" → "Your Blue Widgets page description is cut off in Google. Here\'s what customers see vs. what they should see."'
    },
    {
      name: 'Mobile-First Analysis',
      description: '73% of your customers are on mobile. Every recommendation shows mobile impact first.',
      icon: DevicePhoneMobileIcon,
      example: 'Your desktop looks great, but mobile customers see a broken cart button below the fold.'
    },
    {
      name: 'One-Click Fixes',
      description: 'Generate ready-to-paste code snippets. Turn 2-hour fixes into 30-second copy/paste actions.',
      icon: CogIcon,
      example: 'Get exact CSS code to fix your mobile menu, complete with line-by-line instructions.'
    },
    {
      name: 'Revenue Impact Calculator',
      description: 'See exactly how much each fix will add to your monthly revenue. Focus on what matters most.',
      icon: CurrencyDollarIcon,
      example: 'Fix your cart abandonment first (will add $800/month), then tackle page speed (will add $300/month).'
    },
    {
      name: 'Before/After Screenshots',
      description: 'Visual comparisons show exactly what your customers see vs. what they should see.',
      icon: ChartBarIcon,
      example: 'Side-by-side images showing your current mobile checkout vs. optimized version.'
    },
    {
      name: 'Weekly Health Monitoring',
      description: 'Automated scans catch new issues before they cost you money. Set it and forget it.',
      icon: ShieldCheckIcon,
      example: 'Get alerts when your site speed drops or new SEO issues appear, before customers notice.'
    },
  ]
  
  export default function Features() {
    return (
      <div className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-base font-semibold leading-7 text-indigo-600">
              Why Store Owners Choose Us
            </h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Finally, an audit tool that actually helps
            </p>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              While other tools give you 50-page reports you'll never read, we find the 3-5 fixes 
              that will actually make you money this month.
            </p>
          </div>
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
              {features.map((feature) => (
                <div key={feature.name} className="flex flex-col">
                  <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900">
                    <feature.icon className="h-5 w-5 flex-none text-indigo-600" aria-hidden="true" />
                    {feature.name}
                  </dt>
                  <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                    <p className="flex-auto">{feature.description}</p>
                    <div className="mt-4 p-4 bg-gray-50 rounded-lg border-l-4 border-indigo-500">
                      <p className="text-sm italic text-gray-700">
                        <strong>Example:</strong> {feature.example}
                      </p>
                    </div>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
  
          {/* Call to Action */}
          <div className="mt-16 flex justify-center">
            <div className="inline-flex rounded-md shadow">
              <a
                href="/audit"
                className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 transition-colors"
              >
                See Your Store's Issues
              </a>
            </div>
          </div>
        </div>
      </div>
    )
  }
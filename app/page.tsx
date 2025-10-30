export default function Home() {
  const product = {
    productName: "Instant FAQ Builder & Support Bot",
    tagline: "Make Answers Happen. Everywhere.",
    description: "A no-code, multilingual platform for turning any FAQ document, file, or voice into a custom support bot you can deploy instantly on web, chat, and messaging apps. Designed for office teams and businesses globally—just upload, customize, and launch!",
    targetUsers: [
      "Small and medium businesses (SMEs)",
      "Enterprise teams (HR, IT, operations)",
      "E-commerce stores",
      "Educational institutions",
      "Nonprofits and government info centers",
      "Entrepreneurs and solopreneurs"
    ],
    coreFeatures: [
      "Text, spreadsheet, audio, photo, or chat upload for FAQs",
      "AI-powered clustering, cleaning, and translation (100+ languages)",
      "No-code visual FAQ editing and organization",
      "One-click deployment to website, WhatsApp, Messenger, Slack, Teams, SMS, and more",
      "Premium branding: custom colors, logo, welcome messages",
      "Automatic voice/audio answer generation for accessibility",
      "Continuous learning: suggests new FAQs from real user queries",
      "Data privacy: local/cloud hosting options, user-controlled retention",
      "Analytics dashboard: query volume, satisfaction trends, FAQ gaps"
    ],
    pricingTiers: [
      {
        name: "Free",
        limits: "20 FAQs, 1 language, 1 channel, basic analytics"
      },
      {
        name: "Pro",
        limits: "500 FAQs, 5 languages, 3 channels, advanced branding, audio, enhanced analytics"
      },
      {
        name: "Business",
        limits: "Unlimited FAQs/languages/channels, multi-user, enterprise integrations, private hosting"
      }
    ],
    modernUI: {
      typography: "Sans-serif, accessible contrast",
      colorPalette: ["#0D9488", "#F59E42", "#232B38", "#F3F4F6", "#FFFFFF"],
      designPrinciples: [
        "Minimalist, distraction-free onboarding",
        "Drag-and-drop and visual editing for all FAQ management",
        "Responsive grid layout and mobile-first interface",
        "Real-time previews of FAQ bot across platforms",
        "Simple, card-based analytics dashboard",
        "Animated transition states and success feedback"
      ],
      components: [
        "Dashboard: Usage overview, FAQ list, suggestions",
        "FAQ Editor: Drag/drop Q&As, language toggle, voice recording",
        "Deploy Wizard: Pick channels, brand appearance, preview",
        "Analytics: Trends, unanswered queries, user engagement",
        "Settings: Team/user management, privacy, billing"
      ]
    }
  }

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-teal-700 mb-4">{product.productName}</h1>
        <p className="text-xl text-orange-500 mb-8">{product.tagline}</p>
        <p className="text-lg text-gray-700 mb-8">{product.description}</p>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Target Users</h2>
          <ul className="list-disc list-inside space-y-2">
            {product.targetUsers.map((user, index) => (
              <li key={index} className="text-gray-600">{user}</li>
            ))}
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Core Features</h2>
          <ul className="list-disc list-inside space-y-2">
            {product.coreFeatures.map((feature, index) => (
              <li key={index} className="text-gray-600">{feature}</li>
            ))}
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Pricing Tiers</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {product.pricingTiers.map((tier, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-bold mb-2">{tier.name}</h3>
                <p className="text-gray-600">{tier.limits}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">Modern UI/UX</h2>
          <p className="mb-4"><strong>Typography:</strong> {product.modernUI.typography}</p>
          <p className="mb-4"><strong>Color Palette:</strong> {product.modernUI.colorPalette.join(', ')}</p>
          <h3 className="text-xl font-semibold mb-2">Design Principles</h3>
          <ul className="list-disc list-inside space-y-1 mb-4">
            {product.modernUI.designPrinciples.map((principle, index) => (
              <li key={index} className="text-gray-600">{principle}</li>
            ))}
          </ul>
          <h3 className="text-xl font-semibold mb-2">Components</h3>
          <ul className="list-disc list-inside space-y-1">
            {product.modernUI.components.map((component, index) => (
              <li key={index} className="text-gray-600">{component}</li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  )
}
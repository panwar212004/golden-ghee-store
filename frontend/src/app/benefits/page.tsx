import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Heart, Brain, Flame, Shield, Sparkles, Leaf } from 'lucide-react';

const benefits = [
  {
    icon: Heart,
    title: 'Heart Health',
    description: 'Rich in conjugated linoleic acid (CLA) and omega-3 fatty acids that support cardiovascular health.',
    details: ['Supports healthy cholesterol', 'Rich in omega-3 fatty acids', 'Contains heart-healthy CLA'],
  },
  {
    icon: Brain,
    title: 'Brain Function',
    description: 'Ghee is a natural source of butyric acid and fat-soluble vitamins that nourish brain cells.',
    details: ['Enhances memory', 'Supports cognitive function', 'Rich in fat-soluble vitamins'],
  },
  {
    icon: Flame,
    title: 'Digestive Wellness',
    description: 'Bilona ghee stimulates the secretion of digestive acids and helps in the absorption of nutrients.',
    details: ['Improves nutrient absorption', 'Soothes the digestive tract', 'Supports gut health'],
  },
  {
    icon: Shield,
    title: 'Immune Support',
    description: 'Packed with antioxidants and vitamins A, D, E, and K that strengthen the immune system.',
    details: ['Rich in antioxidants', 'Contains essential vitamins', 'Builds natural immunity'],
  },
  {
    icon: Sparkles,
    title: 'Skin & Hair',
    description: 'The fatty acids in ghee deeply moisturize skin and hair.',
    details: ['Natural moisturizer', 'Promotes healthy skin', 'Strengthens hair follicles'],
  },
  {
    icon: Leaf,
    title: 'Anti-Inflammatory',
    description: 'Ghee contains butyrate, a short-chain fatty acid with powerful anti-inflammatory properties.',
    details: ['Reduces inflammation', 'Supports joint health', 'Natural healing properties'],
  },
];

export default function BenefitsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="py-24 pt-32 bg-gradient-to-b from-primary/10 to-background">
          <div className="container px-6">
            <div className="text-center max-w-3xl mx-auto">
              <span className="inline-block px-4 py-2 mb-4 text-sm font-medium tracking-wider uppercase bg-primary/10 text-primary rounded-full">
                Health Benefits
              </span>
              <h1 className="font-serif text-4xl md:text-6xl font-bold text-foreground mb-6">
                The Power of Pure Ghee
              </h1>
              <p className="text-lg text-muted-foreground">
                Discover why ghee has been revered in Ayurveda for thousands of years.
              </p>
            </div>
          </div>
        </section>

        {/* Benefits Grid */}
        <section className="py-24">
          <div className="container px-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="group bg-card p-8 rounded-2xl border border-gray-200 hover:border-primary/30 hover:shadow-xl transition-all duration-300"
                >
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                    <benefit.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-foreground mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {benefit.description}
                  </p>
                  <ul className="space-y-2">
                    {benefit.details.map((detail, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Comparison Section */}
        <section className="py-24 bg-secondary/30">
          <div className="container px-6">
            <div className="text-center mb-16">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
                Why A2 Bilona Ghee?
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Not all ghee is created equal. Here&apos;s why our traditional Bilona method ghee stands apart.
              </p>
            </div>

            <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
              <div className="bg-card p-8 rounded-2xl border border-gray-200">
                <h3 className="font-serif text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                  <span className="text-2xl">✨</span> A2 Bilona Ghee
                </h3>
                <ul className="space-y-3">
                  {['Made from indigenous A2 cow milk', 'Hand-churned using traditional Bilona method', 'Slow-cooked on wood fire', 'Contains all fat-soluble vitamins', 'Easy to digest'].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm">
                      <span className="text-green-600">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-muted/50 p-8 rounded-2xl border border-gray-200 opacity-75">
                <h3 className="font-serif text-xl font-semibold text-muted-foreground mb-4 flex items-center gap-2">
                  <span className="text-2xl">📦</span> Commercial Ghee
                </h3>
                <ul className="space-y-3 text-muted-foreground">
                  {['Made from mixed breed milk', 'Machine-processed in bulk', 'Quick heating process', 'May lack essential nutrients', 'Can cause digestive discomfort'].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm">
                      <span className="text-red-400">✗</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

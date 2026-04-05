import { Flame, Heart, Brain, Sparkles, Leaf, Shield } from 'lucide-react';

const benefits = [
  {
    icon: Heart,
    title: 'Heart Healthy',
    description: 'Rich in omega-3 fatty acids and CLA, supporting cardiovascular health',
  },
  {
    icon: Brain,
    title: 'Brain Function',
    description: 'Enhances cognitive function and memory with essential fatty acids',
  },
  {
    icon: Flame,
    title: 'High Smoke Point',
    description: 'Perfect for cooking at high temperatures without breaking down',
  },
  {
    icon: Sparkles,
    title: 'Vitamin Rich',
    description: 'Packed with fat-soluble vitamins A, D, E, and K',
  },
  {
    icon: Leaf,
    title: 'Lactose Free',
    description: 'Safe for those with dairy sensitivities, pure and refined',
  },
  {
    icon: Shield,
    title: 'Immune Support',
    description: 'Contains butyric acid that supports gut health and immunity',
  },
];

export default function Benefits() {
  return (
    <section className="py-24 bg-background">
      <div className="container px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <span className="inline-block px-4 py-2 mb-4 text-sm font-medium tracking-wider uppercase bg-primary/10 text-primary rounded-full">
              Why Choose Us
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
              The Ancient Secret to
              <span className="text-primary block">Modern Wellness</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              For thousands of years, ghee has been revered in Ayurvedic tradition
              as a sacred food. Our ghee is made the traditional way — slow-cooked
              to perfection, preserving all the natural goodness.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {benefits.slice(0, 4).map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-4 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors"
                >
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <benefit.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{benefit.title}</h3>
                    <p className="text-sm text-muted-foreground">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Stats */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-6">
              <div className="p-8 rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/10">
                <span className="font-serif text-5xl font-bold text-primary">25+</span>
                <p className="text-muted-foreground mt-2">Years of Tradition</p>
              </div>
              <div className="p-8 rounded-2xl bg-gradient-to-br from-accent/20 to-accent/10 border border-accent/20 mt-8">
                <span className="font-serif text-5xl font-bold text-primary">50K+</span>
                <p className="text-muted-foreground mt-2">Happy Customers</p>
              </div>
              <div className="p-8 rounded-2xl bg-gradient-to-br from-accent/20 to-accent/10 border border-accent/20">
                <span className="font-serif text-5xl font-bold text-primary">100%</span>
                <p className="text-muted-foreground mt-2">Natural & Pure</p>
              </div>
              <div className="p-8 rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/10 mt-8">
                <span className="font-serif text-5xl font-bold text-primary">4.9</span>
                <p className="text-muted-foreground mt-2">Customer Rating</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

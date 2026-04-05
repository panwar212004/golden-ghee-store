import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Send } from 'lucide-react';

export default function Newsletter() {
  return (
    <section className="py-24 bg-primary text-primary-foreground">
      <div className="container px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">
            Get 15% Off Your First Order
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8">
            Subscribe to our newsletter for exclusive recipes, health tips, and special offers
          </p>

          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Enter your email"
              className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50 focus:border-primary-foreground"
            />
            <Button variant="secondary" size="lg" className="shrink-0">
              Subscribe
              <Send className="w-4 h-4 ml-2" />
            </Button>
          </div>

          <p className="text-sm text-primary-foreground/60 mt-4">
            No spam, unsubscribe anytime. By subscribing you agree to our Privacy Policy.
          </p>
        </div>
      </div>
    </section>
  );
}

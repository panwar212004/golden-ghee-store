import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Priya Sharma',
    location: 'Mumbai, India',
    image: '👩',
    rating: 5,
    text: "The best ghee I've ever tasted! The aroma reminds me of my grandmother's kitchen. Truly authentic and pure.",
  },
  {
    name: 'Michael Chen',
    location: 'Los Angeles, USA',
    image: '👨',
    rating: 5,
    text: 'I switched to this ghee for cooking and the difference is remarkable. My dishes taste so much better now.',
  },
  {
    name: 'Anita Patel',
    location: 'London, UK',
    image: '👩‍🦱',
    rating: 5,
    text: 'Finally found ghee that matches the quality my family used back in India. Will be ordering the family pack!',
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-gradient-to-b from-secondary/30 to-background">
      <div className="container px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 mb-4 text-sm font-medium tracking-wider uppercase bg-primary/10 text-primary rounded-full">
            Testimonials
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
            Loved by Thousands
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Don&apos;t just take our word for it — hear from our happy customers
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="relative p-8 rounded-2xl bg-card border border-gray-200 hover:border-primary/20 transition-all hover:shadow-lg"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-primary/10" />

              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>

              <p className="text-muted-foreground mb-6 leading-relaxed">
                &quot;{testimonial.text}&quot;
              </p>

              <div className="flex items-center gap-3">
                <span className="text-4xl">{testimonial.image}</span>
                <div>
                  <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                  <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

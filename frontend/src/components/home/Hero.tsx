import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero-ghee.jpg"
          alt="Golden Ghee"
          fill
          className="object-cover"
          priority
        />
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
      </div>

      {/* Content */}
      <div className="container relative z-10 px-6 pt-16">
        <div className="max-w-2xl">
          <span className="inline-block px-4 py-2 mb-6 text-sm font-medium tracking-wider uppercase bg-amber-500/20 text-amber-400 rounded-full border border-amber-500/30">
            Pure & Traditional
          </span>
          <h1 className="font-serif text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Golden Goodness,
            <span className="text-amber-400 block italic">Pure Ghee</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-8 leading-relaxed max-w-lg">
            Handcrafted from grass-fed butter using ancient Bilona method.
            Experience the authentic taste of tradition in every spoon.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="#products">
              <Button className="bg-amber-500 hover:bg-amber-600 text-black font-semibold text-lg px-8 h-12 rounded-lg">
                Shop Now
              </Button>
            </Link>
            <Link href="/our-story">
              <Button variant="outline" className="border-2 border-amber-500 text-amber-400 hover:bg-amber-500 hover:text-black font-semibold text-lg px-8 h-12 rounded-lg bg-transparent">
                Our Story
              </Button>
            </Link>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap gap-6 mt-12 pt-8 border-t border-white/20">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center">
                <span className="text-xl">🌿</span>
              </div>
              <span className="text-sm text-gray-300">100% Organic</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center">
                <span className="text-xl">🐄</span>
              </div>
              <span className="text-sm text-gray-300">Grass-Fed</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center">
                <span className="text-xl">✨</span>
              </div>
              <span className="text-sm text-gray-300">No Additives</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

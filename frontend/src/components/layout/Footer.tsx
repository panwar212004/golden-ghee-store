import Link from 'next/link';
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🧈</span>
              <span className="font-serif text-xl font-bold">GoldenGhee</span>
            </Link>
            <p className="text-background/60 mb-6">
              Bringing the ancient tradition of pure ghee to your modern kitchen.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-background/20 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-background/20 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-background/20 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-background/20 transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link href="/products" className="text-background/60 hover:text-background transition-colors">Shop All</Link></li>
              <li><Link href="/our-story" className="text-background/60 hover:text-background transition-colors">Our Story</Link></li>
              <li><Link href="/benefits" className="text-background/60 hover:text-background transition-colors">Benefits</Link></li>
              <li><a href="#" className="text-background/60 hover:text-background transition-colors">Recipes</a></li>
              <li><a href="#" className="text-background/60 hover:text-background transition-colors">FAQs</a></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="font-semibold mb-4">Customer Service</h4>
            <ul className="space-y-3">
              <li><Link href="/contact" className="text-background/60 hover:text-background transition-colors">Contact Us</Link></li>
              <li><a href="#" className="text-background/60 hover:text-background transition-colors">Shipping Info</a></li>
              <li><a href="#" className="text-background/60 hover:text-background transition-colors">Returns & Refunds</a></li>
              <li><a href="#" className="text-background/60 hover:text-background transition-colors">Track Order</a></li>
              <li><a href="#" className="text-background/60 hover:text-background transition-colors">Wholesale</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-background/60">
              <li>hello@goldenghee.com</li>
              <li>+91 98765 43210</li>
              <li>123 Wellness Street<br />Mumbai, MH 400001</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-background/40 text-sm">
            © 2024 GoldenGhee. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-background/40 hover:text-background/60 text-sm transition-colors">Privacy Policy</a>
            <a href="#" className="text-background/40 hover:text-background/60 text-sm transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

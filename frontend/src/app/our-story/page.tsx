import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

export default function OurStoryPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <section className="py-24 pt-32 bg-gradient-to-b from-primary/10 to-background">
          <div className="container px-6">
            <div className="text-center max-w-3xl mx-auto">
              <span className="inline-block px-4 py-2 mb-4 text-sm font-medium tracking-wider uppercase bg-primary/10 text-primary rounded-full">
                Our Story
              </span>
              <h1 className="font-serif text-4xl md:text-6xl font-bold text-foreground mb-6">
                A Legacy of Pure Tradition
              </h1>
              <p className="text-lg text-muted-foreground">
                From our family farm to your kitchen — the journey of authentic Bilona ghee.
              </p>
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="container px-6">
            <div className="max-w-4xl mx-auto">
              <div className="prose prose-lg mx-auto">
                <h2 className="font-serif text-3xl font-bold text-foreground mb-6">Our Beginning</h2>
                <p className="text-muted-foreground mb-8 leading-relaxed">
                  GoldenGhee was born from a simple desire — to bring back the authentic taste of 
                  traditional ghee that our grandmothers used to make. In a world filled with 
                  mass-produced alternatives, we chose to honor the ancient Bilona method that has 
                  been passed down through generations.
                </p>

                <h2 className="font-serif text-3xl font-bold text-foreground mb-6">The Bilona Method</h2>
                <p className="text-muted-foreground mb-8 leading-relaxed">
                  Unlike modern industrial processes, our ghee is crafted using the traditional 
                  Bilona method. Fresh milk from grass-fed A2 cows is first converted to curd, 
                  then hand-churned to extract butter. This butter is then slow-cooked over a 
                  gentle flame until it transforms into golden, aromatic ghee.
                </p>

                <div className="grid md:grid-cols-3 gap-6 my-12">
                  <div className="text-center p-6 bg-secondary/30 rounded-2xl">
                    <span className="text-4xl mb-4 block">🐄</span>
                    <h3 className="font-semibold text-foreground mb-2">A2 Cows</h3>
                    <p className="text-sm text-muted-foreground">Indigenous breeds raised with love</p>
                  </div>
                  <div className="text-center p-6 bg-secondary/30 rounded-2xl">
                    <span className="text-4xl mb-4 block">🥛</span>
                    <h3 className="font-semibold text-foreground mb-2">Fresh Milk</h3>
                    <p className="text-sm text-muted-foreground">Collected daily from our farms</p>
                  </div>
                  <div className="text-center p-6 bg-secondary/30 rounded-2xl">
                    <span className="text-4xl mb-4 block">🔥</span>
                    <h3 className="font-semibold text-foreground mb-2">Slow Cooked</h3>
                    <p className="text-sm text-muted-foreground">Traditional wood-fire method</p>
                  </div>
                </div>

                <h2 className="font-serif text-3xl font-bold text-foreground mb-6">Our Promise</h2>
                <p className="text-muted-foreground mb-8 leading-relaxed">
                  Every jar of GoldenGhee carries our promise of purity and authenticity. We never 
                  use any additives, preservatives, or artificial ingredients. What you get is 
                  100% pure ghee, made with love and respect for tradition.
                </p>

                <div className="bg-primary/10 p-8 rounded-2xl border border-primary/20">
                  <h3 className="font-serif text-2xl font-bold text-foreground mb-4">Our Values</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3 text-foreground">
                      <span className="w-2 h-2 rounded-full bg-primary" />
                      <span>Authenticity in every spoon</span>
                    </li>
                    <li className="flex items-center gap-3 text-foreground">
                      <span className="w-2 h-2 rounded-full bg-primary" />
                      <span>Sustainable and ethical farming</span>
                    </li>
                    <li className="flex items-center gap-3 text-foreground">
                      <span className="w-2 h-2 rounded-full bg-primary" />
                      <span>Supporting local farming communities</span>
                    </li>
                    <li className="flex items-center gap-3 text-foreground">
                      <span className="w-2 h-2 rounded-full bg-primary" />
                      <span>Preserving ancient traditions</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

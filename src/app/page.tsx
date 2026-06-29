export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-[#0a0a0a] to-[#1a1a1a]" />
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,rgba(201,169,110,0.3)_0%,transparent_70%)]" />

        <div className="relative z-10 fade-in">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#c9a96e]/80">
            Maison de Parfum
          </p>
          <h1 className="mb-6 text-5xl font-light tracking-wider md:text-7xl lg:text-8xl">
            <span className="gold-gradient">LUXERY</span>
          </h1>
          <p className="mb-2 text-lg tracking-[0.2em] text-white/60 md:text-xl">
            PERFUME
          </p>
          <div className="mx-auto my-8 h-px w-24 bg-gradient-to-r from-transparent via-[#c9a96e] to-transparent" />
          <p className="max-w-md text-sm leading-relaxed text-white/50 md:text-base">
            Exquisite fragrances crafted with the finest ingredients from around
            the world
          </p>
          <a
            href="#collection"
            className="mt-12 inline-block border border-[#c9a96e]/40 px-10 py-3 text-xs uppercase tracking-[0.2em] text-[#c9a96e] transition-all duration-300 hover:border-[#c9a96e] hover:bg-[#c9a96e]/10"
          >
            Discover
          </a>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="h-8 w-px bg-gradient-to-b from-[#c9a96e]/60 to-transparent" />
        </div>
      </section>

      {/* Collection Section */}
      <section id="collection" className="px-6 py-24 md:py-32">
        <div className="mx-auto max-w-6xl">
          <div className="mb-16 text-center">
            <p className="mb-3 text-xs uppercase tracking-[0.3em] text-[#c9a96e]/60">
              Our Signature
            </p>
            <h2 className="text-3xl font-light tracking-wider md:text-4xl">
              <span className="gold-gradient">The Collection</span>
            </h2>
            <div className="mx-auto mt-6 h-px w-16 bg-[#c9a96e]/30" />
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {perfumes.map((perfume, index) => (
              <div
                key={perfume.name}
                className="glass-card group rounded-lg p-8 text-center transition-all duration-500 hover:border-[#c9a96e]/40"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="mx-auto mb-6 flex h-48 w-32 items-center justify-center">
                  <div className="relative h-40 w-20 rounded-sm bg-gradient-to-b from-[#1a1a1a] to-[#0a0a0a] border border-[#c9a96e]/20 flex items-center justify-center shadow-[0_0_30px_rgba(201,169,110,0.1)] group-hover:shadow-[0_0_40px_rgba(201,169,110,0.2)] transition-shadow duration-500">
                    <div className="absolute top-3 left-1/2 -translate-x-1/2 h-3 w-6 rounded-sm bg-[#c9a96e]/30" />
                    <span className="text-[10px] uppercase tracking-[0.15em] text-[#c9a96e]/60 [writing-mode:vertical-rl]">
                      {perfume.name}
                    </span>
                  </div>
                </div>
                <h3 className="mb-2 text-lg tracking-wider text-white/90">
                  {perfume.name}
                </h3>
                <p className="mb-4 text-xs uppercase tracking-[0.2em] text-[#c9a96e]/60">
                  {perfume.type}
                </p>
                <p className="text-sm leading-relaxed text-white/40">
                  {perfume.description}
                </p>
                <p className="mt-6 text-lg text-[#c9a96e]">{perfume.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="relative px-6 py-24 md:py-32">
        <div className="absolute inset-0 shimmer" />
        <div className="relative mx-auto max-w-3xl text-center">
          <p className="mb-3 text-xs uppercase tracking-[0.3em] text-[#c9a96e]/60">
            Our Philosophy
          </p>
          <h2 className="mb-8 text-3xl font-light tracking-wider md:text-4xl">
            <span className="gold-gradient">The Art of Scent</span>
          </h2>
          <p className="text-base leading-relaxed text-white/50 md:text-lg">
            Each fragrance is a masterpiece, meticulously composed by our master
            perfumers using the rarest ingredients sourced from the four corners
            of the world. From the fields of Grasse to the forests of Oud, every
            note tells a story of elegance and refinement.
          </p>
          <div className="mx-auto mt-8 h-px w-16 bg-[#c9a96e]/30" />
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 px-6 py-16">
        <div className="mx-auto max-w-4xl text-center">
          <h3 className="mb-4 text-2xl tracking-wider">
            <span className="gold-gradient">LUXERY</span>
          </h3>
          <p className="mb-8 text-xs uppercase tracking-[0.2em] text-white/30">
            Perfume
          </p>
          <div className="flex justify-center gap-8 text-xs uppercase tracking-wider text-white/40">
            <span className="cursor-pointer transition-colors hover:text-[#c9a96e]">
              Collection
            </span>
            <span className="cursor-pointer transition-colors hover:text-[#c9a96e]">
              About
            </span>
            <span className="cursor-pointer transition-colors hover:text-[#c9a96e]">
              Contact
            </span>
          </div>
          <p className="mt-12 text-xs text-white/20">
            &copy; 2026 Luxery Perfume. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}

const perfumes = [
  {
    name: "Noir Absolu",
    type: "Eau de Parfum",
    description:
      "A deep, mysterious blend of oud, black amber, and smoky incense that evokes the allure of midnight.",
    price: "$320",
  },
  {
    name: "Rose Éternelle",
    type: "Eau de Parfum",
    description:
      "A timeless bouquet of Damascene rose, peony, and white musk, captured in eternal elegance.",
    price: "$280",
  },
  {
    name: "Ambre Royal",
    type: "Eau de Toilette",
    description:
      "Warm amber intertwined with sandalwood and vanilla, a regal scent of sophistication.",
    price: "$250",
  },
];

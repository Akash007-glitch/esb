import Image from "next/image";
import Link from "next/link";

export default function ComingSoon() {
  return (
    <main className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#f7f8eb] px-6 py-6 text-[#163c28] md:px-16 md:py-8 lg:px-24">
      {/* Subtle warm radial glow behind visuals */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/2 h-[540px] w-[540px] -translate-y-1/2 rounded-full bg-[#e6edd6]/70 blur-3xl"
      />

      {/* Navbar */}
      <header className="relative z-10 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-3 text-xl font-bold tracking-tight"
        >
          <span className="text-3xl text-[#5a8a48]">✳</span>
          Eastern Estate Developers
        </Link>

        <div className="flex items-center rounded-full border border-[#b8c8b2] bg-white/60 px-4 py-2 font-bebas text-base leading-none tracking-[0.12em] backdrop-blur-sm">
          <span className="mr-2 inline-block h-2 w-2 rounded-full" />
          Coming Soon
        </div>
      </header>

      {/* Hero content + visual collage */}
      <section className="relative z-10 mx-auto my-auto grid w-full max-w-7xl items-center gap-12 py-12 lg:grid-cols-12 lg:gap-8 lg:py-8">
        <div className="max-w-2xl lg:col-span-6">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#64805b]">
            Farm to your business
          </span>

          <h1 className="mt-6 text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Freshness you can
            <br />
            <span className="text-[#5a8a48]">trust, every day.</span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-8 text-[#536653] md:text-lg">
            Your trusted source for farm-fresh fruits, vegetables, fish,
            chicken, mutton and other perishable products.
          </p>

          <a
            href="mailto:hello@example.com"
            className="group mt-8 inline-flex items-center gap-8 rounded-lg bg-[#234d31] px-6 py-4 font-semibold text-white transition-all duration-300 hover:bg-[#173c25] hover:shadow-xl"
          >
            Request a supply quote
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              ↗
            </span>
          </a>
        </div>

        {/* Visual showcase pairing produce + chicken/mutton/fish collage */}
        <div className="relative mx-auto flex w-full max-w-xl items-center justify-center lg:col-span-6 lg:max-w-none">
          <div className="relative flex w-full items-center justify-center sm:justify-end">
            {/* Fresh vegetables & fruits card */}
            <div className="relative z-10 w-[62%] -mr-10 sm:w-[58%] sm:-mr-12">
              <Image
                src="/fresh-produce.png"
                alt="Fresh farm-grown vegetables including red bell peppers, cauliflower, carrots, broccoli, and greens"
                width={892}
                height={885}
                priority
                sizes="(max-width: 1024px) 58vw, 28vw"
                className="h-auto w-full drop-shadow-[0_18px_32px_rgba(22,60,40,0.14)]"
              />
            </div>

            {/* Chicken, mutton, and fish cuts stacked collage */}
            <div className="relative z-20 w-[44%] sm:w-[40%]">
              <Image
                src="/cuts-collage.png"
                alt="Freshly prepared chicken cuts, prime mutton cuts, and sliced fish"
                width={543}
                height={902}
                priority
                sizes="(max-width: 1024px) 40vw, 20vw"
                className="h-auto w-full drop-shadow-[0_20px_36px_rgba(22,60,40,0.16)]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 flex flex-wrap items-center justify-between gap-4 text-xs text-[#687866]">
        <span>Freshness. Quality. Reliability.</span>
        <span>Launching Soon</span>
      </footer>
    </main>
  );
}

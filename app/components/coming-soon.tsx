import Image from "next/image";
import Link from "next/link";

export default function ComingSoon() {
  return (
    <main className="relative flex min-h-[100svh] flex-col justify-between overflow-x-hidden bg-[#f2f5e7] px-5 py-5 text-[#163c28] sm:px-8 sm:py-6 md:px-14 md:py-8 lg:px-20 xl:px-24">
      {/* Low-intensity ambient organic light washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -left-24 -top-24 h-[340px] w-[340px] rounded-full bg-[#d8e6c6]/55 blur-[100px] sm:h-[480px] sm:w-[480px]" />
        <div className="absolute -right-24 top-1/2 h-[380px] w-[380px] -translate-y-1/2 rounded-full bg-[#dce9cb]/65 blur-[110px] sm:h-[520px] sm:w-[520px] lg:h-[600px] lg:w-[600px]" />
        <div className="absolute bottom-[-10%] left-1/3 h-[300px] w-[360px] rounded-full bg-white/70 blur-[90px] sm:h-[420px] sm:w-[480px]" />
      </div>

      {/* Full-viewport low-intensity glassmorphism surface */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#fafbf3]/45 bg-gradient-to-br from-white/50 via-white/20 to-[#e7eed8]/30 backdrop-blur-xl ring-1 ring-inset ring-white/60"
      />

      {/* Navbar */}
      <header className="relative z-10 mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="flex items-center gap-2 text-base font-bold tracking-tight sm:gap-3 sm:text-xl"
        >
          <span className="text-2xl text-[#5a8a48] sm:text-3xl">✳</span>
          <span>Eastern Estate Developers</span>
        </Link>
      </header>

      {/* Hero content + visual collage */}
      <section className="relative z-10 mx-auto my-auto grid w-full max-w-7xl items-center gap-10 py-8 sm:py-10 lg:grid-cols-12 lg:gap-8 lg:py-6">
        <div className="mx-auto max-w-2xl text-center lg:col-span-6 lg:mx-0 lg:text-left">
          <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#64805b] sm:text-xs">
            Farm to your business
          </span>

          <h1 className="mt-4 text-4xl font-bold leading-[1.06] tracking-tight sm:mt-5 sm:text-5xl md:text-6xl xl:text-[4.25rem]">
            Freshness you can
            <br />
            <span className="text-[#5a8a48]">trust, every day.</span>
          </h1>

          <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-[#536653] sm:mt-5 sm:text-base sm:leading-8 lg:mx-0 lg:text-lg">
            Your trusted source for farm-fresh fruits, vegetables, fish,
            chicken, mutton and other perishable products.
          </p>

          {/* Highlighted Coming Soon Callout */}
          <div className="mt-7 flex justify-center sm:mt-8 lg:justify-start">
            <div className="inline-flex items-center gap-3.5 rounded-2xl border border-[#234d31]/20 bg-[#234d31] px-6 py-3.5 text-[#f7f8eb] shadow-[0_14px_30px_-10px_rgba(22,60,40,0.38)] sm:gap-4 sm:px-7 sm:py-4">
              {/* <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#92d96b] ring-4 ring-[#92d96b]/25" /> */}
              <span className="font-bebas text-3xl leading-none tracking-[0.14em] sm:text-4xl">
                Coming Soon
              </span>
              <span className="hidden border-l border-white/20 pl-4 text-xs font-medium tracking-wide text-[#dce8d5] sm:inline-block">
                Launching Daily Supply
              </span>
            </div>
          </div>
        </div>

        {/* Visual showcase pairing produce + chicken/mutton/fish collage */}
        <div className="relative mx-auto flex w-full max-w-[360px] items-center justify-center sm:max-w-[480px] md:max-w-[540px] lg:col-span-6 lg:max-w-none">
          <div className="relative flex w-full items-center justify-center lg:justify-end">
            {/* Fresh vegetables & fruits card */}
            <div className="relative z-10 -mr-[8%] w-[60%] sm:w-[58%]">
              <Image
                src="/fresh-produce.png"
                alt="Fresh farm-grown vegetables including red bell peppers, cauliflower, carrots, broccoli, and greens"
                width={892}
                height={885}
                priority
                sizes="(max-width: 640px) 58vw, (max-width: 1024px) 320px, 28vw"
                className="h-auto w-full drop-shadow-[0_18px_32px_rgba(22,60,40,0.14)]"
              />
            </div>

            {/* Chicken, mutton, and fish cuts stacked collage */}
            <div className="relative z-20 w-[44%] sm:w-[42%]">
              <Image
                src="/cuts-collage.png"
                alt="Freshly prepared chicken cuts, prime mutton cuts, and sliced fish"
                width={543}
                height={902}
                priority
                sizes="(max-width: 640px) 42vw, (max-width: 1024px) 230px, 20vw"
                className="h-auto w-full drop-shadow-[0_20px_36px_rgba(22,60,40,0.16)]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-2 text-center text-xs text-[#687866] sm:flex-row sm:text-left">
        <span>Freshness. Quality. Reliability.</span>
        <span className="font-bebas text-sm tracking-[0.14em] text-[#234d31]">
          Launching Soon
        </span>
      </footer>
    </main>
  );
}

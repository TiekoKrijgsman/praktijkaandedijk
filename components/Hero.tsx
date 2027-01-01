export default function Hero() {
  return (
    <section className="relative text-center pt-10 pb-6 md:pt-16 md:pb-10">
      {/* Soft glow that fades out before its own edges, so it never shows as a box */}
      <div
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(closest-side,rgba(220,232,212,0.55),transparent)]"
        aria-hidden
      />

      <div className="relative z-10">
        <h1
          className="enter text-green-800 text-5xl md:text-7xl font-custom drop-shadow-sm leading-tight"
          style={{ animationDelay: "0.1s" }}
        >
          Praktijk aan de Dijk
        </h1>

        <div className="enter" style={{ animationDelay: "0.2s" }}>
          <p className="text-green-600 text-xs md:text-sm font-medium tracking-[0.25em] uppercase mt-4">
            Pedicure praktijk in Haarlem Noord
          </p>
          <p className="text-green-600 text-xs mt-2 tracking-widest">
            (niet medisch)
          </p>
        </div>

        {/* Decorative line */}
        <div
          className="enter mt-6 mx-auto w-24 h-px bg-gradient-to-r from-transparent via-green-400 to-transparent"
          style={{ animationDelay: "0.3s" }}
        />
      </div>
    </section>
  );
}

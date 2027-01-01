import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Pagina niet gevonden | Praktijk aan de Dijk",
};

const linkClass =
  "inline-flex items-center justify-center min-h-[48px] px-8 rounded-full text-base transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2";

export default function NotFound() {
  return (
    <main className="max-w-3xl mx-auto relative z-10 px-4 md:px-8 py-16 md:py-24 text-center">
      <h1 className="text-green-800 text-2xl md:text-3xl font-semibold">
        Pagina niet gevonden
      </h1>
      <p className="text-green-600 text-sm md:text-base mt-3">
        Deze pagina bestaat niet (meer).
      </p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mt-8">
        <Link
          href="/"
          className={`${linkClass} bg-green-800 text-white shadow-md hover:bg-green-700`}
        >
          Bekijk de tarieven
        </Link>
        <Link
          href="/contact"
          className={`${linkClass} border border-green-200 text-green-800 hover:bg-green-50`}
        >
          Maak een afspraak
        </Link>
      </div>
    </main>
  );
}

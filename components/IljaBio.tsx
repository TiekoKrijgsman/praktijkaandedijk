import Image from "next/image";
import FadeIn from "@/components/FadeIn";

function BioCard({ imgSize, fullTime }: { imgSize: string; fullTime: boolean }) {
  return (
    <>
      <div
        className={`${imgSize} mx-auto rounded-full overflow-hidden ring-2 ring-green-200 ring-offset-2 shadow-md`}
      >
        <Image
          src="/images/ilja.jpg"
          alt="Ilja, pedicure van Praktijk aan de Dijk"
          width={256}
          height={256}
          className="w-full h-full object-cover object-[center_0%]"
        />
      </div>
      <div className="mt-4 text-center">
        <p className="text-green-800 font-semibold text-base">Ilja</p>
        <p className="text-green-600 text-[11px] uppercase tracking-[0.2em] mb-2">
          Pedicure
        </p>
        <p className="text-green-600 text-sm leading-relaxed max-w-xs mx-auto">
          Na 33 jaar tandheelkunde heb ik besloten om mij om te scholen.
          Ik heb mijn opleiding gedaan bij Kollaart in Haarlem.{" "}
          {fullTime
            ? "Sinds januari 2027 werk ik volledig als zelfstandig pedicure, in mijn praktijk aan huis aan de Slaperdijkweg in Haarlem Noord."
            : "Mijn praktijk heb ik aan huis aan de Slaperdijkweg in Haarlem Noord."}
        </p>
      </div>
    </>
  );
}

interface IljaBioProps {
  /** Vanaf januari 2027: Ilja werkt volledig als zelfstandig pedicure */
  fullTime?: boolean;
}

export default function IljaBio({ fullTime = false }: IljaBioProps) {
  return (
    <>
      {/* Inline card (mobile t/m laptop) — boven de footer */}
      <FadeIn className="block min-[1440px]:hidden mt-10 mb-6 px-4">
        <div className="flex flex-col items-center bg-white/60 backdrop-blur-sm rounded-2xl border border-green-100 p-6 max-w-md mx-auto shadow-soft">
          <BioCard imgSize="w-28 h-28" fullTime={fullTime} />
        </div>
      </FadeIn>

      {/* Fixed sidebar, only on screens wide enough that it clears the content column */}
      <div
        style={{ animationDelay: "0.7s" }}
        className="enter [--enter-x:24px] [--enter-y:0px] hidden min-[1440px]:flex fixed bottom-6 right-8 z-30 flex-col items-center"
      >
        <div className="bg-white/80 backdrop-blur-md rounded-2xl border border-green-100 p-5 shadow-soft-lg w-[260px]">
          <BioCard imgSize="w-40 h-40" fullTime={fullTime} />
        </div>
      </div>
    </>
  );
}

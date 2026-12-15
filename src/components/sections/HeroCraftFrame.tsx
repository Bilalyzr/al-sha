import Image from "next/image";

export function HeroCraftFrame() {
  return (
    <div className="p-2.5 bg-white border border-[#DCDAD3] rounded-[6px]">
      <div className="relative w-full aspect-[4/3] rounded-[4px] overflow-hidden bg-[#0F1D2E] group">
        <Image
          src="/images/hero-electrical-craft.png"
          alt="Flush-mounted modular residential distribution board wired cleanly with DIN-rail MCB/RCCB switches and digital clamp meter"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 45vw"
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
        />
      </div>
    </div>
  );
}

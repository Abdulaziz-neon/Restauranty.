"use client";
import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import hero from "../../public/img/heroimg.svg";
import barg2 from "../../public/img/barg2.svg";
import barg3 from "../../public/img/barg3.svg";
import barg4 from "../../public/img/barg4.svg";

export default function HeroSection() {
  const t = useTranslations("home");

  return (
    <section className="relative w-325 min-h-160 flex h-200 bg-white/40 items-center overflow-hidden rounded-2xl mx-auto">
      <Image src={barg2} alt="Background" className="absolute left-70 top-40 z-20" width={480} height={480} />
      <Image src={barg3} alt="Background" className="absolute right-120 top-130 z-20" width={330} height={330} />
      <Image src={barg4} alt="Background" className="absolute -right-10 top-110 z-20" width={290} height={290} />

      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/20" />
      </div>

      <div className="relative h-15 z-10 pl-16 pr-8 max-w-lg">
        <h1 className="text-[64px] font-black text-black leading-tight mb-8 uppercase">
          {t("title")}
        </h1>
        <Link
          href="/menu"
          className="inline-flex items-center gap-2 bg-black text-white px-6 py-3 rounded-t-[10px] rounded-bl-[10px] font-medium hover:bg-red-700 transition-colors"
        >
          {t("viewMenu")}
        </Link>
      </div>

      <div className="absolute right-16 top-2/4 mt-10 -translate-y-1/2 z-10">
        <Image src={hero} alt="background food" width={633} height={620} />
      </div>
    </section>
  );
}
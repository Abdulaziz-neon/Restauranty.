"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import sup from "../../public/img/soup.svg";
import car from "../../public/img/fi-bs-taxi.svg";
import pizza from "../../public/img/mini-pizza.svg";
import home from "../../public/img/fi-bs-terrace.svg";
import qalpoq from "../../public/img/oshpaz-qalpoqchasi.svg";
import love from "../../public/img/following.svg";

export default function WhySection() {
  const t = useTranslations("why");

  const reasons = [
    { id: 1, icon: sup,    title: t("items.quality"),    desc: t("desc") },
    { id: 2, icon: car,    title: t("items.delivery"),   desc: t("desc") },
    { id: 3, icon: pizza,  title: t("items.recipes"),    desc: t("desc") },
    { id: 4, icon: home,   title: t("items.atmosphere"), desc: t("desc") },
    { id: 5, icon: qalpoq, title: t("items.chefs"),      desc: t("desc") },
    { id: 6, icon: love,   title: t("items.service"),    desc: t("desc") },
  ];

  return (
    <section className="w-full py-16 px-6">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-center text-3xl font-bold text-black mb-14">
          {t("title")}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-12">
          {reasons.map(({ id, icon, title, desc }) => (
            <div key={id} className="flex flex-col gap-3">
              <Image src={icon} alt={title} width={40} height={40} className="object-contain" />
              <h3 className="text-lg font-semibold text-black">{title}</h3>
              <p className="text-black text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
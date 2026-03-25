"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import avqot from "../../public/img/Mask.svg";
import sergey from "../../public/img/sergey.svg";

export default function GallerySection() {
  const t = useTranslations("gallery");

  const news = [
    { id: 1, img: avqot, text: t("text"), authorImg: sergey, authorName: t("authorName") },
    { id: 2, img: avqot, text: t("text"), authorImg: sergey, authorName: t("authorName") },
    { id: 3, img: avqot, text: t("text"), authorImg: sergey, authorName: t("authorName") },
  ];

  return (
    <section className="w-full py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-center text-3xl font-bold text-gray-900 mb-20">
          {t("title")}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {news.map((item) => (
            <div key={item.id} className="relative flex flex-col items-center">
              <div className="relative w-[85%] h-48 z-10 -mb-28 -ml-15 rounded-2xl overflow-hidden">
                <Image src={item.img} alt="news" fill className="" />
              </div>
              <div className="w-full pt-30 bg-white/40 backdrop-blur-md border border-white/50 rounded-3xl pb-5 px-5 shadow-md hover:shadow-xl transition-shadow duration-300">
                <p className="text-black text-sm leading-relaxed mt-2">
                  {item.text}
                </p>
                <div className="flex items-center gap-3 mt-4">
                  <div className="relative w-9 h-9 rounded-full overflow-hidden shrink-0">
                    <Image src={item.authorImg} alt={item.authorName} fill className="object-cover" />
                  </div>
                  <span className="font-semibold text-gray-900 text-sm">
                    {item.authorName}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-end mt-10">
          <button className="bg-black rounded-bl-xl rounded-tl-xl rounded-tr-xl hover:bg-gray-700 text-white px-6 py-3 text-sm font-medium transition-all duration-200 hover:scale-105 active:scale-95">
            {t("viewAll")}
          </button>
        </div>
      </div>
    </section>
  );
}
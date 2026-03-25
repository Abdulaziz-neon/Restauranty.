"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Heart, ShoppingCart } from "lucide-react";
import { useTranslations } from "next-intl";
import avqot from "../../public/img/avqot.svg";
import barg5 from "../../public/img/barg5.svg";
import barg6 from "../../public/img/barg6.svg";

interface DishCardProps {
  name: string;
  desc: string;
  price: string;
  img: string;
  isMiddle: boolean;
}

function DishCard({ name, desc, price, img, isMiddle }: DishCardProps) {
  return (
    <div className="relative flex flex-col items-center">
      <div
        className={`
          relative z-10 rounded-full overflow-hidden
          border-none shadow-2xl
          transition-all duration-500 top-15
          ${isMiddle ? "w-44 h-44 -mb-14" : "w-36 h-36 -mb-12"}
        `}
      >
        <Image src={img} alt={name} fill className="object-cover" />
      </div>

      <div
        className={`
          w-50 rounded-3xl pb-4 px-4
          backdrop-blur-xl border border-white/40
          transition-all duration-500 h-60
          ${isMiddle ? "bg-white/45 shadow-xl pt-30" : "bg-white/25 shadow-md pt-30"}
        `}
      >
        <div className="flex items-start justify-between mt-2">
          <h3 className={`font-bold text-gray-900 leading-tight transition-all duration-500 ${isMiddle ? "text-base" : "text-sm"}`}>
            {name}
          </h3>
          <button className="text-gray-900 hover:text-red-500 transition-colors mt-0.5 shrink-0">
            <Heart size={16} />
          </button>
        </div>

        <p className="text-gray-900 text-xs mt-1">{desc}</p>

        <div className="flex items-center justify-between mt-4">
          <span className={`font-bold text-gray-900 transition-all duration-500 ${isMiddle ? "text-xl" : "text-base"}`}>
            {price}
          </span>
          <button className="bg-gray-900 hover:bg-gray-700 text-white rounded-xl p-2.5 transition-colors active:scale-95 shadow">
            <ShoppingCart size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function PopularDishes() {
  const t = useTranslations("carousel");

  const dishes = [
    { id: 1, name: "Chicken soup", desc: "Spicy with garlic", price: "$10.00", img: avqot },
    { id: 2, name: "Chicken soup", desc: "Spicy with garlic", price: "$10.00", img: avqot },
    { id: 3, name: "Chicken soup", desc: "Spicy with garlic", price: "$10.00", img: avqot },
    { id: 4, name: "Chicken soup", desc: "Spicy with garlic", price: "$10.00", img: avqot },
    { id: 5, name: "Chicken soup", desc: "Spicy with garlic", price: "$10.00", img: avqot },
    { id: 6, name: "Chicken soup", desc: "Spicy with garlic", price: "$10.00", img: avqot },
  ];

  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: false,
    skipSnaps: false,
    containScroll: "trimSnaps",
    dragFree: false,
  });

  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const isMiddle = (index: number) => {
    const mid = [selectedIndex + 1, selectedIndex + 2];
    return mid.includes(index);
  };

  return (
    <section className="relative w-full py-16 overflow-hidden">
      <Image src={barg5} alt="bg" height={200} width={200} className="absolute left-0 top-150 z-20" />
      <Image src={barg6} alt="bg" height={200} width={200} className="absolute right-0 top-70 z-20" />

      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-center text-[2rem] mt-20 font-bold text-gray-900 mb-16 tracking-tight">
          {t("title")}
        </h2>

        <div className="relative flex items-center">
          <button
            onClick={scrollPrev}
            disabled={!canScrollPrev}
            className="absolute -left-6 z-20 w-10 h-10 border-none mt-30 rounded-full hover:bg-white backdrop-blur-sm border hover:border-white/40 shadow flex items-center justify-center transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronLeft size={20} className="text-gray-800" />
          </button>

          <div className="overflow-hidden w-full" ref={emblaRef}>
            <div className="flex items-end" style={{ gap: "14px", paddingTop: "60px" }}>
              {dishes.map((dish, index) => {
                const middle = isMiddle(index);
                return (
                  <div
                    key={dish.id}
                    className="flex-none transition-all duration-500 ease-in-out"
                    style={{ width: middle ? "25%" : "22%", minWidth: middle ? "210px" : "180px" }}
                  >
                    <DishCard
                      name={dish.name}
                      desc={dish.desc}
                      price={dish.price}
                      img={dish.img}
                      isMiddle={middle}
                    />
                  </div>
                );
              })}
            </div>
          </div>

          <button
            onClick={scrollNext}
            disabled={!canScrollNext}
            className="absolute -right-6 z-20 w-10 h-10 border-none rounded-full mt-30 hover:bg-white backdrop-blur-sm border hover:border-white/40 shadow flex items-center justify-center transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronRight size={20} className="text-gray-800" />
          </button>
        </div>

        <div className="flex justify-end mt-10">
          <button className="bg-black rounded-bl-xl rounded-tl-xl rounded-tr-xl hover:bg-gray-700 text-white px-6 py-3 text-sm font-medium transition-all duration-200 hover:scale-105 active:scale-95">
            {t("viewMenu")}
          </button>
        </div>
      </div>
    </section>
  );
}
"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import vilka from "../../public/img/qoshiq-sanchqi.png";
import pizza from "../../public/img/pizza.svg";
import barg7 from "../../public/img/barg7.svg";
import barg8 from "../../public/img/barg8.svg";

export default function TableSection() {
  const t = useTranslations("table");

  const [phone, setPhone] = useState("");
  const [guests, setGuests] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [place, setPlace] = useState("");

  return (
    <section className="relative flex justify-around w-full min-h-screen overflow-hidden">

      <div className="relative z-10 flex items-center justify-start min-h-screen px-10 py-16">
        <div className="w-100 h-160 flex flex-col justify-around max-w-sm pt-20 rounded-3xl p-8 bg-white/20 backdrop-blur-xl border border-none shadow-2xl">

          <div className="absolute -top-10 left-11 border-8 border-white/55 w-25 h-25 rounded-full bg-black flex items-center justify-center mb-6 shadow-lg">
            <Image src={vilka} alt="Icon" width={54} height={54} />
          </div>

          <h2 className="text-[28px] font-bold text-black mb-7">
            {t("title")}
          </h2>

          <div className="flex flex-col gap-4">

            <div className="border-b border-black py-3">
              <input
                type="tel"
                placeholder={t("phone")}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-transparent text-gray-800 placeholder-gray-500 text-sm outline-none"
              />
            </div>

            <div className="border-b border-black py-3 flex items-center justify-between">
              <select
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="w-full bg-transparent text-gray-500 text-sm outline-none appearance-none cursor-pointer"
              >
                <option value="" disabled>{t("guests")}</option>
                <option value="1">{t("guest1")}</option>
                <option value="2">{t("guest2")}</option>
                <option value="3">{t("guest3")}</option>
                <option value="4">{t("guest4")}</option>
                <option value="5">{t("guest5")}</option>
                <option value="6">{t("guest6")}</option>
              </select>
              <ChevronDown size={16} className="text-black shrink-0 -ml-5" />
            </div>

            <div className="border-b border-black py-3 flex items-center justify-between">
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-transparent text-gray-500 text-sm outline-none cursor-pointer"
              />
            </div>

            <div className="border-b border-black py-3 flex items-center justify-between">
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full bg-transparent text-gray-500 text-sm outline-none cursor-pointer"
              />
            </div>

            <div className="border-b border-black py-3 flex items-center justify-between">
              <select
                value={place}
                onChange={(e) => setPlace(e.target.value)}
                className="w-full bg-transparent text-gray-500 text-sm outline-none appearance-none cursor-pointer"
              >
                <option value="" disabled>{t("place")}</option>
                <option value="hall">{t("hall")}</option>
                <option value="terrace">{t("terrace")}</option>
                <option value="vip">{t("vip")}</option>
                <option value="bar">{t("bar")}</option>
              </select>
              <ChevronDown size={16} className="text-black shrink-0 -ml-5" />
            </div>

            <a
              href="#"
              className="text-blue-950 decoration-transparent hover:text-red-600 text-xs mt-3 underline underline-offset-2 transition-colors"
            >
              {t("mapLink")}
            </a>

          </div>

          <button className="mt-7 w-39.75 bg-black hover:bg-gray-700 text-white px-8 py-3 rounded-xl text-sm font-medium transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg">
            {t("submit")}
          </button>

        </div>
      </div>

      <div className="relative w-full h-full">
        <Image src={barg7} alt="Icon" width={400} height={400} className="absolute left-0 -top-10 z-20" />
        <Image src={barg8} alt="Icon" width={400} height={400} className="absolute right-70 top-110 z-40" />
        <Image src={pizza} alt="Icon" width={700} height={700} className="absolute right-0 top-0 z-30" />
      </div>
    </section>
  );
}
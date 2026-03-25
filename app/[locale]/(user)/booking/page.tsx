"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";
import restoran from "../../../../public/img/stakan.svg";
import barg from "../../../../public/img/barg1.svg";
import pochta from "../../../../public/img/pochta.svg";
import call from "../../../../public/img/call.svg";
import map from "../../../../public/img/map.svg";
import GallerySection from "@/components/home/GalerySection";

export default function BookingPage() {
  const t = useTranslations("booking");

  const workingHours = [
    { day: t("days.monday"),    hours: "10:00-23:00" },
    { day: t("days.tuesday"),   hours: "10:00-23:00" },
    { day: t("days.wednesday"), hours: "10:00-23:00" },
    { day: t("days.thursday"),  hours: "10:00-23:00" },
    { day: t("days.friday"),    hours: "10:00-23:00" },
    { day: t("days.sunday"),    hours: "11:00-22:00" },
  ];

  const [phone, setPhone] = useState("");
  const [guests, setGuests] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [place, setPlace] = useState("");

  return (
    <>
      <main className="w-full relative min-h-screen py-8 px-6 overflow-hidden">
        <Image src={barg} alt="barg" className="absolute top-60 -right-8 z-20 opacity-80" width={120} height={120} />
        <Image src={barg} alt="barg" className="absolute top-180 -left-8 z-20 opacity-80 scale-x-[-1]" width={120} height={120} />

        <div className="max-w-4xl mx-auto">

          <div className="flex items-center gap-2 text-sm text-gray-500 mb-8">
            <Link href="/" className="hover:text-gray-700 transition-colors">{t("home")}</Link>
            <span>›</span>
            <span className="text-gray-900 font-medium">{t("breadcrumb")}</span>
          </div>

          <h1 className="text-center text-4xl font-bold text-gray-900 mb-12">
            {t("title")}
          </h1>

          <div className="flex flex-col lg:flex-row gap-10 mb-16 items-start">
            <div className="flex-1">
              <h2 className="text-xl font-bold text-black mb-6">
                {t("workingHours")}
              </h2>
              <div className="flex flex-col gap-0">
                {workingHours.map((item) => (
                  <div key={item.day} className="flex items-center justify-between py-4 border-b border-black">
                    <span className="text-black text-sm">{item.day}</span>
                    <span className="text-black text-sm font-medium">{item.hours}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:w-102 w-105.75">
              <div className="relative w-125.75! h-150! rounded-3xl">
                <Image src={restoran} alt="Restoran" fill className="w-125.75! h-150!" />
              </div>
            </div>
          </div>

          <div className="mb-16">
            <h2 className="text-center text-3xl font-bold text-black mb-10">
              {t("wantToBook")}
            </h2>

            <div className="max-w-2xl mx-auto flex flex-col gap-0">
              <div className="border-b border-black py-3">
                <input
                  type="tel"
                  placeholder={t("phone")}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-transparent text-black placeholder-black text-sm outline-none"
                />
              </div>

              <div className="border-b border-black py-3 flex items-center justify-between">
                <select
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full bg-transparent text-black text-sm outline-none appearance-none cursor-pointer"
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
                  className="w-full bg-transparent text-black text-sm outline-none cursor-pointer"
                />
              </div>

              <div className="border-b border-black py-3 flex items-center justify-between">
                <input
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full bg-transparent text-gray-400 text-sm outline-none cursor-pointer"
                />
              </div>

              <div className="border-b border-black py-3 flex items-center justify-between">
                <select
                  value={place}
                  onChange={(e) => setPlace(e.target.value)}
                  className="w-full bg-transparent text-black text-sm outline-none appearance-none cursor-pointer"
                >
                  <option value="" disabled>{t("place")}</option>
                  <option value="hall">{t("hall")}</option>
                  <option value="terrace">{t("terrace")}</option>
                  <option value="vip">{t("vip")}</option>
                  <option value="bar">{t("bar")}</option>
                </select>
                <ChevronDown size={16} className="text-black shrink-0 -ml-5" />
              </div>

              <a href="#" className="text-blue-950 text-xs mt-3 no-underline hover:text-red-600 transition-colors">
                {t("mapLink")}
              </a>

              <div className="flex justify-end mt-6">
                <button className="bg-black hover:bg-gray-700 text-white px-8 py-3 rounded-xl text-sm font-medium transition-all duration-200 hover:scale-105 active:scale-95">
                  {t("submit")}
                </button>
              </div>
            </div>
          </div>

          <div className="mb-12">
            <h2 className="text-center text-3xl font-bold text-gray-900 mb-10">
              {t("contact")}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
              <div className="flex flex-col items-center gap-3">
                <div className="w-12 h-12 rounded-full border-none flex items-center justify-center">
                  <Image src={pochta} alt="pochta" />
                </div>
                <h3 className="font-bold text-black text-base">{t("writeUs")}</h3>
                <p className="text-black text-sm">info@bmgsoft.com</p>
                <p className="text-black text-sm">t.me/bmgsoft.com</p>
              </div>

              <div className="flex flex-col items-center gap-3">
                <div className="w-12 h-12 rounded-full border-none flex items-center justify-center">
                  <Image src={call} alt="call" />
                </div>
                <h3 className="font-bold text-black text-base">{t("callUs")}</h3>
                <p className="text-black text-sm">+99989087888</p>
                <p className="text-black text-sm">+9999865332322</p>
              </div>

              <div className="flex flex-col items-center gap-3">
                <div className="w-12 h-12 rounded-full border-none flex items-center justify-center">
                  <Image src={map} alt="map" />
                </div>
                <h3 className="font-bold text-black text-base">{t("visitUs")}</h3>
                <p className="text-black text-sm">{t("address1")}</p>
                <p className="text-black text-sm">{t("address2")}</p>
              </div>
            </div>
          </div>

        </div>
      </main>
      <GallerySection />
    </>
  );
}
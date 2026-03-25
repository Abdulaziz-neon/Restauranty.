"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { usePathname } from "next/navigation";
import pochta from "../../../../public/img/pochta.svg";
import call from "../../../../public/img/call.svg";
import map from "../../../../public/img/map.svg";
import barg from "../../../../public/img/barg1.svg";
import GallerySection from "@/components/home/GalerySection";

export default function ContactsPage() {
  const t = useTranslations("contacts");
  const pathname = usePathname() || "";
  const locale = pathname.split("/")[1] || "ru";

  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <>
      <main className="w-full relative min-h-screen py-8 px-6 overflow-hidden">
        <Image src={barg} alt="barg" className="absolute top-60 -right-8 z-20 opacity-80" width={120} height={120} />
        <Image src={barg} alt="barg" className="absolute top-180 -left-8 z-20 opacity-80 scale-x-[-1]" width={120} height={120} />

        <div className="max-w-4xl mx-auto">

          <div className="flex items-center gap-2 text-sm text-gray-500 mb-8">
            <Link href={`/${locale}`} className="hover:text-gray-700 transition-colors">{t("home")}</Link>
            <span>›</span>
            <span className="text-gray-900 font-medium">{t("breadcrumb")}</span>
          </div>

          <h1 className="text-center text-4xl font-bold text-gray-900 mb-12">
            {t("title")}
          </h1>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center mb-16">
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 flex items-center justify-center">
                <Image src={pochta} alt="pochta" width={40} height={40} />
              </div>
              <h3 className="font-bold text-black text-base">{t("writeUs")}</h3>
              <p className="text-black text-sm">info@bmgsoft.com</p>
              <p className="text-black text-sm">t.me/bmgsoft.com</p>
            </div>

            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 flex items-center justify-center">
                <Image src={call} alt="call" width={40} height={40} />
              </div>
              <h3 className="font-bold text-black text-base">{t("callUs")}</h3>
              <p className="text-black text-sm">+99989087888</p>
              <p className="text-black text-sm">+9999865332322</p>
            </div>

            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 flex items-center justify-center">
                <Image src={map} alt="map" width={40} height={40} />
              </div>
              <h3 className="font-bold text-black text-base">{t("visitUs")}</h3>
              <p className="text-black text-sm">{t("address1")}</p>
              <p className="text-black text-sm">{t("address2")}</p>
            </div>
          </div>
          <h2 className="text-center text-3xl font-bold text-black mb-10">
            {t("writeForm")}
          </h2>

          <form onSubmit={handleSubmit} className="max-w-2xl mx-auto flex flex-col gap-3">
            <input
              type="text"
              name="name"
              placeholder={t("formName")}
              value={form.name}
              onChange={handleChange}
              className="w-full border border-gray-600 rounded-lg px-4 py-3 bg-transparent text-black placeholder-gray-600 text-sm outline-none focus:border-gray-600 transition-colors"
            />
            <input
              type="email"
              name="email"
              placeholder={t("formEmail")}
              value={form.email}
              onChange={handleChange}
              className="w-full border border-gray-600 rounded-lg px-4 py-3 bg-transparent text-black placeholder-gray-600 text-sm outline-none focus:border-gray-600 transition-colors"
            />
            <input
              type="tel"
              name="phone"
              placeholder={t("formPhone")}
              value={form.phone}
              onChange={handleChange}
              className="w-full border border-gray-600 rounded-lg px-4 py-3 bg-transparent text-black placeholder-gray-600 text-sm outline-none focus:border-gray-600 transition-colors"
            />
            <input
              name="message"
              placeholder={t("formMessage")}
              value={form.message}
              onChange={handleChange}
              className="w-full border border-gray-600 rounded-lg px-4 py-3 bg-transparent text-black placeholder-gray-600 text-sm outline-none focus:border-gray-600 transition-colors"
            />

            <div className="flex justify-end mt-2">
              <button
                type="submit"
                className="bg-black hover:bg-gray-700 text-white px-10 py-3 rounded-xl text-sm font-medium transition-all duration-200 hover:scale-105 active:scale-95"
              >
                {t("submit")}
              </button>
            </div>
          </form>

        </div>
      </main>
      <GallerySection />
    </>
  );
}
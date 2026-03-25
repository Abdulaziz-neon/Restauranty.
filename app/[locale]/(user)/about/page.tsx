"use client";

import Link from "next/link";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { usePathname } from "next/navigation";
import GallerySection from "@/components/home/GalerySection";
import barg from "../../../../public/img/barg1.svg";
import shorpa from "../../../../public/img/shorpa.svg";
import burger from "../../../../public/img/burgerlar.svg"
import oshpaz from "../../../../public/img/oshpaz.svg"

const teamMembers = [
    { name: "Александр Петро", role: "Главный повар", img: oshpaz },
    { name: "Александр Петро", role: "Помощник повара", img: oshpaz },
    { name: "Александр Петро", role: "Бургер кинг", img: oshpaz },
    { name: "Жулия Виллиам", role: "Официантка", img: oshpaz },
    { name: "Жулия Виллиам", role: "Официантка", img: oshpaz },
    { name: "Жулия Виллиам", role: "Официантка", img: oshpaz },
];

export default function AboutPage() {
    const t = useTranslations("about");
    const pathname = usePathname() || "";
    const locale = pathname.split("/")[1] || "ru";

    return (
        <>
            <main className="w-full relative min-h-screen py-8 px-6 overflow-hidden">
                <Image src={barg} alt="barg" className="absolute top-60 -right-8 z-20 opacity-80" width={120} height={120} />
                <Image src={barg} alt="barg" className="absolute top-180 -left-8 z-20 opacity-80 scale-x-[-1]" width={120} height={120} />

                <div className="max-w-4xl mx-auto">

                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-8">
                        <Link href={`/${locale}`} className="hover:text-gray-700 transition-colors">
                            {t("home")}
                        </Link>
                        <span>›</span>
                        <span className="text-gray-900 font-medium">{t("breadcrumb")}</span>
                    </div>

                    <h1 className="text-center text-4xl font-bold text-gray-900 mb-10">
                        {t("title")}
                    </h1>

                    <div className="mb-16 flex flex-col gap-4 text-black text-sm leading-7">
                        <p>{t("intro1")}</p>
                        <p>{t("intro2")}</p>
                    </div>

                    <div className="flex flex-col lg:flex-row gap-10 mb-16 items-center">
                        <div className="flex-1 flex flex-col gap-4">
                            <h2 className="text-2xl font-bold text-black">{t("foodTitle")}</h2>
                            <p className="text-black text-sm leading-7">{t("foodText1")}</p>
                            <p className="text-black text-sm leading-7">{t("foodText2")}</p>
                            <Link
                                href={`/${locale}/menu`}
                                className="mt-2 inline-flex items-center gap-2 bg-black text-white px-6 py-3 rounded-xl text-sm font-medium hover:bg-gray-800 transition-all duration-200 hover:scale-105 active:scale-95 w-fit"
                            >
                                {t("viewMenu")} →
                            </Link>
                        </div>
                        <div className="lg:w-80 w-full">
                            <div className="relative w-75 h-150 rounded-3xl overflow-hidden">
                                <Image src={shorpa} alt="food" fill />
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col lg:flex-row gap-10 mb-16 items-center">
                        <div className="lg:w-80 w-full">
                            <div className="relative w-75 h-150 rounded-3xl overflow-hidden">
                                <Image src={burger} alt="path" fill />
                            </div>
                        </div>
                        <div className="flex-1 flex flex-col gap-4">
                            <h2 className="text-2xl font-bold text-black">{t("pathTitle")}</h2>
                            <p className="text-black text-sm leading-7">{t("pathText1")}</p>
                            <p className="text-black text-sm leading-7">{t("pathText2")}</p>
                        </div>
                    </div>

                    <div className="mb-16">
                        <h2 className="text-center text-3xl font-bold text-black mb-10">
                            {t("teamTitle")}
                        </h2>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
                            {teamMembers.map((member, i) => (
                                <div key={i} className="flex flex-col items-center gap-3">
                                    <div className="relative w-42 h-42 rounded-full overflow-hidden border-2 border-white/60 shadow-md">
                                        <Image src={member.img} alt={member.name} fill className="" />
                                    </div>
                                    <p className="font-semibold text-black text-sm text-center">{member.name}</p>
                                    <p className="text-gray-500 text-xs text-center">{member.role}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </main>
            <GallerySection />
        </>
    );
}
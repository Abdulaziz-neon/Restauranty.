"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useTranslations } from "next-intl";
import avqot from "../../../../public/img/Mask.svg";
import sergey from "../../../../public/img/sergey.svg";

const galleryItems = [
  { id: 1, img: avqot }, { id: 2, img: avqot }, { id: 3, img: avqot },
  { id: 4, img: avqot }, { id: 5, img: avqot }, { id: 6, img: avqot },
  { id: 7, img: avqot }, { id: 8, img: avqot }, { id: 9, img: avqot },
  { id: 10, img: avqot }, { id: 11, img: avqot }, { id: 12, img: avqot },
];

const NEWS_PER_PAGE = 3;
const GALLERY_PER_PAGE = 8;

function NewsCard({ item }: { item: { id: number; img: string; text: string; authorImg: string; authorName: string } }) {
  return (
    <div className="relative flex flex-col items-center">
      <div className="relative w-[85%] h-48 z-10 -mb-28 -ml-15 rounded-2xl overflow-hidden">
        <Image src={item.img} alt="news" fill className="" />
      </div>
      <div className="w-full pt-30 bg-white/40 backdrop-blur-md border border-white/50 rounded-3xl pb-5 px-5 shadow-md hover:shadow-xl transition-shadow duration-300">
        <p className="text-black text-sm leading-relaxed mt-2">{item.text}</p>
        <div className="flex items-center gap-3 mt-4">
          <div className="relative w-9 h-9 rounded-full overflow-hidden shrink-0">
            <Image src={item.authorImg} alt={item.authorName} fill className="object-cover" />
          </div>
          <span className="font-semibold text-gray-900 text-sm">{item.authorName}</span>
        </div>
      </div>
    </div>
  );
}

function Pagination({ current, total, onChange }: { current: number; total: number; onChange: (p: number) => void }) {
  const pages = Array.from({ length: total }, (_, i) => i + 1);
  return (
    <div className="flex items-center justify-center gap-2 mt-8">
      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onChange(p)}
          className={`w-8 h-8 rounded-full text-sm font-medium transition-all duration-200
            ${current === p ? "bg-gray-900 text-white" : "bg-white/50 text-gray-700 hover:bg-white/80"}`}
        >
          {p}
        </button>
      ))}
      {current < total && (
        <button
          onClick={() => onChange(current + 1)}
          className="w-8 h-8 rounded-full bg-white/50 text-gray-700 hover:bg-white/80 transition-all text-sm"
        >
          ›
        </button>
      )}
    </div>
  );
}

export default function NewsPage() {
  const t = useTranslations("news");

  const newsData = Array.from({ length: 9 }, (_, i) => ({
    id: i + 1,
    img: avqot,
    text: t("text"),
    authorImg: sergey,
    authorName: t("authorName"),
  }));

  const topNews = newsData.slice(0, 3);

  const [newsPage, setNewsPage] = useState(1);
  const [galleryPage, setGalleryPage] = useState(1);

  const totalNewsPages = Math.ceil((newsData.length - 3) / NEWS_PER_PAGE);
  const totalGalleryPages = Math.ceil(galleryItems.length / GALLERY_PER_PAGE);

  const currentNews = newsData.slice(
    3 + (newsPage - 1) * NEWS_PER_PAGE,
    3 + newsPage * NEWS_PER_PAGE
  );

  const currentGallery = galleryItems.slice(
    (galleryPage - 1) * GALLERY_PER_PAGE,
    galleryPage * GALLERY_PER_PAGE
  );

  return (
    <main className="w-full relative min-h-screen py-8 px-6">
      <div className="max-w-6xl mx-auto">

        <div className="flex items-center gap-2 text-sm text-gray-500 mb-8">
          <Link href="/" className="hover:text-gray-700 transition-colors">{t("home")}</Link>
          <span>›</span>
          <span className="text-gray-900 font-medium">{t("breadcrumb")}</span>
        </div>

        <h1 className="text-center text-4xl font-bold text-gray-900 mb-16">
          {t("title")}
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {topNews.map((item) => (
            <NewsCard key={item.id} item={item} />
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentNews.map((item) => (
            <NewsCard key={item.id} item={item} />
          ))}
        </div>

        <Pagination current={newsPage} total={totalNewsPages} onChange={setNewsPage} />

        <h2 className="text-center text-4xl font-bold text-gray-900 mt-20 mb-10">
          {t("gallery")}
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {currentGallery.map((item) => (
            <div key={item.id} className="relative h-54 rounded-2xl overflow-hidden shadow-md hover:scale-[1.02] transition-transform duration-300">
              <Image src={item.img} alt="gallery" fill className="object-cover" />
            </div>
          ))}
        </div>

        <Pagination current={galleryPage} total={totalGalleryPages} onChange={setGalleryPage} />

      </div>
    </main>
  );
}
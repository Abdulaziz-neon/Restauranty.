"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useTranslations } from "next-intl";
import MenuCard from "@/components/menu/MenuCard";
import GallerySection from "@/components/home/GalerySection";
import { productsApi, categoriesApi, getImageUrl, type Product, type Category } from "@/lib/db";
import barg5 from "../../../../public/img/barg5.svg";
import barg6 from "../../../../public/img/barg6.svg";
import barg1 from "../../../../public/img/barg1.svg";

export default function MenuPage() {
  const t = useTranslations("menu");

  const [active, setActive] = useState<string>("all");
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [productsRes, categoriesRes] = await Promise.all([
          productsApi.getAll(),
          categoriesApi.getAll(),
        ]);
        setProducts(productsRes.data);
        setCategories(categoriesRes.data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Xatolik yuz berdi");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const categoryTabs = [
    { id: "all", name: t("categories.all") },
    ...categories.map((cat) => ({ id: String(cat.id), name: cat.name })),
  ];

  const filtered =
    active === "all"
      ? products
      : products.filter((p) => String(p.category.id) === active);

  return (
    <>
      <main className="w-full relative min-h-screen py-8 px-6">
        <Image src={barg5} alt="barg" className="absolute top-140 z-30 -left-10" width={150} height={150} />
        <Image src={barg6} alt="barg" className="absolute top-50 z-30 -right-10" width={150} height={150} />
        <Image src={barg1} alt="barg" className="absolute top-217 z-30 left-144" width={150} height={150} />

        <div className="max-w-6xl mx-auto">

          <div className="flex items-center gap-2 text-sm text-gray-500 mb-8">
            <Link href="/" className="hover:text-gray-700 transition-colors">
              {t("home")}
            </Link>
            <span>›</span>
            <span className="text-gray-900 font-medium">{t("breadcrumb")}</span>
          </div>

          <h1 className="text-center text-4xl font-bold text-gray-900 mb-10">
            {t("title")}
          </h1>

          <div className="flex flex-wrap bg-white/30 p-3 w-180 m-auto rounded-4xl justify-center gap-3 mb-16">
            {categoryTabs.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActive(cat.id)}
                className={`px-6 py-1 rounded-full text-sm font-medium border transition-all duration-200 h-8
                  ${active === cat.id ? "bg-white/50 cursor-pointer border-none" : "border-none cursor-pointer"}`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {loading && (
            <div className="flex justify-center items-center py-20">
              <div className="w-10 h-10 border-4 border-black/20 border-t-black rounded-full animate-spin" />
            </div>
          )}

          {error && !loading && (
            <div className="text-center py-20 text-red-400 text-sm">{error}</div>
          )}

          {!loading && !error && (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-16">
              {filtered.map((item) => (
                <MenuCard
                  key={item.id}
                  id={item.id}
                  name={item.name}
                  desc={item.description}
                  price={`$${item.price}`}
                  category={item.category.name}
                  img={getImageUrl(item.image)}
                  rating={item.rating}
                />
              ))}
            </div>
          )}

          {!loading && !error && filtered.length === 0 && (
            <div className="text-center py-20 text-gray-400 text-sm">
              {t("empty") || "Mahsulotlar topilmadi"}
            </div>
          )}

        </div>
      </main>
      <GallerySection />
    </>
  );
}
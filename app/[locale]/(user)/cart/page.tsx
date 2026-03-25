"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Trash2, Plus, Minus, ArrowLeft, Star } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useTranslations } from "next-intl";
import { usePathname } from "next/navigation";

export default function CartPage() {
  const t = useTranslations("cart");
  const pathname = usePathname();
  const locale = pathname.split("/")[1] || "ru";

  const { items, addItem, removeItem, updateQuantity, totalPrice } = useCart();
  const [activeItem, setActiveItem] = useState(items[0] || null);

  const currentActive = items.find(i => i.id === activeItem?.id) || items[0] || null;

  if (items.length === 0) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center px-4">
        <div className="flex flex-col items-center gap-6">
          <p className="text-gray-400 text-lg font-medium">Savat bo'sh</p>
          <Link
            href={`/${locale}/menu`}
            className="bg-black text-white px-8 py-3 rounded-2xl text-sm font-semibold hover:bg-gray-800 transition-all"
          >
            {t("go_menu")}
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen relative overflow-hidden">
      {currentActive && (
        <div className="fixed inset-0 -z-10">
          <Image
            src={currentActive.img}
            alt=""
            fill
            className="object-cover blur-xl scale-110 opacity-60"
            onError={(e) => { (e.target as HTMLImageElement).src = "/img/avqot.svg"; }}
          />
          <div className="absolute inset-0 bg-white/20" />
        </div>
      )}

      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <Link href={`/${locale}`} className="hover:text-gray-700 transition-colors">
            {t("home")}
          </Link>
          <span>›</span>
          <Link href={`/${locale}/menu`} className="hover:text-gray-700 transition-colors">
            {t("menu") || "Menyu"}
          </Link>
          <span>›</span>
          <span className="text-gray-900 font-medium">{currentActive?.name}</span>
        </div>
        {currentActive && (
          <h1 className="text-3xl font-bold text-gray-900 text-center mb-8">
            {currentActive.category}
          </h1>
        )}

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {currentActive && (
            <div className="lg:flex-1 flex flex-col sm:flex-row gap-0 items-center">
              <div className="relative w-80 h-80 sm:w-96 sm:h-96 shrink-0 -mr-6 z-10">
                <Image
                  src={currentActive.img}
                  alt={currentActive.name}
                  fill
                  className="object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.25)]"
                  onError={(e) => { (e.target as HTMLImageElement).src = "/img/avqot.svg"; }}
                />
              </div>
              <div className="flex-1 bg-white/30 backdrop-blur-2xl border border-white/40 rounded-3xl px-8 py-8 shadow-xl pl-16">

                <h2 className="text-2xl font-bold text-gray-900">{currentActive.name}</h2>

                <div className="flex items-center gap-4 mt-2">
                  <span className="text-xl font-bold text-gray-900">{currentActive.price}</span>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        size={16}
                        className="text-yellow-400 fill-yellow-400"
                      />
                    ))}
                    <span className="text-sm text-gray-500 ml-1">4.0</span>
                  </div>
                </div>
                <div className="mt-4">
                  <p className="text-sm font-bold text-gray-800 mb-1">{t("description")}:</p>
                  <p className="text-sm text-gray-600 leading-relaxed">{currentActive.desc}</p>
                </div>

                <div className="flex items-center gap-4 mt-8">
                  <div className="flex items-center gap-4 bg-white/50 rounded-2xl px-5 py-3 border border-white/60 shadow">
                    <button
                      onClick={() => updateQuantity(currentActive.id, currentActive.quantity - 1)}
                      className="text-gray-600 hover:text-black transition-colors cursor-pointer"
                    >
                      <Minus size={18} />
                    </button>
                    <span className="font-bold text-gray-900 w-6 text-center text-lg">
                      {currentActive.quantity}
                    </span>
                    <button
                      onClick={() => addItem({ id: currentActive.id, name: currentActive.name, desc: currentActive.desc, price: currentActive.price, img: currentActive.img, category: currentActive.category })}
                      className="text-gray-600 hover:text-black transition-colors cursor-pointer"
                    >
                      <Plus size={18} />
                    </button>
                  </div>

                  <button
                    onClick={() => addItem({ id: currentActive.id, name: currentActive.name, desc: currentActive.desc, price: currentActive.price, img: currentActive.img, category: currentActive.category })}
                    className="flex-1 bg-black text-white py-3.5 rounded-2xl text-sm font-semibold hover:bg-gray-800 transition-all hover:scale-105 active:scale-95 cursor-pointer shadow-lg"
                  >
                    {t("add_to_cart")}
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="lg:w-72 shrink-0 flex flex-col gap-4">

            <div className="bg-white/30 backdrop-blur-2xl border border-white/40 rounded-3xl p-4 shadow-xl flex flex-col gap-2">
              <h3 className="text-sm font-bold text-gray-700 mb-1 px-1">{t("items")}</h3>
              {items.map((item) => (
                <div
                  key={item.id}
                  onClick={() => setActiveItem(item)}
                  className={`flex items-center gap-3 p-2 rounded-2xl cursor-pointer transition-all duration-200
                    ${currentActive?.id === item.id ? "bg-white/60 shadow" : "hover:bg-white/40"}`}
                >
                  <div className="relative w-12 h-12 rounded-xl overflow-hidden shrink-0 shadow">
                    <Image
                      src={item.img}
                      alt={item.name}
                      fill
                      className="object-cover"
                      onError={(e) => { (e.target as HTMLImageElement).src = "/img/avqot.svg"; }}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-900 text-sm truncate">{item.name}</p>
                    <p className="text-xs text-gray-500">{item.price} × {item.quantity}</p>
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); removeItem(item.id); }}
                    className="text-gray-400 hover:text-red-500 transition-colors cursor-pointer"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              ))}
            </div>
            <div className="bg-white/30 backdrop-blur-2xl border border-white/40 rounded-3xl p-5 shadow-xl">
              <h2 className="text-base font-bold text-gray-900 mb-4">{t("summary")}</h2>
              <div className="flex flex-col gap-2 mb-4">
                {items.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm text-gray-600">
                    <span className="truncate mr-2">{item.name} × {item.quantity}</span>
                    <span className="font-medium text-gray-900 shrink-0">
                      ${(parseFloat(item.price.replace(/[^0-9.]/g, "")) * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="border-t border-white/50 pt-3 mb-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 text-sm">{t("total")}</span>
                  <span className="text-2xl font-bold text-gray-900">${totalPrice.toFixed(2)}</span>
                </div>
              </div>
              <button className="w-full bg-black text-white py-3.5 rounded-2xl text-sm font-semibold hover:bg-gray-800 transition-all hover:scale-105 active:scale-95 cursor-pointer shadow-lg">
                {t("checkout")}
              </button>
              <Link
                href={`/${locale}/menu`}
                className="mt-3 w-full flex items-center justify-center gap-2 text-sm text-gray-500 hover:text-gray-800 transition-colors"
              >
                <ArrowLeft size={14} />
                {t("continue_shopping")}
              </Link>
            </div>

          </div>
        </div>
      </div>
    </main>
  );
}
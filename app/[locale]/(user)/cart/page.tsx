"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft, Star } from "lucide-react";
import { cartApi, getImageUrl, type CartItemApi } from "@/lib/db";
import { getUserIdFromToken } from "@/lib/auth";
import { useTranslations } from "next-intl";
import { usePathname } from "next/navigation";

export default function CartPage() {
  const t = useTranslations("cart");
  const pathname = usePathname();
  const locale = pathname.split("/")[1] || "ru";

  const [items, setItems] = useState<CartItemApi[]>([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeItem, setActiveItem] = useState<CartItemApi | null>(null);
  const [actionLoading, setActionLoading] = useState<number | null>(null);

  const userId = getUserIdFromToken();

  const fetchCart = useCallback(async () => {
    try {
      setLoading(true);
      const res = await cartApi.getCurrent();
      const cartItems = res.data?.items || [];
      setItems(cartItems);
      setTotalPrice(res.data?.totalPrice || 0);
      if (cartItems.length > 0) setActiveItem(cartItems[0]);
    } catch {
      setError("Savatni yuklashda xatolik");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const handleAdd = async (item: CartItemApi) => {
    if (!userId) return;
    setActionLoading(item.product.id);
    try {
      const res = await cartApi.addItem({ userId, productId: item.product.id, quantity: 1 });
      setItems(res.data.items || []);
      setTotalPrice(res.data.totalPrice || 0);
      const updated = res.data.items?.find((i) => i.product.id === item.product.id);
      if (updated) setActiveItem(updated);
    } catch {
      alert("Qo'shishda xatolik");
    } finally {
      setActionLoading(null);
    }
  };

  const handleRemove = async (item: CartItemApi) => {
    setActionLoading(item.product.id);
    try {
      await cartApi.removeItem(item.product.id);
      const newItems = items.filter((i) => i.product.id !== item.product.id);
      setItems(newItems);
      const newTotal = newItems.reduce(
        (sum, i) => sum + parseFloat(i.product.price) * i.quantity,
        0
      );
      setTotalPrice(newTotal);
      if (activeItem?.product.id === item.product.id) {
        setActiveItem(newItems[0] || null);
      }
    } catch {
      alert("O'chirishda xatolik");
    } finally {
      setActionLoading(null);
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-black/20 border-t-black rounded-full animate-spin" />
      </main>
    );
  }

  if (!userId) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center px-4">
        <div className="bg-white/30 backdrop-blur-xl border border-white/40 rounded-3xl p-12 shadow-2xl flex flex-col items-center gap-6 max-w-sm w-full text-center">
          <ShoppingBag size={40} className="text-gray-400" />
          <h2 className="text-xl font-bold text-gray-900">Iltimos, login qiling</h2>
          <Link
            href={`/${locale}/login`}
            className="bg-black text-white px-8 py-3 rounded-xl text-sm font-medium hover:bg-gray-800 transition-all hover:scale-105 active:scale-95"
          >
            Login
          </Link>
        </div>
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center px-4">
        <div className="bg-white/30 backdrop-blur-xl border border-white/40 rounded-3xl p-12 shadow-2xl flex flex-col items-center gap-6 max-w-sm w-full text-center">
        
          <Link
            href={`/${locale}/menu`}
            className="bg-black text-white px-8 py-3 rounded-xl text-sm font-medium hover:bg-gray-800 transition-all hover:scale-105 active:scale-95"
          >
            {t("go_menu")}
          </Link>
        </div>
      </main>
    );
  }
  return (
    <main className="min-h-screen py-10 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-8">
          <Link href={`/${locale}`} className="hover:text-gray-700 transition-colors">{t("home")}</Link>
          <span>›</span>
          <span className="text-gray-900 font-medium">{t("breadcrumb")}</span>
        </div>

        <h1 className="text-4xl font-bold text-gray-900 mb-10 text-center">{t("title")}</h1>

        {error && <p className="text-red-400 text-sm text-center mb-4">{error}</p>}

        <div className="flex flex-col lg:flex-row gap-6">
          {activeItem && (
            <div className="lg:flex-1 bg-white/30 backdrop-blur-xl border border-white/40 rounded-3xl p-6 shadow-2xl flex flex-col sm:flex-row gap-6 items-center">

              <div className="relative w-64 h-64 shrink-0 rounded-2xl overflow-hidden">
                <Image
                  src={getImageUrl(activeItem.product.image)}
                  alt={activeItem.product.name}
                  fill
                  className="object-cover"
                  onError={(e) => { (e.target as HTMLImageElement).src = "/img/avqot.svg"; }}
                />
              </div>

              <div className="flex-1">
                <span className="text-xs text-gray-400 uppercase tracking-wide">
                  {activeItem.product.category.name}
                </span>

                <h2 className="text-2xl font-bold text-gray-900 mt-1">
                  {activeItem.product.name}
                </h2>

                <p className="text-2xl font-bold text-gray-900 mt-2">
                  ${activeItem.product.price}
                </p>

                <div className="flex items-center gap-1 mt-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={16}
                      className={
                        star <= Math.round(activeItem.product.rating)
                          ? "text-yellow-400 fill-yellow-400"
                          : "text-gray-300 fill-gray-300"
                      }
                    />
                  ))}
                  <span className="text-sm text-gray-500 ml-1">
                    {activeItem.product.rating?.toFixed(1)}
                  </span>
                  <span className="text-sm text-gray-400 ml-1">
                    ({activeItem.product.reviewsCount} {t("reviews")})
                  </span>
                </div>

                <div className="mt-4">
                  <p className="text-sm font-semibold text-gray-700 mb-1">{t("description")}:</p>
                  <p className="text-sm text-gray-500 leading-relaxed line-clamp-4">
                    {activeItem.product.description}
                  </p>
                </div>

                <div className="flex items-center gap-4 mt-6">
                  <div className="flex items-center gap-3 bg-white/50 rounded-xl px-4 py-2 border border-white/60">
                    <button
                      onClick={() => handleRemove(activeItem)}
                      disabled={actionLoading === activeItem.product.id}
                      className="text-gray-600 hover:text-black transition-colors cursor-pointer disabled:opacity-40"
                    >
                      <Minus size={16} />
                    </button>
                    <span className="font-bold text-gray-900 w-6 text-center text-lg">
                      {activeItem.quantity}
                    </span>
                    <button
                      onClick={() => handleAdd(activeItem)}
                      disabled={actionLoading === activeItem.product.id}
                      className="text-gray-600 hover:text-black transition-colors cursor-pointer disabled:opacity-40"
                    >
                      <Plus size={16} />
                    </button>
                  </div>

                  <button
                    onClick={() => handleAdd(activeItem)}
                    disabled={actionLoading === activeItem.product.id}
                    className="flex-1 bg-black hover:bg-gray-800 text-white py-3 rounded-xl text-sm font-medium transition-all hover:scale-105 active:scale-95 cursor-pointer disabled:opacity-60"
                  >
                    {t("add_to_cart")}
                  </button>
                </div>
              </div>
            </div>
          )}
          <div className="lg:w-80 shrink-0 flex flex-col gap-4">

            <div className="bg-white/30 backdrop-blur-xl border border-white/40 rounded-3xl p-4 shadow-xl flex flex-col gap-3">
              <h3 className="text-sm font-bold text-gray-700 mb-1">{t("items")}</h3>

              {items.map((item) => (
                <div
                  key={item.id}
                  onClick={() => setActiveItem(item)}
                  className={`flex items-center gap-3 p-2 rounded-2xl cursor-pointer transition-all duration-200
                    ${activeItem?.product.id === item.product.id
                      ? "bg-white/60 shadow-md"
                      : "hover:bg-white/40"
                    }`}
                >
                  <div className="relative w-12 h-12 rounded-xl overflow-hidden shrink-0">
                    <Image
                      src={getImageUrl(item.product.image)}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                      onError={(e) => { (e.target as HTMLImageElement).src = "/img/avqot.svg"; }}
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-900 text-sm truncate">{item.product.name}</p>
                    <p className="text-xs text-gray-500">${item.product.price} × {item.quantity}</p>
                  </div>

                  <button
                    onClick={(e) => { e.stopPropagation(); handleRemove(item); }}
                    disabled={actionLoading === item.product.id}
                    className="text-gray-400 hover:text-red-500 transition-colors shrink-0 cursor-pointer disabled:opacity-40"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              ))}
            </div>

            <div className="bg-white/30 backdrop-blur-xl border border-white/40 rounded-3xl p-5 shadow-xl">
              <h2 className="text-base font-bold text-gray-900 mb-4">{t("summary")}</h2>

              <div className="flex flex-col gap-2 mb-4">
                {items.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm text-gray-600">
                    <span className="truncate mr-2">{item.product.name} × {item.quantity}</span>
                    <span className="font-medium text-gray-900 shrink-0">
                      ${(parseFloat(item.product.price) * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-200/60 pt-3 mb-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 text-sm">{t("total")}</span>
                  <span className="text-2xl font-bold text-gray-900">${totalPrice.toFixed(2)}</span>
                </div>
              </div>

              <button className="w-full bg-black hover:bg-gray-800 text-white py-3.5 rounded-xl text-sm font-medium transition-all hover:scale-105 active:scale-95 cursor-pointer">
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
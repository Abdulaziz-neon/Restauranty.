"use client";

import Image from "next/image";
import { Heart, ShoppingCart, Check, Star } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/context/CartContext";

interface MenuCardProps {
  id: number;
  name: string;
  desc: string;
  price: string;
  category: string;
  img: string;
  rating?: number;
}

export default function MenuCard({ id, name, desc, price, category, img, rating }: MenuCardProps) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const [imgSrc, setImgSrc] = useState(img);

  const handleAdd = () => {
    addItem({ id, name, desc, price, category, img });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="relative flex flex-col items-center">

      <div className="relative w-43 h-36 z-10 -mb-20 rounded-full overflow-hidden border-none">
        <Image
          src={imgSrc}
          alt={name}
          fill
          className="object-cover"
          onError={() => setImgSrc("/img/avqot.svg")}
        />
      </div>

      <div className="w-50 overflow-hidden bg-white/40 backdrop-blur-xl border border-white/50 rounded-3xl pt-24 pb-4 px-4 shadow-md hover:shadow-xl hover:bg-white/50 transition-all duration-300">

        <span className="text-xs text-gray-400 font-medium uppercase tracking-wide">
          {category}
        </span>

        <div className="flex items-start justify-between mt-1">
          <h3 className="font-bold text-gray-900 text-base leading-tight line-clamp-2">
            {name}
          </h3>
          <button className="text-gray-400 hover:text-red-500 transition-colors shrink-0 mt-0.5 cursor-pointer">
            <Heart size={16} />
          </button>
        </div>

        <p className="text-gray-500 text-xs mt-1 leading-relaxed line-clamp-2">{desc}</p>

        {rating !== undefined && (
          <div className="flex items-center gap-1 mt-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                size={11}
                className={star <= Math.round(rating) ? "text-yellow-400 fill-yellow-400" : "text-gray-300 fill-gray-300"}
              />
            ))}
            <span className="text-xs text-gray-400 ml-1">{rating.toFixed(1)}</span>
          </div>
        )}

        <div className="flex items-center justify-between mt-4">
          <span className="font-bold text-black text-lg">{price}</span>
          <button
            onClick={handleAdd}
            className={`rounded-xl p-2.5 transition-all duration-300 active:scale-95 shadow cursor-pointer
              ${added
                ? "bg-green-500 hover:bg-green-600 text-white"
                : "bg-black hover:bg-gray-700 text-white"
              }`}
          >
            {added ? <Check size={15} /> : <ShoppingCart size={15} />}
          </button>
        </div>

      </div>
    </div>
  );
}
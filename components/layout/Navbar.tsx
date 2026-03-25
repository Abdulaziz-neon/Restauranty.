"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { usePathname } from "next/navigation";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/context/CartContext";
import logo from "../../public/img/logo.svg";
import like from "../../public/img/like.svg";

interface NavbarProps {
  variant?: "floating" | "default";
}

export default function Navbar({ variant = "default" }: NavbarProps) {
  const t = useTranslations("nav");
  const pathname = usePathname() || "";
  const { totalItems } = useCart();

  const localePath = pathname.split("/").slice(2).join("/");
  const locale = pathname.split("/")[1] || "ru";

  const navItems = [
    { label: t("menu"),     href: "menu"     },
    { label: t("news"),     href: "news"     },
    { label: t("booking"),  href: "booking"  },
    { label: t("about"),    href: "about"    },
    { label: t("contacts"), href: "contacts" },
  ];

  return (
    <nav
      className={cn(
        "w-full z-50 px-20 py-4 pt-11 flex items-center justify-between transition-all",
        variant === "floating"
          ? "absolute top-0 left-0 bg-transparent text-black"
          : "relative text-gray-900"
      )}
    >
      <Link href={`/${locale}`} className="text-3xl font-extrabold text-black tracking-tight">
        <Image src={logo} alt="Logo" width={150} height={71} />
      </Link>

      <div className="hidden md:flex items-center gap-8 text-sm font-medium">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={`/${locale}/${item.href}`}
            className={cn(
              "hover:text-red-500 transition-colors",
              localePath === item.href && "text-red-500 font-semibold"
            )}
          >
            {item.label}
          </Link>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <button className="hover:opacity-75 transition-opacity">
          <Image src={like} alt="Like" width={33} height={33} />
        </button>

        <Link
          href={`/${locale}/cart`}
          className="relative border-2 p-1.5 rounded-3xl  hover:opacity-75 transition-opacity"
        >
          <ShoppingCart size={20} className="text-gray-800" />
          {totalItems > 0 && (
            <span className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
              {totalItems > 99 ? "99+" : totalItems}
            </span>
          )}
        </Link>
      </div>
    </nav>
  );
}
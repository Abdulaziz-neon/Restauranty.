"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { getToken, removeToken } from "@/lib/auth";
import { removeUserCookies } from "@/lib/db";
import phone from "../../public/img/phone-header.svg";
import message from "../../public/img/message-header.svg";
import user from "../../public/img/fi-bs-user.svg";
import uzb from "../../public/img/uzb-flag.svg";
import ru from "../../public/img/ru-flag.svg";
import gb from "../../public/img/gb-flag.svg";

const languages = [
  { code: "ru", label: "RU", flag: ru, full: "Русский" },
  { code: "uz", label: "UZ", flag: uzb, full: "O'zbek" },
  { code: "en", label: "EN", flag: gb, full: "English" },
];

function getCookieValue(name: string): string {
  return document.cookie
    .split("; ")
    .find((r) => r.startsWith(`${name}=`))
    ?.split("=")[1] || "";
}

export default function Header() {
  const [langOpen, setLangOpen] = useState(false);
  const [popoverOpen, setPopoverOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");

  const langRef = useRef<HTMLDivElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  const langTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const popoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const router = useRouter();
  const pathname = usePathname() || "";
  const t = useTranslations("header");

  const locale = pathname.split("/")[1] || "ru";

  useEffect(() => {
    const token = getToken();
    if (token) {
      setIsLoggedIn(true);
      setUsername(getCookieValue("username"));
    } else {
      setIsLoggedIn(false);
      setUsername("");
    }
  }, [pathname]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (langRef.current && !langRef.current.contains(e.target as Node)) setLangOpen(false);
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) setPopoverOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    return () => {
      if (langTimer.current) clearTimeout(langTimer.current);
      if (popoverTimer.current) clearTimeout(popoverTimer.current);
    };
  }, []);

  const currentLang = languages.find((l) => pathname.startsWith(`/${l.code}`)) || languages[0];

  const changeLang = (code: string) => {
    const segments = pathname.split("/");
    segments[1] = code;
    router.push(segments.join("/"));
    setLangOpen(false);
  };

  const handleLogout = () => {
    removeToken();
    removeUserCookies();
    setIsLoggedIn(false);
    setUsername("");
    setPopoverOpen(false);
    window.location.href = `/${locale}/login`;
  };

  return (
    <div className="w-full text-black text-sm px-8 py-2 flex items-center justify-between">

      <div className="flex items-center gap-6">
        <a href={`tel:${t("phone")}`} className="flex items-center gap-2 hover:text-red-600 transition-colors">
          <Image src={phone} alt="Phone" width={15} height={15} className="object-contain" />
          {t("phone")}
        </a>
        <a href={`mailto:${t("email")}`} className="flex items-center gap-2 hover:text-red-600 transition-colors">
          <Image src={message} alt="Message" width={15} height={15} className="object-contain" />
          {t("email")}
        </a>
      </div>

      <div className="flex items-center gap-4">

        {isLoggedIn && username && (
          <span className="flex items-center gap-1.5 text-sm font-medium text-gray-700">
            <Image src={user} alt="User" width={14} height={14} className="object-contain opacity-60" />
            {username}
          </span>
        )}

        <div
          ref={langRef}
          className="relative"
          onMouseEnter={() => { if (langTimer.current) clearTimeout(langTimer.current); setLangOpen(true); }}
          onMouseLeave={() => { langTimer.current = setTimeout(() => setLangOpen(false), 200); }}
        >
          <button
            onClick={() => setLangOpen((prev) => !prev)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/20 hover:bg-white/30 backdrop-blur-sm border border-white/30 transition-all duration-200 text-sm font-medium select-none"
          >
            <Image src={currentLang.flag} alt={currentLang.label} width={20} height={15} className="object-contain rounded-sm" />
            <span>{currentLang.label}</span>
            <svg className={`w-3 h-3 transition-transform duration-200 ${langOpen ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {langOpen && (
            <div
              onMouseEnter={() => { if (langTimer.current) clearTimeout(langTimer.current); }}
              onMouseLeave={() => { langTimer.current = setTimeout(() => setLangOpen(false), 200); }}
              className="absolute top-full right-0 mt-1 w-36 bg-white border border-gray-200 rounded-xl shadow-xl overflow-hidden z-999"
            >
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onMouseDown={(e) => { e.preventDefault(); changeLang(lang.code); }}
                  className={`w-full flex items-center gap-2.5 px-4 py-2.5 text-sm transition-colors duration-150 cursor-pointer ${
                    currentLang.code === lang.code ? "bg-gray-900 text-white" : "hover:bg-gray-100 text-gray-700"
                  }`}
                >
                  <Image src={lang.flag} alt={lang.label} width={20} height={15} className="object-contain rounded-sm" />
                  <span className="font-medium">{lang.label}</span>
                  <span className="text-xs opacity-60 ml-auto">{lang.full}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {isLoggedIn ? (
          <div
            ref={popoverRef}
            className="relative"
            onMouseEnter={() => { if (popoverTimer.current) clearTimeout(popoverTimer.current); setPopoverOpen(true); }}
            onMouseLeave={() => { popoverTimer.current = setTimeout(() => setPopoverOpen(false), 200); }}
          >
            <button className="flex items-center gap-2 hover:bg-red-600 text-white bg-red-500 px-3 py-1.5 rounded-lg transition-all duration-200">
              <Image src={user} alt="User" width={15} height={15} className="object-contain" />
              <span>{t("login")}</span>
            </button>

            {popoverOpen && (
              <div
                onMouseEnter={() => { if (popoverTimer.current) clearTimeout(popoverTimer.current); }}
                onMouseLeave={() => { popoverTimer.current = setTimeout(() => setPopoverOpen(false), 200); }}
                className="absolute top-full right-0 mt-2 w-36 bg-white border border-gray-200 rounded-xl shadow-xl overflow-hidden z-999"
              >
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-2 px-4 py-3 text-sm text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                >
                  <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                  {t("logout")}
                </button>
              </div>
            )}
          </div>
        ) : (
          <Link
            href={`/${locale}/login`}
            className="flex items-center gap-2 hover:bg-red-700 text-white bg-black px-3 py-1.5 rounded-lg transition-all duration-200"
          >
            <Image src={user} alt="User" width={15} height={15} className="object-contain" />
            <span>{t("login")}</span>
          </Link>
        )}

      </div>
    </div>
  );
}
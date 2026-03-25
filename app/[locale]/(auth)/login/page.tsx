"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import vilka from "../../../../public/img/qoshiq-sanchqi.png";
import { authApi, saveTokenToCookie } from "@/lib/db";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = await authApi.signin({ username, password });
      saveTokenToCookie(data.data.accessToken, data.data.user.username);
      router.push("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Server bilan bog'lanishda xato");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[url('/img/bg.jpg')] bg-cover bg-center flex items-center justify-center px-4">
      <div className="relative w-full max-w-sm">

        <div className="flex justify-center mb-6">
          <div className="absolute top-0 left-11 z-10 w-21 h-21 rounded-full bg-black border-4 border-white/86 flex items-center justify-center">
            <Image src={vilka} alt="icon" width={39} height={39} />
          </div>
        </div>

        <div className="bg-white/30 backdrop-blur-xl border border-white/40 pt-20 rounded-3xl p-8 shadow-2xl">
          <h1 className="text-2xl font-bold text-gray-900 mb-8">
            Вход в аккаунт
          </h1>

          <form onSubmit={handleSubmit} className="flex flex-col gap-0">

            <div className="border-b border-gray-400/60 py-3">
              <input
                type="text"
                placeholder="Ваше имя пользователя"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="w-full bg-transparent text-gray-800 placeholder-gray-500 text-sm outline-none"
              />
            </div>

            <div className="border-b border-gray-400/60 py-3">
              <input
                type="password"
                placeholder="Пароль"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-transparent text-gray-800 placeholder-gray-500 text-sm outline-none"
              />
            </div>

            <a href="#" className="text-gray-600 text-xs mt-2 hover:text-red-500 transition-colors no-underline">
              Забыли пароль?
            </a>

            {error && (
              <p className="text-red-500 text-xs mt-3">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="mt-8 w-full bg-black hover:bg-gray-800 text-white py-3 rounded-xl text-sm font-medium transition-all duration-200 hover:scale-105 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? "Загрузка..." : "Вход в аккаунт"}
            </button>

          </form>

          <div className="flex justify-center mt-4">
            <Link href="/register" className="text-blue-700 text-xs hover:text-blue-900 transition-colors no-underline">
              Еще нет учетной записи?
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}
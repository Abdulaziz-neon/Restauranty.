"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authApi, saveTokenToCookie } from "@/lib/db";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    email: "",
    username: "",
    password: "",
    confirmPassword: "",
  });
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirmPassword) {
      setError("Пароли не совпадают");
      return;
    }
    if (!agreed) {
      setError("Примите политику конфиденциальности");
      return;
    }

    setLoading(true);

    try {
      const data = await authApi.signup({
        email: form.email,
        username: form.username,
        password: form.password,
      });

      saveTokenToCookie(data.data.accessToken, data.data.user.username);
      router.push("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Xato yuz berdi");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[url('/img/bg.jpg')] bg-cover bg-center flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-sm">
        <div className="bg-white/30 backdrop-blur-xl border border-white/40 rounded-3xl p-8 shadow-2xl">
          <h1 className="text-2xl font-bold text-gray-900 mb-8">
            Зарегистроваться
          </h1>

          <form onSubmit={handleSubmit} className="flex flex-col gap-0">
            {[
              { name: "email",           placeholder: "Ваша почта",            type: "email"    },
              { name: "username",        placeholder: "Ваше имя пользователя", type: "text"     },
              { name: "password",        placeholder: "Пароль",                type: "password" },
              { name: "confirmPassword", placeholder: "Подтвердите пароль",    type: "password" },
            ].map((field) => (
              <div key={field.name} className="border-b border-gray-400/60 py-3">
                <input
                  type={field.type}
                  name={field.name}
                  placeholder={field.placeholder}
                  value={form[field.name as keyof typeof form]}
                  onChange={handleChange}
                  required
                  className="w-full bg-transparent text-gray-800 placeholder-gray-500 text-sm outline-none"
                />
              </div>
            ))}

            <div className="flex items-start gap-2 mt-4">
              <input
                type="checkbox"
                id="agree"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="mt-0.5 cursor-pointer"
              />
              <label htmlFor="agree" className="text-xs text-gray-600 cursor-pointer">
                Я прочитал и принял Политику конфиденциальности и Условия*
              </label>
            </div>

            {error && <p className="text-red-500 text-xs mt-3">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="mt-6 w-full bg-black hover:bg-gray-800 text-white py-3 rounded-xl text-sm font-medium transition-all duration-200 hover:scale-105 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? "Загрузка..." : "Зарегистроваться"}
            </button>
          </form>

          <div className="flex justify-center mt-4">
            <Link
              href="/login"
              className="text-blue-700 text-xs hover:text-blue-900 transition-colors no-underline"
            >
              Уже есть аккаунт?
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}